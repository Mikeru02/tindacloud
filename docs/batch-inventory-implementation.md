# Batch-Based Inventory Tracking Implementation

## Overview

This implementation adds batch-based inventory tracking with expiration date support to the TindaCloud system. The system now supports FEFO (First Expired, First Out) inventory management, allowing merchants to track multiple inventory batches per product with different expiration dates.

## Database Schema Changes

### New Tables

#### 1. `product_batches`
Tracks inventory batches with expiration dates.

```sql
CREATE TABLE product_batches (
    id SERIAL,
    product_id INTEGER NOT NULL,
    merchant_id INTEGER NOT NULL,
    batch_number VARCHAR(100),
    expiration_date DATE NOT NULL,
    quantity_received INTEGER NOT NULL,
    quantity_remaining INTEGER NOT NULL,
    cost NUMERIC(12,2),
    received_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT pk_product_batches PRIMARY KEY (id),
    CONSTRAINT fk_batch_product FOREIGN KEY (product_id) 
        REFERENCES products(id) ON DELETE CASCADE,
    CONSTRAINT fk_batch_merchant FOREIGN KEY (merchant_id) 
        REFERENCES merchants(id) ON DELETE CASCADE,
    CONSTRAINT chk_batch_quantity CHECK (quantity_remaining >= 0)
);
```

#### 2. `order_item_batches`
Records which batches fulfilled each order item for complete traceability.

```sql
CREATE TABLE order_item_batches (
    id SERIAL,
    order_item_id INTEGER NOT NULL,
    batch_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT pk_order_item_batches PRIMARY KEY (id),
    CONSTRAINT fk_order_item_batches_order_item FOREIGN KEY (order_item_id) 
        REFERENCES order_items(id) ON DELETE CASCADE,
    CONSTRAINT fk_order_item_batches_batch FOREIGN KEY (batch_id) 
        REFERENCES product_batches(id) ON DELETE RESTRICT
);
```

### Modified Tables

#### `inventory_movements`
Added `batch_id` column to track which batch was affected by each inventory movement.

```sql
ALTER TABLE inventory_movements
ADD COLUMN batch_id INTEGER;

ALTER TABLE inventory_movements
ADD CONSTRAINT fk_inventory_batch
FOREIGN KEY (batch_id)
REFERENCES product_batches(id)
ON DELETE SET NULL;
```

## API Endpoints

### Product Batches

#### Get All Batches for a Merchant
```
GET /product-batches/merchant/:merchantId
```

#### Get Batches for a Product
```
GET /product-batches/product/:productId
```

Response includes:
```json
{
  "id": 1,
  "batch_number": "B001",
  "expiration_date": "2026-06-30",
  "quantity_received": 20,
  "quantity_remaining": 20,
  "cost": 50.00,
  "received_at": "2026-06-01T00:00:00Z"
}
```

#### Get Expired Batches
```
GET /product-batches/expired/:merchantId
```

#### Get Batches Expiring Soon
```
GET /product-batches/expiring/:merchantId?days=7
```

#### Create a Batch
```
POST /product-batches
```

Request body:
```json
{
  "product_id": 5,
  "batch_number": "B002",
  "expiration_date": "2026-07-07",
  "quantity_received": 15,
  "cost": 85.50
}
```

#### Delete a Batch
```
DELETE /product-batches/:batchId
```

Only allowed if `quantity_remaining` is 0.

### Inventory

#### Batch Update with Batch Support
```
POST /inventory/batch-update
```

**Restocking with Batch Creation:**

Request body:
```json
{
  "items": [
    {
      "product_id": 5,
      "new_stock": 35,
      "batch_data": {
        "expiration_date": "2026-07-07",
        "batch_number": "B002",
        "cost": 85.50
      }
    }
  ],
  "reason": "RESTOCK",
  "remarks": "New shipment received"
}
```

This will:
1. Create a new batch with the provided expiration date
2. Update the product's total stock
3. Create an inventory movement linked to the batch

**Selling with FEFO Allocation:**

Request body:
```json
{
  "items": [
    {
      "product_id": 5,
      "new_stock": 27
    }
  ],
  "reason": "SALE"
}
```

This will:
1. Automatically allocate from the earliest-expiring batches (FEFO)
2. If the sale spans multiple batches, consume from each in order
3. Create `order_item_batches` records for traceability
4. Create inventory movements for each affected batch

#### Handle Expired Inventory
```
POST /inventory/handle-expired
```

This will:
1. Find all batches with `expiration_date < CURRENT_DATE` and `quantity_remaining > 0`
2. Set their `quantity_remaining` to 0
3. Reduce the product's total stock
4. Create inventory movements with type `EXPIRED`

### Products

#### Get Product with Batch Information
```
GET /products/:id
```

Response now includes batch information:
```json
{
  "id": 5,
  "name": "Milk",
  "stock": 35,
  "batches": [
    {
      "id": 1,
      "batch_number": "B001",
      "expiration_date": "2026-06-30",
      "quantity_received": 20,
      "quantity_remaining": 20,
      "cost": 50.00,
      "received_at": "2026-06-01T00:00:00Z"
    },
    {
      "id": 2,
      "batch_number": "B002",
      "expiration_date": "2026-07-07",
      "quantity_received": 15,
      "quantity_remaining": 15,
      "cost": 85.50,
      "received_at": "2026-06-15T00:00:00Z"
    }
  ]
}
```

## Usage Examples

### Example 1: Restocking with Expiration Tracking

**Initial State:**
```
Milk (Product ID: 5)
Stock: 20
```

**Receive new shipment:**
```bash
POST /inventory/batch-update
{
  "items": [
    {
      "product_id": 5,
      "new_stock": 35,
      "batch_data": {
        "expiration_date": "2026-07-07",
        "batch_number": "B002",
        "cost": 85.50
      }
    }
  ],
  "reason": "RESTOCK"
}
```

**Result:**
- New batch B002 created with 15 units expiring on 2026-07-07
- Product stock updated to 35
- Inventory movement created linked to batch B002

### Example 2: Selling with FEFO

**Current Batches:**
```
B001: Expires 2026-06-30, Remaining: 20
B002: Expires 2026-07-07, Remaining: 15
```

**Customer buys 8 bottles:**
```bash
POST /inventory/batch-update
{
  "items": [
    {
      "product_id": 5,
      "new_stock": 27
    }
  ],
  "reason": "SALE"
}
```

**Result:**
- System automatically allocates from B001 (earliest expiration)
- B001 remaining: 12
- B002 remaining: 15 (unchanged)
- Order item batch record created showing B001 → 8 units

**Customer later buys 20 bottles:**
```bash
POST /inventory/batch-update
{
  "items": [
    {
      "product_id": 5,
      "new_stock": 7
    }
  ],
  "reason": "SALE"
}
```

**Result (FEFO allocation across multiple batches):**
- B001: 12 units consumed (batch now empty)
- B002: 8 units consumed (batch now has 7 remaining)
- Two order item batch records created:
  - B001 → 12 units
  - B002 → 8 units

### Example 3: Handling Expired Inventory

**Check for expired batches:**
```bash
GET /product-batches/expired/1
```

**Process expired inventory:**
```bash
POST /inventory/handle-expired
```

**Result:**
- All expired batches have `quantity_remaining` set to 0
- Product stock reduced accordingly
- Inventory movements created with type `EXPIRED`
- Complete audit trail maintained

## Implementation Details

### FEFO Algorithm

The FEFO (First Expired, First Out) algorithm is implemented in `ProductBatchesService.allocateBatchesFEFO()`:

1. Query available batches ordered by `expiration_date ASC`
2. Calculate total available stock
3. If insufficient stock, throw error
4. Allocate from earliest-expiring batch first
5. Continue to next batch if current batch is exhausted
6. Return allocation details for each affected batch

### Transaction Safety

All inventory operations use database transactions to ensure:
- Batch quantities and product stock stay synchronized
- Order items and batch allocations are created atomically
- Inventory movements accurately reflect all changes
- Rollback on any error

### Expiration Status Indicators

For UI implementation, recommend the following color coding based on days until expiration:

- **Green**: More than 30 days remaining
- **Yellow**: 7–30 days remaining
- **Red**: Less than 7 days remaining
- **Black/Grey**: Expired

Calculate days remaining:
```typescript
const daysUntilExpiration = Math.floor(
  (new Date(batch.expiration_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
);
```

## Files Modified/Created

### Database
- `services/postgres/init.sql` - Added batch tables and modified inventory_movements

### Backend Entities
- `services/nest-api/src/entities/product-batch.entity.ts` - New
- `services/nest-api/src/entities/order-item-batch.entity.ts` - New
- `services/nest-api/src/entities/inventory-movement.entity.ts` - Added batch_id

### Backend Services
- `services/nest-api/src/product-batches/product-batches.service.ts` - New
- `services/nest-api/src/product-batches/product-batches.module.ts` - New
- `services/nest-api/src/inventory/inventory.service.ts` - Updated with batch logic
- `services/nest-api/src/products/products.service.ts` - Updated to include batch info

### Backend Controllers
- `services/nest-api/src/product-batches/product-batches.controller.ts` - New
- `services/nest-api/src/inventory/inventory.controller.ts` - Added expired inventory endpoint

### Modules
- `services/nest-api/src/app.module.ts` - Added ProductBatchesModule
- `services/nest-api/src/inventory/inventory.module.ts` - Added batch entities and module
- `services/nest-api/src/products/products.module.ts` - Added batch entities and module

## Future Enhancements

1. **Automatic expiration processing**: Add a scheduled job to automatically process expired inventory daily
2. **Batch-level reporting**: Add reports for batch performance, expiration trends, and waste analysis
3. **Barcode/QR code support**: Add batch number scanning for physical inventory management
4. **Supplier tracking**: Link batches to suppliers for better vendor management
5. **Batch transfer support**: Allow transferring batches between merchant locations
6. **Partial expiration handling**: Support marking specific quantities within a batch as expired

## Migration Notes

To migrate existing inventory to the batch system:

1. For each product with existing stock, create a default batch:
   ```sql
   INSERT INTO product_batches (product_id, merchant_id, batch_number, expiration_date, quantity_received, quantity_remaining)
   SELECT id, merchant_id, 'LEGACY-' || id, CURRENT_DATE + INTERVAL '1 year', stock, stock
   FROM products WHERE stock > 0;
   ```

2. Update inventory movements to reference the new batches (optional, for historical accuracy)

3. Going forward, all restocking should include expiration dates and batch numbers

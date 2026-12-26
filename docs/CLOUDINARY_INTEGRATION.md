# Cloudinary Integration Guide

This guide explains how to integrate Cloudinary for image storage in the TindaCloud project.

## Overview

Cloudinary is used to store and manage product images. Images are uploaded to Cloudinary when creating or updating products, and the URLs are stored in the database.

## Setup Instructions

### 1. Create a Cloudinary Account

1. Go to [cloudinary.com](https://cloudinary.com) and sign up for a free account
2. Navigate to the Dashboard
3. Copy your:
   - Cloud Name
   - API Key
   - API Secret

### 2. Install Dependencies

Run the following command in the backend directory:

```bash
cd services/nest-api
pnpm add cloudinary @nestjs/platform-express multer
pnpm add -D @types/multer
```

### 3. Configure Environment Variables

Add the following to your `.env` file in `services/nest-api/`:

```env
CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret
```

Replace the values with your actual Cloudinary credentials.

### 4. Database Migration

The `image_url` column has already been added to the `products` table in the database schema (`services/postgres/backup.sql`). If you need to apply this to an existing database, run:

```sql
ALTER TABLE products ADD COLUMN image_url VARCHAR(255) NULL;
```

## How It Works

### Backend

1. **Cloudinary Service** (`services/nest-api/src/cloudinary/cloudinary.service.ts`)
   - Handles image upload to Cloudinary
   - Handles image deletion from Cloudinary
   - Images are stored in the `tindacloud/products` folder

2. **Products Controller** (`services/nest-api/src/products/products.controller.ts`)
   - Uses `FileInterceptor` to handle multipart/form-data uploads
   - Accepts image files in `POST /products` and `PUT /products/:id` endpoints
   - Field name for the image is `image`

3. **Products Service** (`services/nest-api/src/products/products.service.ts`)
   - Uploads images to Cloudinary before saving product data
   - Deletes old images when updating products with new images
   - Stores the Cloudinary URL in the database

### Frontend (Merchant)

1. **Add Product Form** (`apps/web/merchant/app/dashboard/inventory/add/page.tsx`)
   - Includes an image upload field
   - Shows image preview before upload
   - Uses FormData to send image along with product data

2. **Edit Product Dialog** (`apps/web/merchant/app/dashboard/inventory/components/EditProductDialog.tsx`)
   - Allows image replacement when editing products
   - Shows current image or upload placeholder
   - Handles image removal

3. **Inventory Table** (`apps/web/merchant/app/dashboard/inventory/components/InventoryTable.tsx`)
   - Displays product thumbnails in the table
   - Shows placeholder icon for products without images

## API Usage

### Create Product with Image

```bash
curl -X POST http://localhost:4000/products \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "name=Sample Product" \
  -F "sku=SKU-001" \
  -F "price=99.99" \
  -F "cost=50.00" \
  -F "stock=100" \
  -F "image=@/path/to/image.jpg"
```

### Update Product with Image

```bash
curl -X PUT http://localhost:4000/products/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "name=Updated Product" \
  -F "price=149.99" \
  -F "image=@/path/to/new-image.jpg"
```

## Image Storage Details

- **Folder Structure**: Images are stored in `tindacloud/products/` folder in Cloudinary
- **Supported Formats**: PNG, JPG, GIF, and other image formats supported by Cloudinary
- **File Size Limit**: 10MB (configurable in Cloudinary settings)
- **Image Transformations**: You can use Cloudinary's URL transformations for resizing, cropping, etc.

## Troubleshooting

### Images not uploading

1. Check that Cloudinary credentials are correct in `.env`
2. Verify the API key has upload permissions
3. Check browser console for errors
4. Check server logs for Cloudinary errors

### Images not displaying

1. Verify the image URL is stored in the database
2. Check that the URL is accessible (try opening it in a browser)
3. Ensure CORS is configured correctly if needed

### TypeScript errors

If you see TypeScript errors related to `Express.Multer.File`, ensure you have installed the type definitions:

```bash
pnpm add -D @types/multer
```

## Security Considerations

1. **Never commit `.env` file** to version control
2. **Use environment-specific credentials** for production
3. **Enable Cloudinary security features** like signed URLs if needed
4. **Validate file types** on the backend (currently handled by Cloudinary)
5. **Consider adding file size limits** in the backend

## Future Enhancements

- Add image compression/optimization
- Support multiple images per product
- Add image alt text for accessibility
- Implement image cropping in the frontend
- Add image gallery view in the marketplace

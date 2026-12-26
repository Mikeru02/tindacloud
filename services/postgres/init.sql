-- =========================================================
-- EXTENSIONS
-- =========================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;


-- =========================================================
-- ENUMS
-- =========================================================

CREATE TYPE store_role_type AS ENUM (
    'owner',
    'manager',
    'supervisor',
    'assistant'
);


-- =========================================================
-- USERS
-- =========================================================

CREATE TABLE users (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,

    username VARCHAR(20) NOT NULL UNIQUE,
    last_name VARCHAR(100) NOT NULL,
    given_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(30),

    status BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- =========================================================
-- STORES
-- =========================================================

CREATE TABLE stores (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,

    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,

    status BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- =========================================================
-- STORE ROLES
-- =========================================================

CREATE TABLE store_roles (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    type store_role_type NOT NULL,
    description VARCHAR(500)
);


-- =========================================================
-- PERMISSIONS
-- =========================================================

CREATE TABLE permissions (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    resource VARCHAR(100) NOT NULL,
    action VARCHAR(100) NOT NULL,
    name VARCHAR(150) NOT NULL,
    description VARCHAR(500),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_permissions_resource_action
        UNIQUE (resource, action)
);


-- =========================================================
-- ROLE PERMISSIONS
-- =========================================================

CREATE TABLE role_permissions (
    role_id INTEGER NOT NULL,
    permission_id INTEGER NOT NULL,

    PRIMARY KEY (role_id, permission_id),

    CONSTRAINT fk_role_permissions_role
        FOREIGN KEY (role_id)
        REFERENCES store_roles(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_role_permissions_permission
        FOREIGN KEY (permission_id)
        REFERENCES permissions(id)
        ON DELETE CASCADE
);


-- =========================================================
-- STORE DEPARTMENTS
-- =========================================================

CREATE TABLE store_departments (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,

    store_id INTEGER NOT NULL,

    name VARCHAR(150) NOT NULL,
    description VARCHAR(500),

    status BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_store_departments_store_name
        UNIQUE (store_id, name),

    CONSTRAINT fk_store_departments_store
        FOREIGN KEY (store_id)
        REFERENCES stores(id)
        ON DELETE CASCADE
);


-- =========================================================
-- STORE MEMBERS
-- =========================================================

CREATE TABLE store_members (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    store_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    role_id INTEGER NOT NULL,
    department_id INTEGER,

    status BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_store_members_store_user
        UNIQUE (store_id, user_id),

    CONSTRAINT fk_store_members_store
        FOREIGN KEY (store_id)
        REFERENCES stores(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_store_members_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_store_members_role
        FOREIGN KEY (role_id)
        REFERENCES store_roles(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_store_members_department
        FOREIGN KEY (department_id)
        REFERENCES store_departments(id)
        ON DELETE SET NULL
);


-- =========================================================
-- PRODUCTS
-- =========================================================

CREATE TABLE products (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,

    store_id INTEGER NOT NULL,

    sku VARCHAR(100) NOT NULL,
    barcode VARCHAR(100),
    name VARCHAR(255) NOT NULL,
    description TEXT,

    unit VARCHAR(50),

    cost NUMERIC(12, 2) NOT NULL DEFAULT 0,
    expiration DATE,

    status BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_products_store_sku
        UNIQUE (store_id, sku),

    CONSTRAINT uq_products_store_barcode
        UNIQUE (store_id, barcode),

    CONSTRAINT fk_products_store
        FOREIGN KEY (store_id)
        REFERENCES stores(id)
        ON DELETE CASCADE,

    CONSTRAINT chk_products_cost
        CHECK (cost >= 0)
);


-- =========================================================
-- PRODUCT CATEGORIES
-- =========================================================

CREATE TABLE product_categories (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    store_id INTEGER NOT NULL,

    name VARCHAR(150) NOT NULL,
    description VARCHAR(500),

    status BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_product_categories_store_name
        UNIQUE (store_id, name),

    CONSTRAINT fk_product_categories_store
        FOREIGN KEY (store_id)
        REFERENCES stores(id)
        ON DELETE CASCADE
);


-- =========================================================
-- PRODUCT CATEGORY ITEMS
-- =========================================================

CREATE TABLE product_category_items (
    product_id INTEGER NOT NULL,
    category_id INTEGER NOT NULL,

    PRIMARY KEY (product_id, category_id),

    CONSTRAINT fk_product_category_items_product
        FOREIGN KEY (product_id)
        REFERENCES products(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_product_category_items_category
        FOREIGN KEY (category_id)
        REFERENCES product_categories(id)
        ON DELETE CASCADE
);


-- =========================================================
-- SUPPLIERS
-- =========================================================

CREATE TABLE suppliers (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,

    store_id INTEGER NOT NULL,

    abbreviation VARCHAR(50),
    name VARCHAR(255) NOT NULL,
    contact_person VARCHAR(150),

    email VARCHAR(255),
    phone VARCHAR(30),

    address TEXT,

    status BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_suppliers_store
        FOREIGN KEY (store_id)
        REFERENCES stores(id)
        ON DELETE CASCADE
);


-- =========================================================
-- SUPPLIER PRODUCTS
-- =========================================================

CREATE TABLE supplier_products (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    supplier_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,

    supplier_sku VARCHAR(100),

    unit_cost NUMERIC(12, 2) NOT NULL DEFAULT 0,
    items_per_box INTEGER NOT NULL DEFAULT 1,

    status BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_supplier_products_supplier_product
        UNIQUE (supplier_id, product_id),

    CONSTRAINT fk_supplier_products_supplier
        FOREIGN KEY (supplier_id)
        REFERENCES suppliers(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_supplier_products_product
        FOREIGN KEY (product_id)
        REFERENCES products(id)
        ON DELETE CASCADE,

    CONSTRAINT chk_supplier_products_unit_cost
        CHECK (unit_cost >= 0),

    CONSTRAINT chk_supplier_products_items_per_box
        CHECK (items_per_box > 0)
);


-- =========================================================
-- DELIVERIES
-- =========================================================

CREATE TABLE deliveries (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,

    store_id INTEGER NOT NULL,
    supplier_id INTEGER NOT NULL,

    received_by INTEGER,

    delivery_number VARCHAR(100) NOT NULL,

    status VARCHAR(50) NOT NULL DEFAULT 'pending',

    delivered_at TIMESTAMPTZ,
    received_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_deliveries_store
        FOREIGN KEY (store_id)
        REFERENCES stores(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_deliveries_supplier
        FOREIGN KEY (supplier_id)
        REFERENCES suppliers(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_deliveries_received_by
        FOREIGN KEY (received_by)
        REFERENCES store_members(id)
        ON DELETE SET NULL
);


-- =========================================================
-- DELIVERY ITEMS
-- =========================================================

CREATE TABLE delivery_items (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    delivery_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,

    boxes INTEGER NOT NULL DEFAULT 0,
    items_per_box INTEGER NOT NULL DEFAULT 1,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_delivery_items_delivery
        FOREIGN KEY (delivery_id)
        REFERENCES deliveries(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_delivery_items_product
        FOREIGN KEY (product_id)
        REFERENCES products(id)
        ON DELETE RESTRICT,

    CONSTRAINT chk_delivery_items_boxes
        CHECK (boxes >= 0),

    CONSTRAINT chk_delivery_items_items_per_box
        CHECK (items_per_box > 0)
);
-- ============================================================
-- VOID THEORY — Database Schema
-- Run this once in the Supabase SQL Editor (Database > SQL Editor)
-- ============================================================


-- ── PRODUCTS ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS products (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug        TEXT UNIQUE NOT NULL,          -- URL identifier e.g. 'khuwaaish'
  name        TEXT NOT NULL,
  description TEXT,
  price       INTEGER NOT NULL,              -- price in PKR, no decimals
  category    TEXT NOT NULL,                 -- display label e.g. 'THE URDU SERIES'
  collection  TEXT NOT NULL                  -- 't-shirts' | 'hoodies'
                CHECK (collection IN ('t-shirts', 'hoodies')),
  color       TEXT,
  images      TEXT[] NOT NULL DEFAULT '{}',  -- ordered array of image URLs
  is_active   BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── STOCK ───────────────────────────────────────────────────
-- One row per product per size. quantity = 0 means out of stock.
CREATE TABLE IF NOT EXISTS stock (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id  UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  size        TEXT NOT NULL CHECK (size IN ('S', 'M', 'L', 'XL')),
  quantity    INTEGER NOT NULL DEFAULT 0 CHECK (quantity >= 0),
  UNIQUE (product_id, size)
);

-- ── ORDERS ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS orders (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number    TEXT UNIQUE NOT NULL,       -- e.g. 'VT-12345678'
  customer_name   TEXT NOT NULL,
  customer_email  TEXT,                       -- optional per spec
  customer_phone  TEXT NOT NULL,
  address         TEXT NOT NULL,
  city            TEXT NOT NULL,
  postal_code     TEXT,                       -- optional
  subtotal        INTEGER NOT NULL,           -- in PKR
  shipping        INTEGER NOT NULL DEFAULT 300,
  total           INTEGER NOT NULL,
  payment_method  TEXT NOT NULL DEFAULT 'Cash on Delivery',
  status          TEXT NOT NULL DEFAULT 'Pending'
                    CHECK (status IN (
                      'Pending',
                      'Confirmed',
                      'Processing',
                      'Shipped',
                      'Delivered',
                      'Cancelled'
                    )),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── ORDER ITEMS ─────────────────────────────────────────────
-- Snapshot of product details at time of order.
-- Even if a product is later edited, the order record stays accurate.
CREATE TABLE IF NOT EXISTS order_items (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id      UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id    UUID REFERENCES products(id) ON DELETE SET NULL,
  product_name  TEXT NOT NULL,   -- snapshot
  size          TEXT NOT NULL,
  quantity      INTEGER NOT NULL CHECK (quantity > 0),
  unit_price    INTEGER NOT NULL -- snapshot in PKR
);

-- ── INDEXES ─────────────────────────────────────────────────
-- Speed up common queries
CREATE INDEX IF NOT EXISTS idx_products_collection  ON products(collection);
CREATE INDEX IF NOT EXISTS idx_products_is_active   ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_stock_product_id     ON stock(product_id);
CREATE INDEX IF NOT EXISTS idx_orders_status        ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at    ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);

-- ── ROW LEVEL SECURITY ──────────────────────────────────────
-- Enable RLS on all tables (security best practice)
ALTER TABLE products    ENABLE ROW LEVEL SECURITY;
ALTER TABLE stock       ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders      ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Public can read active products
CREATE POLICY "Public can read active products"
  ON products FOR SELECT
  USING (is_active = TRUE);

-- Public can read stock for active products
CREATE POLICY "Public can read stock"
  ON stock FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM products
      WHERE products.id = stock.product_id
        AND products.is_active = TRUE
    )
  );

-- Customers can insert new orders (guest checkout)
CREATE POLICY "Anyone can place an order"
  ON orders FOR INSERT
  WITH CHECK (TRUE);

-- Customers can insert order items
CREATE POLICY "Anyone can insert order items"
  ON order_items FOR INSERT
  WITH CHECK (TRUE);

-- Orders are NOT publicly readable (admin only via secret key)
-- No SELECT policy on orders = only the admin client (secret key) can read them

-- ── SEED: INITIAL PRODUCTS ──────────────────────────────────
INSERT INTO products (slug, name, description, price, category, collection, color, images)
VALUES
  (
    'khuwaaish',
    'Khuwaaish Box-Fit T-Shirt',
    'A statement piece inspired by Urdu expression, culture and identity. Featuring distinctive artwork on the back, designed to carry meaning beyond the ordinary.',
    2399,
    'THE URDU SERIES',
    't-shirts',
    'Black',
    ARRAY['/images/khuwaaish-back.png', '/images/khuwaaish-front.png']
  ),
  (
    'sabr',
    'Sabr Box-Fit T-Shirt',
    'A graphic box-fit T-shirt inspired by patience, expression and the beauty of Urdu culture. Featuring a monochrome artistic design on the back.',
    2399,
    'THE URDU SERIES',
    't-shirts',
    'Black',
    ARRAY['/images/sabr-back.png', '/images/sabr-front.png']
  ),
  (
    'memories',
    'Currency of Memories Hoodie',
    'The Currency of Memories Hoodie from VOID THEORY, featuring the brand logo on the front and Bad Ideas Good Stories artwork on the back.',
    2899,
    'HOODIE COLLECTION',
    'hoodies',
    'Bottle Green',
    ARRAY['/images/memories-front.png', '/images/memories-back.png']
  ),
  (
    'grey-fleece',
    'Grey Fleece Hoodie',
    'The Grey Fleece Hoodie from VOID THEORY, featuring a clean colour-block design and signature branding.',
    2499,
    'HOODIE COLLECTION',
    'hoodies',
    'Grey / Black',
    ARRAY['/images/grey-fleece-front.png', '/images/grey-fleece-back.png']
  )
ON CONFLICT (slug) DO NOTHING;

-- ── SEED: INITIAL STOCK ─────────────────────────────────────
-- Set starting stock of 10 per size per product.
-- Adjust these numbers as needed from the admin dashboard.
INSERT INTO stock (product_id, size, quantity)
SELECT p.id, s.size, 10
FROM products p
CROSS JOIN (
  VALUES ('S'), ('M'), ('L'), ('XL')
) AS s(size)
ON CONFLICT (product_id, size) DO NOTHING;

-- ── NEWSLETTER SUBSCRIBERS ──────────────────────────────────
-- Added Phase 6A. Stores emails for future marketing campaigns.
CREATE TABLE IF NOT EXISTS subscribers (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email      TEXT UNIQUE NOT NULL,
  source     TEXT DEFAULT 'footer',   -- where they signed up from
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;

-- Anyone can subscribe (INSERT only)
CREATE POLICY "Anyone can subscribe"
  ON subscribers FOR INSERT
  WITH CHECK (TRUE);

-- ── CUSTOMERS (optional accounts) ───────────────────────────
-- Added Phase 6B. Links Supabase Auth user to their stored data.
-- customer_id is the Supabase auth.users UUID.
CREATE TABLE IF NOT EXISTS customers (
  id         UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name  TEXT,
  phone      TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS saved_addresses (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  address     TEXT NOT NULL,
  city        TEXT NOT NULL,
  postal_code TEXT,
  is_default  BOOLEAN NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS wishlists (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  product_id  UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (customer_id, product_id)
);

-- Add optional customer_id to orders (NULL = guest order)
ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS customer_id UUID REFERENCES customers(id) ON DELETE SET NULL;

-- RLS for customer tables
ALTER TABLE customers       ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlists       ENABLE ROW LEVEL SECURITY;

-- Customers can only read and write their own data
CREATE POLICY "Customers can read own profile"
  ON customers FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Customers can update own profile"
  ON customers FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Customers can insert own profile"
  ON customers FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Customers can read own addresses"
  ON saved_addresses FOR SELECT
  USING (auth.uid() = customer_id);

CREATE POLICY "Customers can manage own addresses"
  ON saved_addresses FOR ALL
  USING (auth.uid() = customer_id);

CREATE POLICY "Customers can read own wishlist"
  ON wishlists FOR SELECT
  USING (auth.uid() = customer_id);

CREATE POLICY "Customers can manage own wishlist"
  ON wishlists FOR ALL
  USING (auth.uid() = customer_id);

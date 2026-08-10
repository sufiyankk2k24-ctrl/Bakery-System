-- Run this inside your Supabase SQL Editor to create the necessary tables
-- WARNING: This will drop existing tables and data!

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Allow public read access on products" ON products;
DROP POLICY IF EXISTS "Allow public read access on inventory" ON inventory;
DROP POLICY IF EXISTS "Allow public read access on orders" ON orders;
DROP POLICY IF EXISTS "Allow public insert on orders" ON orders;
DROP POLICY IF EXISTS "Allow public update on orders" ON orders;
DROP POLICY IF EXISTS "Allow public update on inventory" ON inventory;

-- Drop existing tables
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS inventory;
DROP TABLE IF EXISTS products;

-- 1. Create Products Table
CREATE TABLE products (
  id text PRIMARY KEY,
  name text NOT NULL,
  slug text,
  category text,
  description text,
  "ingredientsText" text,
  price numeric,
  "costPrice" numeric,
  "sellingPrice" numeric,
  quantity integer,
  "minStockThreshold" integer,
  images jsonb DEFAULT '[]'::jsonb,
  availability boolean DEFAULT true,
  "isFeatured" boolean DEFAULT false,
  rating numeric DEFAULT 5.0,
  "reviewsCount" integer DEFAULT 0,
  sizes jsonb DEFAULT '[]'::jsonb,
  "customizationOptions" jsonb DEFAULT '[]'::jsonb,
  "dietaryTags" jsonb DEFAULT '[]'::jsonb,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Inventory Table
CREATE TABLE inventory (
  id text PRIMARY KEY,
  name text NOT NULL,
  unit text,
  "stockQuantity" numeric DEFAULT 0,
  "minStockLevel" numeric DEFAULT 0,
  "costPerUnit" numeric DEFAULT 0,
  "expiryDate" timestamp with time zone,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create Orders Table
CREATE TABLE orders (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  "orderNumber" text,
  "orderStatus" text DEFAULT 'Pending',
  "orderType" text,
  "customerName" text,
  "customerEmail" text,
  "customerPhone" text,
  "deliveryAddress" jsonb,
  "paymentMethod" text,
  discount numeric DEFAULT 0,
  items jsonb DEFAULT '[]'::jsonb,
  timeline jsonb DEFAULT '[]'::jsonb,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Setup Row Level Security (RLS)
-- To keep things simple at the start, we allow anonymous read/write access. 
-- IN PRODUCTION: You should restrict INSERT/UPDATE to authenticated users only.
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access on products" ON products FOR SELECT USING (true);
CREATE POLICY "Allow public read access on inventory" ON inventory FOR SELECT USING (true);
CREATE POLICY "Allow public read access on orders" ON orders FOR SELECT USING (true);
CREATE POLICY "Allow public insert on orders" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update on orders" ON orders FOR UPDATE USING (true);
CREATE POLICY "Allow public update on inventory" ON inventory FOR UPDATE USING (true);

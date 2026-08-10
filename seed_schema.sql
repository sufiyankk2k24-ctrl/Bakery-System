-- ==========================================
-- SEED DATA (Run these after schema.sql)
-- ==========================================

-- PRODUCTS SEED
INSERT INTO products (id, name, slug, category, description, price, quantity, images) VALUES
('prod_1', 'Artisanal Royal Chocolate Cake', 'royal-chocolate-cake', 'Cakes', 'Decadent triple-layered chocolate cake.', 45.00, 10, '["https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]'::jsonb),
('prod_2', 'French Butter Croissant', 'french-croissant', 'Pastries', 'Flaky, buttery, authentic French croissant.', 4.50, 50, '["https://images.unsplash.com/photo-1555507036-ab1e4006aaeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]'::jsonb),
('prod_3', 'Classic Sourdough Loaf', 'sourdough-loaf', 'Bread', 'Naturally leavened crusty sourdough bread.', 8.00, 20, '["https://images.unsplash.com/photo-1585478259715-876a6a81fa08?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]'::jsonb),
('prod_4', 'Strawberry Shortcake', 'strawberry-shortcake', 'Cakes', 'Light sponge cake layered with fresh strawberries and whipped cream.', 35.00, 15, '["https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]'::jsonb),
('prod_5', 'Chocolate Chip Cookies (Half Dozen)', 'chocolate-chip-cookies', 'Cookies', 'Chewy, gooey classic chocolate chip cookies.', 12.00, 30, '["https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]'::jsonb),
('prod_6', 'Red Velvet Cupcake', 'red-velvet-cupcake', 'Cupcakes', 'Moist red velvet cupcake with cream cheese frosting.', 4.00, 40, '["https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]'::jsonb),
('prod_7', 'Blueberry Muffins (4 Pack)', 'blueberry-muffins', 'Pastries', 'Freshly baked muffins bursting with wild blueberries.', 14.00, 25, '["https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]'::jsonb),
('prod_8', 'Glazed Donut', 'glazed-donut', 'Donuts', 'Classic sweet yeast ring donut with a light vanilla glaze.', 2.50, 60, '["https://images.unsplash.com/photo-1551024601-bec78aea704b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]'::jsonb),
('prod_9', 'Margherita Pizza (12")', 'margherita-pizza', 'Pizzas', 'Classic Neapolitan style pizza with fresh mozzarella and basil.', 16.00, 15, '["https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]'::jsonb),
('prod_10', 'Iced Caramel Macchiato', 'iced-caramel-macchiato', 'Beverages', 'Chilled espresso with vanilla, milk, and caramel drizzle.', 5.50, 100, '["https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]'::jsonb),
('prod_11', 'Tiramisu Dessert Cup', 'tiramisu-cup', 'Desserts', 'Italian classic with coffee-soaked ladyfingers and mascarpone.', 6.50, 20, '["https://images.unsplash.com/photo-1571115177098-24edf5295c55?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]'::jsonb),
('prod_12', 'Custom Birthday Cake (Tier 1)', 'custom-birthday-cake-tier-1', 'Custom Cakes', 'A personalized 1-tier birthday cake designed to your liking.', 85.00, 5, '["https://images.unsplash.com/photo-1621303837174-89787a7d4729?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]'::jsonb)
ON CONFLICT (id) DO NOTHING;


-- INVENTORY SEED
INSERT INTO inventory (id, name, unit, "stockQuantity", "minStockLevel") VALUES
('inv_1', 'All-Purpose Flour', 'kg', 100, 20),
('inv_2', 'Premium Cocoa Powder', 'kg', 15, 5),
('inv_3', 'Unsalted Butter', 'kg', 30, 10),
('inv_4', 'Granulated Sugar', 'kg', 50, 15),
('inv_5', 'Fresh Strawberries', 'kg', 12, 5),
('inv_6', 'Chocolate Chips', 'kg', 25, 8),
('inv_7', 'Cream Cheese', 'kg', 18, 5),
('inv_8', 'Fresh Milk', 'L', 40, 10),
('inv_9', 'Espresso Beans', 'kg', 8, 3),
('inv_10', 'Mozzarella Cheese', 'kg', 20, 5)
ON CONFLICT (id) DO NOTHING;

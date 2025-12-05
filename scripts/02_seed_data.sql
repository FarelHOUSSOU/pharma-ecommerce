-- Seed initial data for testing

-- Insert Categories
INSERT INTO categories (id, name, description, icon) VALUES
  ('550e8400-e29b-41d4-a716-446655440001'::UUID, 'Pain Relief', 'Medications for pain management', '💊'),
  ('550e8400-e29b-41d4-a716-446655440002'::UUID, 'Cold & Flu', 'Treatments for cold and flu symptoms', '🤧'),
  ('550e8400-e29b-41d4-a716-446655440003'::UUID, 'Vitamins & Supplements', 'Nutritional supplements and vitamins', '🥗'),
  ('550e8400-e29b-41d4-a716-446655440004'::UUID, 'Skin Care', 'Dermatological products and creams', '💆'),
  ('550e8400-e29b-41d4-a716-446655440005'::UUID, 'First Aid', 'First aid supplies and wound care', '🩹')
ON CONFLICT DO NOTHING;

-- Insert Products
INSERT INTO products (id, name, description, price, cost, stock_quantity, category_id, image_url, manufacturer, sku) VALUES
  (
    '650e8400-e29b-41d4-a716-446655440001'::UUID,
    'Paracetamol 500mg',
    'Effective fever and pain reliever. 100 tablets per pack.',
    3500,
    1500,
    250,
    '550e8400-e29b-41d4-a716-446655440001'::UUID,
    '/placeholder.svg?height=300&width=300',
    'GlaxoSmithKline',
    'GSK-PARA-500'
  ),
  (
    '650e8400-e29b-41d4-a716-446655440002'::UUID,
    'Vitamin C 1000mg',
    'Boost your immune system with high-potency Vitamin C. 60 tablets.',
    2800,
    900,
    180,
    '550e8400-e29b-41d4-a716-446655440003'::UUID,
    '/placeholder.svg?height=300&width=300',
    'Nature''s Way',
    'NW-VITC-1000'
  ),
  (
    '650e8400-e29b-41d4-a716-446655440003'::UUID,
    'Cough Syrup',
    'Soothing cough syrup for effective relief. 200ml bottle.',
    2200,
    700,
    120,
    '550e8400-e29b-41d4-a716-446655440002'::UUID,
    '/placeholder.svg?height=300&width=300',
    'Robitussin',
    'RB-COUGH-200'
  ),
  (
    '650e8400-e29b-41d4-a716-446655440004'::UUID,
    'Dermatological Cream',
    'Gentle cream for sensitive skin. 100g tube.',
    5800,
    2000,
    95,
    '550e8400-e29b-41d4-a716-446655440004'::UUID,
    '/placeholder.svg?height=300&width=300',
    'Cetaphil',
    'CF-DERM-100'
  ),
  (
    '650e8400-e29b-41d4-a716-446655440005'::UUID,
    'First Aid Kit',
    'Complete first aid kit with 50+ items for emergency care.',
    8500,
    3200,
    75,
    '550e8400-e29b-41d4-a716-446655440005'::UUID,
    '/placeholder.svg?height=300&width=300',
    'First Aid Pro',
    'FAP-KIT-LARGE'
  )
ON CONFLICT DO NOTHING;

-- KDL Logistics - Supabase Schema Migration
-- Run this script in your Supabase SQL Editor to set up the database.

-- 1. Create Tables
CREATE TABLE IF NOT EXISTS website_text (
  id SMALLINT PRIMARY KEY DEFAULT 1,
  hero_title TEXT NOT NULL,
  hero_subtitle TEXT NOT NULL,
  about_mission TEXT NOT NULL,
  about_description TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  icon TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  sub_services TEXT[] DEFAULT '{}',
  sort_order SMALLINT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS pricing (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  price TEXT NOT NULL,
  sort_order SMALLINT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  text TEXT NOT NULL,
  author TEXT NOT NULL,
  sort_order SMALLINT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order SMALLINT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS contact_info (
  id SMALLINT PRIMARY KEY DEFAULT 1,
  whatsapp TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  hours TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS service_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  whatsapp TEXT,
  email TEXT,
  message TEXT NOT NULL,
  source TEXT,
  requested_service TEXT,
  status TEXT DEFAULT 'pending',          -- e.g., 'pending', 'in-progress', 'completed'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);


-- 2. Insert Initial Website Content (Only runs if tables are empty)

INSERT INTO website_text (id, hero_title, hero_subtitle, about_mission, about_description) 
SELECT 1, 
  'Fast & Trusted Delivery Services in Kinshasa',
  'Helping busy locals, expatriates, and newcomers with reliable delivery, errands, shopping assistance, and business support services.',
  'To provide fast, reliable, and convenient logistics and errand services across Kinshasa.',
  'KDL Logistics solves the challenging traffic and navigation hurdles of Kinshasa by providing a reliable motorcycle delivery system designed for speed and trust.'
WHERE NOT EXISTS (SELECT 1 FROM website_text WHERE id = 1);

INSERT INTO contact_info (id, whatsapp, email, phone, address, hours) 
SELECT 1, 
  '+2347081621263',
  'info@kdllogistics.com',
  '+234 708 162 1263',
  'Kinshasa, DRC',
  'Mon - Sat: 8:00 AM - 6:00 PM'
WHERE NOT EXISTS (SELECT 1 FROM contact_info WHERE id = 1);

-- Insert Services only if the table is empty
INSERT INTO services (icon, title, description, sub_services, sort_order)
SELECT icon, title, description, sub_services, sort_order
FROM (VALUES 
  ('box', 'Delivery Services', 'Fast and secure package and document delivery across Kinshasa.', ARRAY['Package Delivery', 'Document Delivery', 'Same-Day Delivery', 'Express Delivery', 'Business Deliveries', 'Parcel Pickup & Drop-off'], 1),
  ('clipboard', 'Personal Errands', 'Helping busy individuals complete daily errands stress-free.', ARRAY['Grocery Shopping', 'Market Runs', 'Pharmacy Pickup', 'Laundry Pickup & Delivery', 'Queue Assistance', 'Home Supply Purchases'], 2),
  ('shopping-cart', 'Shopping Assistance', 'Market and supermarket shopping support for locals and foreigners.', ARRAY['Supermarket Shopping', 'Local Market Shopping', 'Personal Shopping Assistance', 'Foreigners Shopping Guide', 'Item Sourcing Assistance', 'Bulk Purchase Assistance'], 3),
  ('credit-card', 'Bill Payment & Pickup', 'Reliable bill payment and pickup services.', ARRAY['Utility Bill Payments', 'Electricity Bill Payment', 'Water Bill Payment', 'Internet Subscription Payment', 'Package Pickup Services', 'Store Pickup Assistance'], 4),
  ('briefcase', 'Business Support Services', 'Logistics and errand assistance for businesses.', ARRAY['Office Deliveries', 'Document Dispatch', 'Business Errands', 'Client Pickup Assistance', 'Office Supply Purchases', 'Corporate Logistics Support'], 5),
  ('utensils', 'Food Delivery', 'Quick and reliable restaurant and meal delivery services.', ARRAY['Restaurant Food Delivery', 'Fast Food Delivery', 'Home Meal Delivery', 'Drinks Delivery', 'Group Order Delivery', 'Office Lunch Delivery'], 6)
) AS v(icon, title, description, sub_services, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM services);

-- Insert Pricing only if the table is empty
INSERT INTO pricing (title, price, sort_order)
SELECT title, price, sort_order
FROM (VALUES 
  ('Normal Delivery', 'Starting from $7', 1),
  ('Express Delivery', '$12–15', 2),
  ('Waiting Charges', 'Based on duration', 3)
) AS v(title, price, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM pricing);

-- Insert Testimonials only if the table is empty
INSERT INTO testimonials (text, author, sort_order)
SELECT text, author, sort_order
FROM (VALUES 
  ('Incredibly fast and professional! Highly recommend KDL.', 'Marie K.', 1),
  ('They helped me settle in Kinshasa with ease.', 'John D.', 2),
  ('Trustworthy riders and excellent communication.', 'Sophie L.', 3)
) AS v(text, author, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM testimonials);

-- Insert FAQs only if the table is empty
INSERT INTO faqs (question, answer, sort_order)
SELECT question, answer, sort_order
FROM (VALUES 
  ('How do I request a delivery?', 'Simply contact us via WhatsApp or our contact form.', 1),
  ('Which areas do you cover?', 'We cover all major municipalities in Kinshasa.', 2),
  ('How do payments work?', 'We accept mobile money and cash on delivery.', 3),
  ('Do you assist foreigners?', 'Yes, we specialize in helping expats and newcomers.', 4),
  ('How fast is delivery?', 'Normal delivery is within 2-4 hours. Express is under 1 hour.', 5)
) AS v(question, answer, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM faqs);

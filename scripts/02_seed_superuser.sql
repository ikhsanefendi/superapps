-- Seed superuser account
-- Email: ikhsanefendi67@gmail.com
-- Password: Tps1234!@#$
-- Note: In production, use bcrypt or similar for password hashing

INSERT INTO public.users (
  id,
  email,
  password,
  name,
  role,
  is_active,
  created_at,
  updated_at
) VALUES (
  gen_random_uuid(),
  'ikhsanefendi67@gmail.com',
  'Tps1234!@#$',
  'Super Admin',
  'superuser',
  true,
  NOW(),
  NOW()
) ON CONFLICT (email) DO NOTHING;

-- Create profile for superuser
INSERT INTO public.profiles (
  user_id,
  bio,
  avatar_url,
  phone,
  company,
  website,
  location,
  total_referrals,
  total_earnings,
  commission_rate,
  created_at,
  updated_at
)
SELECT 
  u.id,
  'SuperUser Administrator',
  NULL,
  NULL,
  'PromoHub',
  NULL,
  NULL,
  0,
  0,
  0.20,
  NOW(),
  NOW()
FROM public.users u
WHERE u.email = 'ikhsanefendi67@gmail.com'
AND NOT EXISTS (
  SELECT 1 FROM public.profiles WHERE user_id = u.id
)
ON CONFLICT (user_id) DO NOTHING;

-- Grant all permissions
INSERT INTO public.roles (
  id,
  name,
  description,
  permissions,
  created_at
) VALUES (
  'superuser',
  'Super User',
  'Full system access',
  ARRAY['*'],
  NOW()
) ON CONFLICT (id) DO NOTHING;

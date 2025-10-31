-- Create test user with hashed password for '12345'
-- Password hash: $2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/KFm
INSERT INTO "User" (id, email, password, name, phone, role, locale, "createdAt", "updatedAt")
VALUES (
  gen_random_uuid()::text,
  'test@test.com',
  '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/KFm',
  'Test User',
  '+96800000000',
  'USER',
  'en',
  NOW(),
  NOW()
)
ON CONFLICT (email) DO UPDATE SET
  password = '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/KFm',
  name = 'Test User',
  phone = '+96800000000',
  "updatedAt" = NOW();

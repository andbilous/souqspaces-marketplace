#!/bin/bash

# Create test user via API
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@test.com",
    "password": "12345",
    "name": "Test User",
    "phone": "+96800000000",
    "locale": "en"
  }'

# RBAC (Role-Based Access Control) Implementation

## Overview

SouqSpaces now has a complete RBAC system to protect admin endpoints and control access based on user roles.

## Components

### 1. **RolesGuard** (`src/modules/auth/guards/roles.guard.ts`)
- Checks if user has required role
- Throws `ForbiddenException` if user lacks required role
- Uses Reflector to read `@Roles()` metadata

### 2. **@Roles() Decorator** (`src/modules/auth/decorators/roles.decorator.ts`)
- Marks which roles are allowed for an endpoint
- Can be used on controller class or individual methods
- Supports multiple roles: `@Roles('ADMIN', 'MARKET_ADMIN')`

### 3. **User Roles**
- **USER** - Regular marketplace user
- **ADMIN** - Full system administrator
- **MARKET_ADMIN** - Market-specific administrator

## Usage

### Protect Entire Controller
```typescript
@Controller('admin')
@UseGuards(JwtAccessGuard, RolesGuard)
@Roles('ADMIN', 'MARKET_ADMIN')
export class AdminController {
  // All endpoints require ADMIN or MARKET_ADMIN role
}
```

### Protect Individual Endpoint
```typescript
@Post('markets')
@Roles('ADMIN')
async createMarket(@Body() dto: CreateAdminMarketDto) {
  // Only ADMIN can create markets
  return await this.adminService.createMarket(dto);
}
```

### Override Controller-Level Roles
```typescript
@Controller('admin')
@UseGuards(JwtAccessGuard, RolesGuard)
@Roles('ADMIN', 'MARKET_ADMIN')
export class AdminController {
  @Get('templates')
  // Inherits ADMIN, MARKET_ADMIN from controller
  async getTemplates() { }

  @Post('markets')
  @Roles('ADMIN')  // Override: only ADMIN, not MARKET_ADMIN
  async createMarket() { }
}
```

## Admin Controller Protection

### Read Operations (ADMIN + MARKET_ADMIN)
- `GET /admin/markets` - View all markets
- `GET /admin/markets/:id` - View market details
- `GET /admin/templates` - View market templates
- `GET /admin/markets/:id/stats` - View market statistics
- `GET /admin/markets/:id/listings-count` - View listings count
- `GET /admin/markets/:id/users-count` - View users count
- `GET /admin/markets/:id/revenue` - View market revenue
- `GET /admin/markets/:id/features` - View market features
- `GET /admin/markets/:id/regulations` - View market regulations
- `GET /admin/dashboard` - View admin dashboard

### Write Operations (ADMIN Only)
- `POST /admin/markets` - Create market
- `PUT /admin/markets/:id` - Update market
- `DELETE /admin/markets/:id` - Delete market
- `POST /admin/markets/:id/activate` - Activate market
- `POST /admin/markets/:id/deactivate` - Deactivate market
- `PUT /admin/markets/:id/features` - Update features
- `POST /admin/markets/:id/features/:feature/enable` - Enable feature
- `POST /admin/markets/:id/features/:feature/disable` - Disable feature
- `PUT /admin/markets/:id/regulations` - Update regulations

## Error Handling

### Unauthorized Access
When user lacks required role:
```json
{
  "statusCode": 403,
  "message": "User role \"USER\" does not have access to this resource. Required roles: ADMIN, MARKET_ADMIN",
  "error": "Forbidden"
}
```

### Missing Authentication
When JWT token is invalid or missing:
```json
{
  "statusCode": 401,
  "message": "Unauthorized",
  "error": "Unauthorized"
}
```

## Implementation Details

### Guard Execution Order
1. **JwtAccessGuard** - Validates JWT token and extracts user
2. **RolesGuard** - Checks if user has required role

### Role Extraction
- Role is extracted from JWT token payload
- User object is attached to request: `request.user.role`
- RolesGuard reads metadata from decorator

### Metadata Resolution
- Method-level `@Roles()` overrides class-level
- If no roles specified, access is allowed (public endpoint)
- Multiple roles use OR logic (user needs ANY of the roles)

## Testing

### Test with ADMIN Role
```bash
# 1. Register user
POST /auth/register
{
  "email": "admin@example.com",
  "password": "password123"
}

# 2. Promote to ADMIN (in database)
UPDATE users SET role = 'ADMIN' WHERE email = 'admin@example.com';

# 3. Login
POST /auth/login
{
  "email": "admin@example.com",
  "password": "password123"
}

# 4. Use token to access admin endpoints
GET /admin/markets
Authorization: Bearer <token>
```

### Test Unauthorized Access
```bash
# Try to access admin endpoint with USER role
GET /admin/markets
Authorization: Bearer <user_token>

# Response: 403 Forbidden
```

## Future Enhancements

### Planned Features
1. **Granular Permissions**
   - Instead of just roles, add specific permissions
   - Example: `can_create_market`, `can_delete_listing`

2. **Permission Matrix**
   - Define which roles have which permissions
   - Dynamic permission assignment

3. **Audit Logging**
   - Log all admin actions
   - Track who changed what and when

4. **Resource-Level Access Control**
   - MARKET_ADMIN can only manage their own market
   - Not just role-based, but also resource-based

5. **API Documentation**
   - Document required roles in Swagger/OpenAPI
   - Show role requirements in API docs

## Security Best Practices

### ✅ Implemented
- JWT token validation before role check
- Role stored in secure JWT token
- Confirmation dialogs on frontend for destructive actions
- Error messages don't expose sensitive info

### ⚠️ Recommendations
- Rotate JWT secrets regularly
- Use HTTPS in production
- Implement rate limiting on auth endpoints
- Add audit logging for all admin actions
- Implement 2FA for admin accounts
- Regular security audits

## Troubleshooting

### "User not found in request"
- Ensure JwtAccessGuard is applied before RolesGuard
- Check JWT token is valid
- Verify user is authenticated

### "User role does not have access"
- Check user role in database
- Verify correct role is in JWT token
- Check @Roles() decorator on endpoint

### Roles not working
- Ensure RolesGuard is in providers
- Verify @UseGuards(RolesGuard) is applied
- Check @Roles() decorator is present
- Verify Reflector is injected in RolesGuard

## Files Modified

- `src/modules/auth/guards/roles.guard.ts` - NEW
- `src/modules/auth/decorators/roles.decorator.ts` - NEW
- `src/modules/auth/auth.module.ts` - Updated (added RolesGuard)
- `src/modules/admin/admin.controller.ts` - Updated (added @UseGuards, @Roles)

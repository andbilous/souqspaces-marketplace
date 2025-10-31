# SouqSpaces Admin Panel Documentation

## Overview

The admin panel is a comprehensive management interface for SouqSpaces administrators to manage markets, moderate listings, and manage user accounts.

## Features

### 1. **Admin Dashboard** (`/admin`)
- **Overview Statistics**:
  - Total Markets
  - Active Markets
  - Total Listings
  - Total Users
  - Pending Listings
  - Total Revenue

- **Quick Actions**:
  - Manage Markets
  - Moderate Listings
  - Manage Users
  - Back to Seller Dashboard

- **System Status**:
  - API Status
  - Database Connection
  - Cache Status

### 2. **Markets Management** (`/admin/markets`)
- **Create New Market**:
  - Market Name
  - Country
  - Currency
  - Automatic activation

- **Market Operations**:
  - View all markets
  - Activate/Deactivate markets
  - Delete markets
  - View market details (creation date)

- **Market List**:
  - Sortable table with market information
  - Status indicators (Active/Inactive)
  - Quick action buttons

### 3. **Listings Moderation** (`/admin/listings`)
- **Filter Listings**:
  - All listings
  - Pending (awaiting approval)
  - Active (approved)
  - Rejected

- **Moderation Actions**:
  - Approve pending listings
  - Reject listings
  - Delete listings
  - View listing details

- **Listing Information**:
  - Thumbnail image
  - Title and description
  - Price and currency
  - Category
  - Status badge
  - Creation date
  - Seller information

### 4. **Users Management** (`/admin/users`)
- **User Statistics**:
  - Total Users count
  - Admin count
  - Regular Users count

- **User Filtering**:
  - All users
  - Regular users
  - Admin users

- **User Operations**:
  - Promote users to admin
  - Demote admins to users
  - Delete user accounts
  - View user details

- **User Information**:
  - Email address
  - User role
  - Join date
  - Avatar (auto-generated)

## Access Control

### Admin Panel Access
- Only users with `ADMIN` or `MARKET_ADMIN` role can access the admin panel
- Admin panel link appears in user menu dropdown for admin users
- Non-admin users cannot access admin routes

### User Roles
1. **USER** - Regular marketplace user
2. **ADMIN** - Full system administrator
3. **MARKET_ADMIN** - Market-specific administrator

## Navigation

### Sidebar Navigation
- **Dashboard** - Main admin overview
- **Markets** - Market management
- **Listings** - Listing moderation
- **Users** - User management

### Mobile Responsive
- Collapsible sidebar for mobile devices
- Full navigation menu on desktop
- Touch-friendly buttons and controls

## Features

### Real-time Updates
- Statistics update automatically
- User actions reflected immediately
- No page refresh required for most operations

### Confirmation Dialogs
- Delete operations require confirmation
- Promotion/demotion operations require confirmation
- Prevents accidental data loss

### Status Indicators
- Color-coded badges for status
- Visual feedback for all operations
- Loading states during API calls

### Error Handling
- User-friendly error messages
- Graceful fallbacks
- Detailed console logging for debugging

## API Integration

### Endpoints Used
- `GET /admin/markets` - Fetch all markets
- `POST /admin/markets` - Create new market
- `PUT /admin/markets/:id` - Update market
- `DELETE /admin/markets/:id` - Delete market
- `POST /admin/markets/:id/activate` - Activate market
- `POST /admin/markets/:id/deactivate` - Deactivate market

- `GET /listings` - Fetch all listings
- `PUT /listings/:id` - Update listing status
- `DELETE /listings/:id` - Delete listing

- `GET /users` - Fetch all users
- `PUT /users/:id` - Update user role
- `DELETE /users/:id` - Delete user

## Styling

### Design System
- **Color Scheme**: Gray/White (Carrot template style)
- **Icons**: Lucide React icons
- **Components**: Custom shadcn/ui components
- **Responsive**: Mobile-first design

### Component Library
- Button (multiple variants)
- Card (with header, content, description)
- Badge (status indicators)
- Input (form fields)

## Security Considerations

### Authentication
- JWT token required for all admin operations
- Token stored in localStorage
- Automatic logout on token expiration

### Authorization
- Role-based access control (RBAC)
- Admin-only routes protected
- User role verification on each request

### Data Protection
- Confirmation dialogs for destructive operations
- No sensitive data exposed in UI
- Secure API communication

## Future Enhancements

### Planned Features
1. **Advanced Filtering**
   - Date range filters
   - Search functionality
   - Advanced sorting options

2. **Bulk Operations**
   - Bulk approve/reject listings
   - Bulk user promotion
   - Bulk market activation

3. **Analytics Dashboard**
   - Revenue charts
   - User growth trends
   - Listing performance metrics

4. **Audit Logging**
   - Track all admin actions
   - Change history
   - Admin activity reports

5. **Notifications**
   - Real-time notifications
   - Email alerts
   - In-app notifications

6. **Export/Import**
   - Export user data
   - Export market statistics
   - Import bulk data

## Troubleshooting

### Admin Panel Not Accessible
- Verify user role is ADMIN or MARKET_ADMIN
- Check localStorage for valid token
- Clear browser cache and try again

### API Errors
- Check backend server is running
- Verify API endpoints are accessible
- Check network connection

### UI Issues
- Clear browser cache
- Try different browser
- Check responsive design on mobile

## Support

For issues or questions about the admin panel, please contact the development team or check the main project documentation.

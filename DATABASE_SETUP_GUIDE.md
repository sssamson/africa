# Database Integration Guide

## Changes Made

### 1. Login Authentication from Database (app/page.tsx)

**Before:** Login was hardcoded to check:
```
email: "adminnextjs@gmail.com"
password: "1234567890"
```

**After:** Login now queries Firestore database for user credentials.

The `Login1` function now:
- Queries the `users` collection in Firestore
- Searches for a user with matching email
- Validates the password against the database
- Shows appropriate error messages if user not found or password incorrect

### 2. Products from Database (app/(components)/(content-layout)/dashboards/sales/page.tsx)

**Before:** Products were imported from hardcoded data:
```typescript
import { Products } from '@/shared/data/dashboards/salesdata'
```

**After:** Products are now fetched from Firestore on component mount using `useEffect`.

The component now:
- Fetches products from the `products` collection in Firestore
- Shows a loading state while fetching
- Displays products dynamically
- Shows "No products available" if collection is empty

---

## Firestore Database Setup

### 1. Create Users Collection

In Firebase Console, create a collection named `users` with documents like:

```json
{
  "email": "adminnextjs@gmail.com",
  "password": "1234567890",
  "name": "Admin User",
  "role": "admin"
}
```

**Document ID:** Can be auto-generated or use email as ID

**Fields:**
- `email` (string) - User's email
- `password` (string) - User's password (⚠️ See Security Note below)
- `name` (string) - User's full name
- `role` (string) - User role (admin, user, etc.)

### 2. Create Products Collection

In Firebase Console, create a collection named `products` with documents like:

```json
{
  "image": "../../assets/images/ecommerce/png/11.png",
  "name": "TaoTronics Wall Clock",
  "price": "$699",
  "stockStatus": "In Stock",
  "stockColor": "text-success",
  "sales": "1000"
}
```

**Document ID:** Can be auto-generated or use product name

**Fields:**
- `image` (string) - Path to product image
- `name` (string) - Product name
- `price` (string) - Product price
- `stockStatus` (string) - "In Stock" or "Out Of Stock"
- `stockColor` (string) - CSS class for color ("text-success" or "text-danger")
- `sales` (string) - Number of sales

---

## ⚠️ Security Notes

### Password Storage
**Current implementation stores passwords in plain text - NOT RECOMMENDED FOR PRODUCTION**

For production, you should:
1. Use Firebase Authentication instead of manual password checking
2. Hash passwords using bcrypt before storing
3. Never store plain text passwords

### Firestore Security Rules
Add these rules to your Firestore to protect user data:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - only authenticated users can read their own data
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Products collection - anyone can read, only admins can write
    match /products/{document=**} {
      allow read: if true;
      allow write: if request.auth.token.admin == true;
    }
  }
}
```

---

## Testing the Integration

### Test Login:
1. Add a user document to the `users` collection
2. Go to login page
3. Enter the email and password from your database
4. Should redirect to `/dashboards/sales`

### Test Products:
1. Add product documents to the `products` collection
2. Navigate to the sales dashboard
3. Products should appear in "Top Selling Products" section

---

## Troubleshooting

### Products not loading?
- Check browser console for errors
- Verify `products` collection exists in Firestore
- Check Firestore security rules allow read access

### Login not working?
- Verify user document exists in `users` collection
- Check email and password match exactly
- Look for error messages in browser console

### Import errors?
- Ensure `db` is exported from `shared/firebase/firebaseapi.tsx`
- Verify Firebase Firestore is initialized in your config


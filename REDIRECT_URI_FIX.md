# Google OAuth Redirect URI Mismatch Fix

## Problem
You're getting "Error 400: redirect_uri_mismatch" because the redirect URI in your Google OAuth configuration doesn't match what your application is sending.

## Solution

### 1. Update Google Cloud Console Redirect URIs

Go to your Google Cloud Console OAuth client configuration and add these redirect URIs:

**For Local Development:**
- `http://localhost:3000/api/auth/callback/google`
- `http://localhost:3001/api/auth/callback/google` (backup port)

**For Production (Vercel):**
- `https://stock-education-web-main.vercel.app/api/auth/callback/google`

### 2. Steps to Fix in Google Cloud Console

1. **Go to Google Cloud Console**: https://console.cloud.google.com/apis/credentials
2. **Find your OAuth 2.0 Client ID**: `244349194151-03ak10s4p0dqs8j7mb6q782s1ank5qgc.apps.googleusercontent.com`
3. **Click on the client ID** to edit it
4. **In "Authorized redirect URIs" section, add:**
   ```
   http://localhost:3000/api/auth/callback/google
   http://localhost:3001/api/auth/callback/google
   https://stock-education-web-main.vercel.app/api/auth/callback/google
   ```
5. **Click "Save"**

### 3. Update Environment Variables

The NEXTAUTH_URL should match your current server port. Since your server is running on port 3000, make sure your `.env` file has:

```bash
NEXTAUTH_URL=http://localhost:3000
```

### 4. Restart Your Application

After updating the redirect URIs in Google Cloud Console, restart your development server:

```bash
pkill -f "next dev" && npm run dev
```

## Common Issues

- **Port Mismatch**: Make sure the port in NEXTAUTH_URL matches your actual server port
- **HTTP vs HTTPS**: Use `http://` for local development, `https://` for production
- **Trailing Slash**: Don't add trailing slashes to the redirect URIs
- **Case Sensitivity**: Make sure the URIs match exactly (case-sensitive)

## Verification

After making these changes, test the Google sign-in again. The redirect URI mismatch error should be resolved.

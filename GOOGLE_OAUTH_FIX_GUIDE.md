# Google OAuth "invalid_client" Error Fix

## Problem
You're getting "Error 401: invalid_client" because the Google OAuth client ID in your `.env` file doesn't exist or isn't properly configured.

## Solution Steps

### 1. Create a New Google OAuth Client

1. **Go to Google Cloud Console**: https://console.cloud.google.com/apis/credentials
2. **Select or Create a Project**:
   - If you don't have a project, click "New Project"
   - Name it "Stock Education App" or similar
3. **Enable Google+ API**:
   - Go to "APIs & Services" → "Library"
   - Search for "Google+ API" and enable it
4. **Create OAuth 2.0 Client ID**:
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth 2.0 Client ID"
   - If prompted, configure OAuth consent screen first:
     - Choose "External" user type
     - Fill in app name: "Stock Education Platform"
     - Add your email for support and developer contact
     - Save and continue through all steps

### 2. Configure OAuth Client

**Application type**: Web application
**Name**: Stock Education Web App

**Authorized JavaScript origins**:
- `http://localhost:3000`
- `http://localhost:3001`

**Authorized redirect URIs**:
- `http://localhost:3000/api/auth/callback/google`
- `http://localhost:3001/api/auth/callback/google`

### 3. Update Environment Variables

After creating the OAuth client, copy the new credentials and update your `.env` file:

```bash
GOOGLE_CLIENT_ID=your-new-client-id-here
GOOGLE_CLIENT_SECRET=your-new-client-secret-here
```

### 4. Restart the Server

```bash
npm run dev
```

## Alternative: Use Demo Credentials

If you want to test the app immediately without setting up Google OAuth:

**Email**: `demo@example.com`
**Password**: `demo123`

## Current Status
- ✅ Server running on: http://localhost:3000
- ✅ Demo credentials working
- ❌ Google OAuth needs new client ID

# Manual Google OAuth Setup Guide

## Quick Setup Steps

### 1. Access Google Cloud Console
- Open a new incognito/private browser window
- Go to: https://console.cloud.google.com
- Sign in with your Google account

### 2. Create or Select Project
- If you don't have a project, click "New Project"
- Name it "Stock Education App" or similar
- Click "Create"

### 3. Enable Google+ API
- Go to "APIs & Services" → "Library"
- Search for "Google+ API"
- Click on it and press "Enable"

### 4. Create OAuth Credentials
- Go to "APIs & Services" → "Credentials"
- Click "Create Credentials" → "OAuth 2.0 Client ID"
- If prompted, configure OAuth consent screen first:
  - Choose "External" user type
  - Fill in app name: "Stock Education Platform"
  - Add your email for support and developer contact
  - Save and continue through all steps

### 5. Configure OAuth Client
- Application type: "Web application"
- Name: "Stock Education Web App"
- Authorized JavaScript origins:
  - `http://localhost:3000`
  - `http://localhost:3001`
- Authorized redirect URIs:
  - `http://localhost:3000/api/auth/callback/google`
  - `http://localhost:3001/api/auth/callback/google`
- Click "Create"

### 6. Copy Credentials
- Copy the Client ID (ends with .apps.googleusercontent.com)
- Copy the Client Secret
- Update your `.env.local` file with these values

### 7. Update .env.local
Replace the placeholder values in `.env.local`:
```bash
GOOGLE_CLIENT_ID=your-actual-client-id-here
GOOGLE_CLIENT_SECRET=your-actual-client-secret-here
```

### 8. Restart the Server
```bash
npm run dev
```

## Troubleshooting

If you get "Error 400" when accessing Google Cloud Console:
1. Clear browser cache and cookies
2. Try incognito/private mode
3. Make sure you're signed in to the correct Google account
4. Try a different browser

## Current Status
✅ NEXTAUTH_URL: http://localhost:3000
✅ NEXTAUTH_SECRET: Generated
❌ GOOGLE_CLIENT_ID: Needs real value
❌ GOOGLE_CLIENT_SECRET: Needs real value

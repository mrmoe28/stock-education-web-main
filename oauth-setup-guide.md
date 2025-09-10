# Google OAuth Setup Guide

## The Issue
Your current OAuth Client ID is not being recognized by Google, causing "Error 401: invalid_client"

## Solution: Create NEW OAuth Credentials

### Step 1: Go to Google Cloud Console
1. Open: https://console.cloud.google.com/
2. Make sure you're signed in with: ekosolarize@gmail.com

### Step 2: Select or Create a Project
1. Click the project dropdown at the top
2. Either select your existing project OR create a new one called "Stock Education Web"

### Step 3: Enable Google+ API
1. Go to "APIs & Services" → "Library"
2. Search for "Google+ API" 
3. Click on it and press "Enable"

### Step 4: Create NEW OAuth 2.0 Credentials
1. Go to "APIs & Services" → "Credentials"
2. Click "+ CREATE CREDENTIALS" → "OAuth client ID"
3. If asked, configure OAuth consent screen first:
   - User Type: External
   - App name: Stock Education Web
   - User support email: ekosolarize@gmail.com
   - Developer contact: ekosolarize@gmail.com
   - Save and continue through all steps

### Step 5: Configure OAuth Client
1. Application type: **Web application**
2. Name: **Stock Education Web Production**
3. Authorized JavaScript origins - Add these EXACTLY:
   ```
   https://stock-education-web.vercel.app
   http://localhost:3000
   ```
4. Authorized redirect URIs - Add these EXACTLY:
   ```
   https://stock-education-web.vercel.app/api/auth/callback/google
   http://localhost:3000/api/auth/callback/google
   ```
5. Click "CREATE"

### Step 6: Copy Your New Credentials
After creating, Google will show you:
- **Client ID**: (looks like: xxxxx.apps.googleusercontent.com)
- **Client Secret**: (looks like: GOCSPX-xxxxx)

COPY THESE IMMEDIATELY!

### Step 7: Update Vercel Environment Variables
I'll help you update these once you have the new credentials.

## Important Notes
- Do NOT reuse the old client ID (244349194151-6hj38eejgi18rir1hk8tf5cgjobbuc94)
- Create a completely NEW OAuth client
- Make sure there are NO spaces or newlines when copying credentials
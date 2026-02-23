# GitHub OAuth Setup Guide

This application uses GitHub OAuth 2.0 to authenticate users and access their repositories. Follow these steps to set it up.

## Step 1: Register GitHub OAuth Application

1. Go to GitHub Settings → Developer settings → OAuth Apps
   - URL: https://github.com/settings/developers
2. Click **"New OAuth App"**
3. Fill in the application details:
   - **Application name**: GitHub Dashboard (or your preferred name)
   - **Homepage URL**: `http://localhost:3000` (for local development) or your domain
   - **Authorization callback URL**: `http://localhost:3000/api/github/callback`
   
   For production, use:
   - **Homepage URL**: `https://yourdomain.com`
   - **Authorization callback URL**: `https://yourdomain.com/api/github/callback`

4. Click **"Register application"**
5. You'll see your **Client ID** and **Client Secret**

## Step 2: Configure Environment Variables

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Add your GitHub OAuth credentials:
   ```env
   NEXT_PUBLIC_GITHUB_CLIENT_ID=your_github_client_id_here
   GITHUB_CLIENT_SECRET=your_github_client_secret_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

3. Replace the values with your GitHub OAuth app credentials

## Step 3: Run the Application

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:3000`

## Step 4: Test OAuth Flow

1. Click **"Sign in with GitHub"** on the login page
2. You'll be redirected to GitHub to authorize the app
3. After authorization, you'll be redirected back to the dashboard
4. Your profile and repositories will be displayed

## Features

### Login Page
- Beautiful, modern GitHub-styled login interface
- OAuth 2.0 authentication with GitHub
- Security highlights (100% Secure, OAuth 2.0 Verified, Real-time Data)

### Dashboard
- **User Profile Section**: View your GitHub profile with stats
- **Repositories Grid**: Browse all your repositories with:
  - Repository name and description
  - Programming language
  - Stars and forks count
  - Update date
  - Topics/tags
  - "New" badge for recently updated repos
- **Search Functionality**: Filter repositories by name, language, or topic
- **User Menu**: Quick access to profile and logout

## API Routes

### `/api/github/login`
Redirects to GitHub authorization URL

**Method**: GET
**Params**: None
**Response**: Redirect to GitHub OAuth URL

### `/api/github/callback`
Handles OAuth callback from GitHub

**Method**: GET
**Params**: 
- `code`: Authorization code from GitHub
**Response**: Exchanges code for access token, sets secure cookie, redirects to dashboard

### `/api/user`
Fetch current authenticated user data

**Method**: GET
**Auth**: Requires valid github_token cookie
**Response**: GitHub user object with profile information

### `/api/repos`
Fetch all repositories for authenticated user

**Method**: GET
**Auth**: Requires valid github_token cookie
**Response**: Array of repository objects

### `/api/logout`
Clear authentication and logout user

**Method**: POST
**Response**: JSON success response, clears github_token cookie

## Security Features

1. **Secure Token Storage**: Access tokens are stored in httpOnly cookies
2. **Server-side Token Exchange**: Client secret never exposed to frontend
3. **SameSite Protection**: Cookies use SameSite=Lax to prevent CSRF
4. **HTTPS Only** (in production): Secure flag set for production deployments
5. **Token Validation**: Tokens validated server-side for all API requests

## Troubleshooting

### "Invalid client ID" error
- Check that `NEXT_PUBLIC_GITHUB_CLIENT_ID` is correctly set
- Verify the Client ID in your GitHub OAuth app settings

### "Redirect URI mismatch" error
- Ensure the callback URL in GitHub settings matches exactly:
  - Local: `http://localhost:3000/api/github/callback`
  - Production: `https://yourdomain.com/api/github/callback`

### User data not loading
- Check that the access token is being saved correctly
- Ensure `GITHUB_CLIENT_SECRET` is set in `.env.local`
- Verify GitHub API rate limits haven't been exceeded

### "Unauthorized" when accessing dashboard
- Make sure you're logged in first (visit login page)
- Check that cookies are enabled in your browser
- Clear cookies and try logging in again

## Rate Limits

GitHub API has rate limits:
- **Authenticated requests**: 5,000 per hour per user
- **Repository requests**: Limited by above

To check your current rate limit, visit: https://api.github.com/rate_limit

## Next Steps

After setup, you can:
- Customize the UI with your own branding
- Add additional GitHub API integrations (issues, pull requests, etc.)
- Deploy to production using Vercel, GitHub Pages, or your own server
- Add database integration to store user data

## Resources

- [GitHub OAuth Documentation](https://docs.github.com/en/developers/apps/building-oauth-apps)
- [GitHub REST API Reference](https://docs.github.com/en/rest)
- [Next.js Documentation](https://nextjs.org/docs)

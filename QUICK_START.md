# Quick Start Guide - GitHub OAuth Dashboard

Get your GitHub OAuth Dashboard running in 5 minutes!

## 1️⃣ Create GitHub OAuth App (2 minutes)

1. Visit: https://github.com/settings/developers
2. Click **"New OAuth App"**
3. Fill in:
   - **Application name**: `GitHub Dashboard`
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/api/github/callback`
4. Click **"Register application"**
5. **Copy your Client ID and Client Secret** (you'll need these)

## 2️⃣ Configure Environment (1 minute)

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_GITHUB_CLIENT_ID=paste_your_client_id_here
GITHUB_CLIENT_SECRET=paste_your_client_secret_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 3️⃣ Install & Run (2 minutes)

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser

## ✨ Done!

Click **"Sign in with GitHub"** and authorize the app. You'll see:
- Your GitHub profile
- All your repositories
- Repository stats (stars, forks, language)
- Search functionality
- Real-time updates

## 🚀 Deploy to Production

### Using Vercel (Recommended)

1. Push your code to GitHub
2. Go to https://vercel.com
3. Import your repository
4. Add environment variables in Settings:
   - `NEXT_PUBLIC_GITHUB_CLIENT_ID`
   - `GITHUB_CLIENT_SECRET`
   - `NEXT_PUBLIC_APP_URL=your-domain.vercel.app`
5. Deploy!

### Update GitHub OAuth App for Production

1. Go back to https://github.com/settings/developers
2. Update **Authorization callback URL** to:
   ```
   https://your-domain.vercel.app/api/github/callback
   ```
3. Update **Homepage URL** to:
   ```
   https://your-domain.vercel.app
   ```

## 📚 Features

✅ GitHub OAuth authentication  
✅ User profile display  
✅ Repository listing with search  
✅ Real-time GitHub data  
✅ Responsive design  
✅ Secure token storage  
✅ One-click logout  

## 🆘 Need Help?

See `GITHUB_OAUTH_SETUP.md` for detailed troubleshooting and configuration instructions.

---

**That's it! You now have a fully functional GitHub OAuth Dashboard! 🎉**

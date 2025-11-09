# 🚀 Deployment Guide - Simple Notes

## Deploy to Vercel (Recommended - 5 minutes)

### Step 1: Push to GitHub

1. Create a new repository on GitHub:
   - Go to https://github.com/new
   - Name it "simple-notes" (or any name you prefer)
   - Don't initialize with README (you already have one)
   - Click "Create repository"

2. Push your code to GitHub:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/simple-notes.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Deploy to Vercel

1. Go to https://vercel.com/signup
2. Sign up with your GitHub account
3. Click "Add New Project"
4. Import your "simple-notes" repository
5. Configure your project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: ./
   - **Build Command**: `npm run build` (auto-filled)
   - **Output Directory**: .next (auto-filled)

6. **Add Environment Variables** (IMPORTANT):
   Click "Environment Variables" and add these from your `.env.local` file:
   
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id_here
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id_here
   ```

7. Click "Deploy"

### Step 3: Wait for Deployment

- Vercel will build and deploy your app (takes 2-3 minutes)
- You'll get a URL like: `https://simple-notes-xyz.vercel.app`
- Every time you push to GitHub, Vercel will auto-deploy!

---

## Alternative: Deploy to Netlify

### Step 1: Push to GitHub (same as above)

### Step 2: Deploy to Netlify

1. Go to https://app.netlify.com/signup
2. Sign up with your GitHub account
3. Click "Add new site" → "Import an existing project"
4. Choose GitHub and select your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
   - **Framework**: Next.js

6. Add environment variables (same as Vercel)
7. Click "Deploy site"

---

## Alternative: Deploy to Railway

### Step 1: Push to GitHub (same as above)

### Step 2: Deploy to Railway

1. Go to https://railway.app
2. Sign up with your GitHub account
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway will auto-detect Next.js
6. Add environment variables in the "Variables" tab
7. Your app will be deployed automatically!

---

## Quick Deploy Commands

If you have Vercel CLI installed:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts and add your environment variables when asked
```

---

## Post-Deployment Checklist

✅ Test your deployed app with a custom link
✅ Create a note and verify it saves
✅ Test on mobile device
✅ Check that real-time sync works
✅ Verify Firebase connection is working

---

## Troubleshooting

### Build fails with "Firebase not configured"
- Make sure all environment variables are added in Vercel/Netlify
- Check that variable names start with `NEXT_PUBLIC_`

### App loads but can't save notes
- Check Firebase console for security rules
- Verify Firestore is enabled
- Check browser console for errors

### "Module not found" errors
- Run `npm install` locally
- Make sure `package.json` is committed
- Try `npm run build` locally to test

---

## Your App URLs

After deployment, you'll have:
- **Production URL**: `https://your-app.vercel.app`
- **Preview URLs**: Generated for each pull request
- **Custom Domain**: Can be added in Vercel settings

---

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment
- Firebase Setup: https://firebase.google.com/docs/web/setup

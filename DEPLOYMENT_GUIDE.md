# 🚀 Deployment Guide - Vercel

This guide will help you deploy your Expense Tracker application to Vercel.

---

## 📋 Prerequisites

Before deploying, make sure you have:

- ✅ A GitHub account
- ✅ A Vercel account (sign up at [vercel.com](https://vercel.com))
- ✅ Your Supabase project URL and Anon Key
- ✅ Git installed on your computer

---

## 🔧 Step 1: Prepare Your Project

### 1.1 Create a `.gitignore` file (if not exists)

Make sure your `.gitignore` includes:

```
# dependencies
node_modules/

# production
dist/
build/

# environment variables
.env
.env.local
.env.production

# misc
.DS_Store
*.log
```

### 1.2 Verify `.env.example` exists

Your `.env.example` should contain:

```
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

---

## 📦 Step 2: Push to GitHub

### 2.1 Initialize Git (if not already done)

```bash
git init
git add .
git commit -m "Initial commit - Expense Tracker"
```

### 2.2 Create a GitHub Repository

1. Go to [github.com](https://github.com)
2. Click **"New repository"**
3. Name it: `expense-tracker`
4. Choose **Public** or **Private**
5. **DO NOT** initialize with README (you already have one)
6. Click **"Create repository"**

### 2.3 Push Your Code

```bash
git remote add origin https://github.com/YOUR_USERNAME/expense-tracker.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## 🌐 Step 3: Deploy to Vercel

### 3.1 Sign Up / Log In to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** or **"Log In"**
3. Choose **"Continue with GitHub"**
4. Authorize Vercel to access your GitHub account

### 3.2 Import Your Project

1. Click **"Add New..."** → **"Project"**
2. Find your `expense-tracker` repository
3. Click **"Import"**

### 3.3 Configure Project Settings

**Framework Preset:** Vite  
**Root Directory:** `./` (leave as default)  
**Build Command:** `npm run build`  
**Output Directory:** `dist`  

### 3.4 Add Environment Variables

Click **"Environment Variables"** and add:

| Name | Value |
|------|-------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon key |

**Where to find these:**
- Go to your Supabase project
- Click **Settings** → **API**
- Copy **Project URL** and **anon/public key**

### 3.5 Deploy!

1. Click **"Deploy"**
2. Wait 1-2 minutes for the build to complete
3. 🎉 Your app is live!

---

## 🔐 Step 4: Configure Supabase for Production

### 4.1 Add Your Vercel Domain to Supabase

1. Go to your Supabase project
2. Click **Authentication** → **URL Configuration**
3. Add your Vercel URL to **Site URL**:
   ```
   https://your-app-name.vercel.app
   ```
4. Add to **Redirect URLs**:
   ```
   https://your-app-name.vercel.app/**
   ```

### 4.2 Update Email Templates (Optional)

1. Go to **Authentication** → **Email Templates**
2. Update the redirect URLs to your Vercel domain

---

## ✅ Step 5: Test Your Deployment

1. Visit your Vercel URL: `https://your-app-name.vercel.app`
2. Try signing up with a new account
3. Test login
4. Add a transaction
5. Update your profile

---

## 🔄 Step 6: Continuous Deployment

Every time you push to GitHub, Vercel will automatically:
- ✅ Build your app
- ✅ Deploy the new version
- ✅ Update your live site

### To deploy updates:

```bash
git add .
git commit -m "Your update message"
git push
```

Vercel will automatically deploy in ~1-2 minutes!

---

## 🎨 Step 7: Custom Domain (Optional)

### 7.1 Add a Custom Domain

1. In Vercel, go to your project
2. Click **Settings** → **Domains**
3. Enter your domain name
4. Follow the DNS configuration instructions

### 7.2 Update Supabase

Add your custom domain to Supabase redirect URLs:
```
https://yourdomain.com/**
```

---

## 🐛 Troubleshooting

### Build Fails

**Check the build logs in Vercel:**
1. Go to your project in Vercel
2. Click **Deployments**
3. Click the failed deployment
4. Check the logs for errors

**Common issues:**
- Missing environment variables
- TypeScript errors
- Missing dependencies

### White Screen After Deployment

1. Open browser console (F12)
2. Check for errors
3. Verify environment variables are set correctly
4. Make sure Supabase URL is added to redirect URLs

### Authentication Not Working

1. Check Supabase redirect URLs include your Vercel domain
2. Verify environment variables are correct
3. Check browser console for CORS errors

---

## 📊 Monitoring Your App

### Vercel Analytics (Free)

1. Go to your project in Vercel
2. Click **Analytics**
3. Enable **Web Analytics**
4. View visitor stats, performance metrics

### Supabase Monitoring

1. Go to Supabase project
2. Click **Database** → **Usage**
3. Monitor API requests, database size

---

## 🎉 You're Done!

Your Expense Tracker is now live on the internet! 🚀

**Share your app:**
- Copy your Vercel URL
- Share with friends and family
- Add to your portfolio

**Next steps:**
- Add more features
- Customize the design
- Add analytics
- Set up custom domain

---

## 📞 Need Help?

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Supabase Docs:** [supabase.com/docs](https://supabase.com/docs)
- **Vite Docs:** [vitejs.dev](https://vitejs.dev)

---

**Happy Deploying! 🎊**

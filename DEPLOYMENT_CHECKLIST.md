# ✅ Vercel Deployment Checklist

Quick reference for deploying to Vercel.

---

## Before You Start

- [ ] Supabase project is set up and working locally
- [ ] `.env` file has correct Supabase credentials
- [ ] App works perfectly on `localhost`
- [ ] GitHub account created
- [ ] Vercel account created (use GitHub to sign up)

---

## Deployment Steps

### 1️⃣ Push to GitHub

```bash
# Initialize git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "Ready for deployment"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/expense-tracker.git
git branch -M main
git push -u origin main
```

### 2️⃣ Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Add New..."** → **"Project"**
3. Import your `expense-tracker` repo
4. **Framework:** Vite
5. **Build Command:** `npm run build`
6. **Output Directory:** `dist`

### 3️⃣ Add Environment Variables

In Vercel project settings, add:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4️⃣ Configure Supabase

In Supabase → Authentication → URL Configuration:

**Site URL:**
```
https://your-app.vercel.app
```

**Redirect URLs:**
```
https://your-app.vercel.app/**
```

### 5️⃣ Deploy!

Click **"Deploy"** and wait ~2 minutes.

---

## Quick Commands

### Update Your Live Site

```bash
git add .
git commit -m "Update message"
git push
```

Vercel auto-deploys in ~1-2 minutes! ✨

---

## Your URLs

- **Local:** http://localhost:5173
- **Vercel:** https://your-app.vercel.app
- **Supabase:** https://your-project.supabase.co

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Build fails | Check Vercel build logs for errors |
| White screen | Check browser console, verify env vars |
| Auth not working | Add Vercel URL to Supabase redirect URLs |
| 404 errors | Check Vite config, ensure SPA fallback |

---

**That's it! Your app is live! 🚀**

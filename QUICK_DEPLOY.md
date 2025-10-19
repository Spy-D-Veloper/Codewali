# ⚡ Quick Start Guide

## 🚀 Get Your Game Live in 20 Minutes!

### Step 1: Supabase Setup (5 min)

1. Go to [supabase.com](https://supabase.com) → Sign up
2. Create new project (wait 2-3 min for provisioning)
3. Go to SQL Editor → New Query
4. Copy SQL from `VERCEL_DEPLOY.md` (Part 1.2) → Run
5. Go to Settings → API → Copy:
   - Project URL
   - anon public key

### Step 2: Local Testing (5 min)

```bash
# Create environment file
cp .env.example .env

# Edit .env with your Supabase credentials
# VITE_SUPABASE_URL=https://xxxxx.supabase.co
# VITE_SUPABASE_ANON_KEY=eyJhbGci...

# Start dev server
npm run dev

# Test at http://localhost:3000
# - Register a user
# - Login
# - Play a game
# - Check leaderboard
```

### Step 3: Deploy to Vercel (10 min)

```bash
# Push to GitHub
git add .
git commit -m "Ready for deployment"
git push origin main

# Then:
# 1. Go to vercel.com
# 2. Import GitHub repo
# 3. Add environment variables (same as .env)
# 4. Deploy!
```

### Step 4: Configure (2 min)

1. Get your Vercel URL: `https://your-app.vercel.app`
2. Go to Supabase → Authentication → URL Configuration
3. Set Site URL to your Vercel URL
4. Add to Redirect URLs: `https://your-app.vercel.app/**`

### Step 5: Test Live (3 min)

- Visit your Vercel URL
- Register new user
- Play games
- Check leaderboard
- **Share with everyone!** 🎉

---

## 📚 Detailed Guides Available

- **Complete Guide**: `VERCEL_DEPLOY.md`
- **Checklist**: `DEPLOYMENT_CHECKLIST.md`
- **Migration Details**: `SUPABASE_MIGRATION.md`
- **What Happened**: `MIGRATION_SUMMARY.md`

---

## 🆘 Common Issues

**"Missing environment variables"**
→ Add them in Vercel dashboard before deploying

**"Auth not working"**
→ Update Supabase redirect URLs to your Vercel domain

**"Database errors"**
→ Make sure you ran the SQL schema in Supabase

**"Build fails"**
→ Check Vercel logs, verify environment variables

---

## ✅ Pre-Deploy Checklist

- [ ] Supabase project created
- [ ] SQL schema executed
- [ ] `.env` file created with credentials
- [ ] Tested locally - registration works
- [ ] Tested locally - games save scores
- [ ] Pushed to GitHub
- [ ] Environment variables ready for Vercel

---

## 🎯 What You Get

✅ 5 interactive Diwali games
✅ Real-time leaderboard
✅ User authentication
✅ Student registration counter
✅ Mobile-responsive design
✅ Smooth animations
✅ 100% free hosting!

---

## 💰 Cost: $0

Both Supabase and Vercel offer generous free tiers perfect for your event!

---

## 🎉 Launch Time!

**Your URL will be**: `https://your-project-name.vercel.app`

**Share it**:

- Event announcements
- Social media
- WhatsApp groups
- Email lists

---

**Happy Diwali! 🪔 May the best coder win! 🏆**

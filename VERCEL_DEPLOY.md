# 🚀 Vercel + Supabase Deployment Guide

This guide will walk you through deploying your Codewali Quest game to Vercel with Supabase as the backend.

## 📋 Prerequisites

- GitHub account
- Vercel account (free) - [Sign up at vercel.com](https://vercel.com)
- Supabase account (free) - [Sign up at supabase.com](https://supabase.com)

---

## Part 1: Setting Up Supabase

### 1.1 Create a New Supabase Project

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Click **"New Project"**
3. Fill in the details:
   - **Name**: `codewali-quest` (or your preferred name)
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose the closest to your users
   - **Pricing Plan**: Free tier is perfect for this project
4. Click **"Create new project"**
5. Wait 2-3 minutes for the project to be provisioned

### 1.2 Create the Database Schema

Once your project is ready:

1. Click on the **"SQL Editor"** in the left sidebar
2. Click **"New Query"**
3. Copy and paste the following SQL:

```sql
-- Create users table
CREATE TABLE users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  user_id TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  department TEXT NOT NULL,
  year TEXT,
  phone TEXT,
  score INTEGER DEFAULT 0,
  level_1 BOOLEAN DEFAULT FALSE,
  level_2 BOOLEAN DEFAULT FALSE,
  level_3 BOOLEAN DEFAULT FALSE,
  level_4 BOOLEAN DEFAULT FALSE,
  level_5 BOOLEAN DEFAULT FALSE,
  level_score_1 INTEGER DEFAULT 0,
  level_score_2 INTEGER DEFAULT 0,
  level_score_3 INTEGER DEFAULT 0,
  level_score_4 INTEGER DEFAULT 0,
  level_score_5 INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_played TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Create policies
-- Allow users to read their own data
CREATE POLICY "Users can read own data" ON users
  FOR SELECT USING (auth.uid() = id);

-- Allow users to update their own data
CREATE POLICY "Users can update own data" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Allow authenticated users to insert their own data
CREATE POLICY "Users can insert own data" ON users
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Allow everyone to read leaderboard data (for public leaderboard)
CREATE POLICY "Anyone can read leaderboard" ON users
  FOR SELECT USING (true);

-- Create function to increment score (optional but recommended)
CREATE OR REPLACE FUNCTION increment_score(user_id UUID, score_increment INTEGER)
RETURNS VOID AS $$
BEGIN
  UPDATE users
  SET score = score + score_increment
  WHERE id = user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create index for faster leaderboard queries
CREATE INDEX idx_users_score ON users(score DESC);
```

4. Click **"Run"** to execute the SQL
5. You should see "Success. No rows returned"

### 1.3 Configure Authentication

1. Go to **Authentication** → **Providers** in the left sidebar
2. Make sure **Email** provider is enabled
3. Under **Email Auth** settings:
   - ✅ Enable email confirmations (recommended)
   - Set **Confirm Email** template if desired
4. Go to **Authentication** → **URL Configuration**
5. Add your site URL (you'll update this after Vercel deployment):
   - Site URL: `https://your-app.vercel.app` (temporary, update later)
   - Redirect URLs: `https://your-app.vercel.app/**`

### 1.4 Get Your Supabase Credentials

1. Go to **Project Settings** (gear icon) → **API**
2. Copy these values (you'll need them for Vercel):
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

⚠️ **IMPORTANT**: Never commit these to GitHub! Keep them secret!

---

## Part 2: Push to GitHub

### 2.1 Initialize Git Repository (if not already done)

```bash
git init
git add .
git commit -m "Initial commit with Supabase integration"
```

### 2.2 Create GitHub Repository

1. Go to [https://github.com/new](https://github.com/new)
2. Name your repository: `codewali-quest`
3. Keep it **Public** or **Private** (your choice)
4. **DO NOT** initialize with README (you already have one)
5. Click **"Create repository"**

### 2.3 Push Your Code

```bash
git remote add origin https://github.com/YOUR_USERNAME/codewali-quest.git
git branch -M main
git push -u origin main
```

---

## Part 3: Deploy to Vercel

### 3.1 Import Project to Vercel

1. Go to [https://vercel.com](https://vercel.com) and sign in
2. Click **"Add New..."** → **"Project"**
3. Click **"Import"** next to your GitHub repository
4. Vercel will auto-detect it as a **Vite** project ✅

### 3.2 Configure Environment Variables

Before clicking "Deploy", add your environment variables:

1. Scroll down to **"Environment Variables"**
2. Add the following:

| Name                     | Value                                                     |
| ------------------------ | --------------------------------------------------------- |
| `VITE_SUPABASE_URL`      | `https://xxxxx.supabase.co` (from Supabase)               |
| `VITE_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (from Supabase) |

3. Click **"Deploy"**

### 3.3 Wait for Deployment

- Vercel will build and deploy your app (takes 2-3 minutes)
- You'll see a success screen with your live URL: `https://your-app.vercel.app`

---

## Part 4: Final Configuration

### 4.1 Update Supabase URL Configuration

1. Go back to Supabase dashboard
2. Navigate to **Authentication** → **URL Configuration**
3. Update with your Vercel URL:
   - **Site URL**: `https://your-app.vercel.app`
   - **Redirect URLs**: Add `https://your-app.vercel.app/**`
4. Save changes

### 4.2 Test Your Deployment

1. Visit your Vercel URL: `https://your-app.vercel.app`
2. Test registration:
   - Click "Start Your Quest"
   - Fill in the registration form
   - Check your email for confirmation (if enabled)
3. Test login and gameplay
4. Check leaderboard updates

---

## 🎉 You're Live!

Your game is now deployed and accessible to everyone!

### Next Steps:

- ✅ Share your Vercel URL with participants
- ✅ Monitor usage in Supabase dashboard
- ✅ Check Vercel analytics for traffic
- ✅ Set up a custom domain (optional)

---

## 🛠️ Common Issues & Solutions

### Issue: "Missing environment variables"

**Solution**: Make sure you added both `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel's environment variables section.

### Issue: "Authentication not working"

**Solution**:

1. Check that your Supabase Site URL matches your Vercel URL
2. Make sure redirect URLs include your domain with `/**`
3. Verify email provider is enabled in Supabase

### Issue: "Database errors"

**Solution**: Double-check that you ran the SQL schema creation script in Supabase SQL Editor.

### Issue: "Leaderboard not updating"

**Solution**:

1. Check Row Level Security policies are set correctly
2. Ensure "Anyone can read leaderboard" policy exists
3. Verify real-time is enabled in Supabase (it's on by default)

### Issue: "Build fails on Vercel"

**Solution**:

1. Check that `package.json` has all dependencies
2. Make sure `@supabase/supabase-js` is installed
3. Verify no import errors in console

---

## 📊 Monitoring & Analytics

### Supabase Dashboard

- **Database** → **Table Editor**: View registered users
- **Authentication** → **Users**: See login activity
- **Database** → **Realtime**: Monitor live connections

### Vercel Dashboard

- **Analytics**: Track page views and performance
- **Logs**: Debug runtime issues
- **Deployments**: Roll back if needed

---

## 🔄 Making Updates

When you make changes to your code:

```bash
git add .
git commit -m "Description of changes"
git push
```

Vercel will **automatically redeploy** in 2-3 minutes! 🚀

---

## 💰 Cost Breakdown

**100% FREE for this project!**

| Service      | Free Tier Limits                             |
| ------------ | -------------------------------------------- |
| **Vercel**   | Unlimited deployments, 100GB bandwidth/month |
| **Supabase** | 500MB database, 50,000 monthly active users  |

Perfect for a university event! 🎓

---

## 🆘 Need Help?

- **Supabase Docs**: [https://supabase.com/docs](https://supabase.com/docs)
- **Vercel Docs**: [https://vercel.com/docs](https://vercel.com/docs)
- **Project Issues**: Check `TROUBLESHOOTING.md`

---

## 🎮 Share Your Game!

Your live URL format:

```
https://your-project-name.vercel.app
```

Share this with:

- ✅ Event participants
- ✅ Social media
- ✅ University notice boards
- ✅ WhatsApp groups

**Happy Diwali! 🪔 May the best coder win! 🏆**

# 🚀 Pre-Deployment Checklist

Use this checklist before deploying to Vercel to ensure everything works!

## ✅ Migration Verification

### Code Changes

- [x] Firebase package uninstalled
- [x] Supabase package installed
- [x] `src/firebase/config.js` removed
- [x] `src/supabase/config.js` created
- [x] AuthContext updated for Supabase
- [x] GameContext updated for Supabase
- [x] Leaderboard updated for Supabase
- [x] Home page has student counter
- [x] `.env.example` updated with Supabase variables
- [x] `.gitignore` includes `.env` files
- [x] Firebase config files deleted

### Development Server

- [x] `npm run dev` starts without errors
- [ ] No console errors in browser
- [ ] All pages load correctly (test after Supabase setup)

## 🗄️ Supabase Setup

### Account & Project

- [ ] Created Supabase account at [supabase.com](https://supabase.com)
- [ ] Created new project
- [ ] Project is fully provisioned (takes 2-3 minutes)

### Database Schema

- [ ] Opened SQL Editor in Supabase dashboard
- [ ] Ran the full schema SQL from `VERCEL_DEPLOY.md`
- [ ] Verified `users` table exists in Table Editor
- [ ] Row Level Security (RLS) is enabled
- [ ] All policies are created

### Authentication Setup

- [ ] Email provider is enabled
- [ ] Email confirmation settings configured (optional)
- [ ] Got Project URL from Settings → API
- [ ] Got Anon Key from Settings → API

### Local Testing

- [ ] Created `.env` file (copied from `.env.example`)
- [ ] Added `VITE_SUPABASE_URL` to `.env`
- [ ] Added `VITE_SUPABASE_ANON_KEY` to `.env`
- [ ] Restarted dev server (`npm run dev`)

## 🧪 Local Testing (Before Deploy)

### Registration Flow

- [ ] Can access registration page
- [ ] Form validation works
- [ ] Can submit registration
- [ ] User created in Supabase → Authentication → Users
- [ ] User data saved in Supabase → Database → users table
- [ ] Email confirmation sent (if enabled)

### Login Flow

- [ ] Can login with registered credentials
- [ ] Redirected to dashboard after login
- [ ] User data loads correctly
- [ ] No console errors

### Game Functionality

- [ ] Can access Level 1
- [ ] Can complete Level 1
- [ ] Score saves to database
- [ ] Level completion updates in database
- [ ] Next level unlocks

### Leaderboard

- [ ] Leaderboard page loads
- [ ] Shows registered users
- [ ] Scores display correctly
- [ ] Top 3 podium shows
- [ ] Real-time updates work (test with friend)

### Homepage

- [ ] Student count displays
- [ ] Count is accurate (matches Supabase user count)
- [ ] Counter updates when new user registers

## 📤 GitHub Push

### Before Pushing

- [ ] All changes committed
- [ ] `.env` file is NOT committed (check with `git status`)
- [ ] No sensitive data in commits
- [ ] `node_modules` not committed

### Push Commands

```bash
git add .
git status  # Verify .env is not included!
git commit -m "Migrated to Supabase, ready for Vercel"
git push origin main
```

## 🔵 Vercel Deployment

### Import Project

- [ ] Signed in to [vercel.com](https://vercel.com)
- [ ] Clicked "Add New..." → "Project"
- [ ] Imported GitHub repository
- [ ] Framework detected as "Vite" ✅

### Environment Variables

Add these in Vercel before deploying:

- [ ] `VITE_SUPABASE_URL` = `https://xxxxx.supabase.co`
- [ ] `VITE_SUPABASE_ANON_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

### Deploy

- [ ] Clicked "Deploy"
- [ ] Build succeeded (no errors)
- [ ] Got deployment URL: `https://your-app.vercel.app`

## 🔧 Post-Deployment Configuration

### Supabase URL Settings

- [ ] Opened Supabase dashboard
- [ ] Went to Authentication → URL Configuration
- [ ] Updated Site URL to Vercel URL
- [ ] Added Vercel URL to Redirect URLs with `/**`
- [ ] Saved changes

## ✅ Production Testing

### Test on Live Site

- [ ] Visited Vercel URL
- [ ] Homepage loads without errors
- [ ] Student counter displays
- [ ] Can register new user
- [ ] Email confirmation works (if enabled)
- [ ] Can login
- [ ] Dashboard loads
- [ ] Can play games
- [ ] Scores save correctly
- [ ] Leaderboard updates
- [ ] Mobile responsive works

### Cross-Browser Testing

- [ ] Chrome
- [ ] Firefox
- [ ] Safari (if available)
- [ ] Mobile browser

### Performance

- [ ] Page loads in < 3 seconds
- [ ] No console errors
- [ ] Animations smooth
- [ ] Real-time updates work

## 🎉 Launch Preparation

### Final Checks

- [ ] Custom domain configured (optional)
- [ ] Analytics enabled (Vercel)
- [ ] Monitoring set up
- [ ] Announcement ready
- [ ] Event date confirmed

### Share Your Game!

- [ ] Copy Vercel URL
- [ ] Create announcement post
- [ ] Share on social media
- [ ] Send to participants
- [ ] Add to event website

## 📊 Monitoring

### During Event

- [ ] Check Supabase → Database for new users
- [ ] Check Vercel → Analytics for traffic
- [ ] Monitor Supabase → Authentication for logins
- [ ] Watch for errors in Vercel logs

### After Event

- [ ] Download leaderboard data
- [ ] Announce winners
- [ ] Backup database
- [ ] Collect feedback

---

## 🆘 Troubleshooting

### Build Fails on Vercel

- Check environment variables are set correctly
- Verify no syntax errors with `npm run build` locally
- Check Vercel build logs for specific errors

### "Missing environment variables" Error

- Make sure both variables are added in Vercel
- Variable names must start with `VITE_`
- No spaces in values

### Users Can't Register

- Check Supabase email provider is enabled
- Verify redirect URLs are correct
- Check browser console for errors

### Leaderboard Not Updating

- Verify RLS policies are set correctly
- Check real-time is enabled in Supabase
- Test with multiple users

### Student Counter Shows 0

- Verify users table has data
- Check Supabase permissions
- Test query in SQL Editor: `SELECT COUNT(*) FROM users;`

---

## 📝 Notes

**Database Backup**: Export from Supabase → Database → Backups

**Rollback**: Use Vercel's instant rollback feature if issues arise

**Support**: See `VERCEL_DEPLOY.md` for detailed guides

---

**Ready to launch? Let's go! 🚀🪔**

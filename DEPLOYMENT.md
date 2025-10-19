# 🚀 Deployment Guide - Codewali Quest

## Quick Deployment Options

### Option 1: Deploy to Vercel (Recommended - Easiest)

1. **Push your code to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial commit - Codewali Quest"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy via Vercel Dashboard**

   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Add environment variables from `.env` file
   - Click "Deploy"
   - Done! Your site is live in 2 minutes! 🎉

3. **Add Environment Variables in Vercel**
   - Go to Project Settings → Environment Variables
   - Add all `VITE_FIREBASE_*` variables
   - Redeploy if needed

### Option 2: Deploy to Firebase Hosting

1. **Install Firebase CLI**

   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**

   ```bash
   firebase login
   ```

3. **Initialize Firebase in your project**

   ```bash
   firebase init
   ```

   - Select: Hosting, Firestore
   - Use existing project
   - Public directory: `dist`
   - Single-page app: Yes
   - GitHub actions: No (unless you want CI/CD)

4. **Build your project**

   ```bash
   npm run build
   ```

5. **Deploy**

   ```bash
   firebase deploy
   ```

6. **Your site is live!**
   ```
   https://your-project-id.web.app
   ```

## 📱 Post-Deployment Checklist

### 1. Generate QR Code

- Use [QR Code Generator](https://www.qr-code-generator.com/)
- Enter your live URL
- Customize colors: Gold (#FFB300) and Purple (#4A148C)
- Download high-resolution image
- Print for your stall!

### 2. Test Everything

- [ ] Registration works
- [ ] Email verification sends
- [ ] All 5 levels playable
- [ ] Scores save correctly
- [ ] Leaderboard updates in real-time
- [ ] Mobile responsive

### 3. Firebase Setup

- [ ] Firestore rules deployed
- [ ] Authentication enabled
- [ ] Indexes created (automatically or manually)

### 4. Monitor Your App

- Firebase Console → Analytics
- Check user registrations
- Monitor game completions
- Track leaderboard activity

## 🔧 Environment Variables Required

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

## 📊 Firestore Security Rules

Already included in `firestore.rules`:

- Users can read all player data (for leaderboard)
- Users can only update their own data
- Score updates validated
- No deletion allowed

## 🎯 Custom Domain (Optional)

### Vercel

1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### Firebase

1. Go to Firebase Console → Hosting
2. Click "Add custom domain"
3. Follow verification steps

## 🐛 Common Deployment Issues

### Issue: "Firebase config not found"

**Solution:** Ensure all environment variables are set in your hosting platform

### Issue: "Cannot read firestore data"

**Solution:** Deploy firestore.rules using `firebase deploy --only firestore:rules`

### Issue: "Routes not working (404)"

**Solution:** Ensure single-page app rewrites are configured

### Issue: "Build fails"

**Solution:**

```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📈 Scaling Tips

### For High Traffic Events

1. **Firebase Firestore**:

   - Free tier: 50K reads/day
   - Upgrade to Blaze plan if needed

2. **Vercel/Firebase Hosting**:

   - Both handle high traffic well
   - Vercel free tier: Unlimited bandwidth

3. **Optimize Performance**:
   - Leaderboard: Limit to top 50 players
   - Cache scores locally
   - Lazy load game levels

## 🎉 Launch Day Checklist

- [ ] QR codes printed and displayed
- [ ] Demo video/screenshots ready
- [ ] Team members familiar with the platform
- [ ] Backup device for troubleshooting
- [ ] Monitor Firebase Console during event
- [ ] Have fun! 🪔

## 📞 Emergency Contacts

- Firebase Status: [status.firebase.google.com](https://status.firebase.google.com)
- Vercel Status: [vercel-status.com](https://www.vercel-status.com)

## 🎊 Post-Event

1. **Export Leaderboard Data**

   - Firebase Console → Firestore → Export Collection

2. **Share Results**

   - Take screenshots of final leaderboard
   - Announce winners!

3. **Gather Feedback**
   - What worked well?
   - What can be improved?

---

**Good Luck with Deepotsav 2025! 🪔✨**

May your deployment be smooth and your event be successful!

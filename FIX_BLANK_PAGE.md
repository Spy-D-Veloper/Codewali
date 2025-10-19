# ⚠️ BLANK PAGE FIX - READ THIS FIRST!

## 🔴 Problem: Blank White Page

If you're seeing a blank page, **don't worry!** This is because Firebase isn't configured yet.

## ✅ Quick Fix (Takes 5 Minutes)

### Option 1: Run the Fix Script (Easiest)

```bash
fix-errors.bat
```

This script will:

- Check your setup
- Create .env file
- Guide you through configuration
- Start the server

### Option 2: Manual Fix

1. **Get Firebase Credentials** (2 minutes)

   - Go to https://console.firebase.google.com
   - Create/select project
   - Click ⚙️ Settings → Project Settings
   - Scroll to "Your apps" → Click Web icon (`</>`)
   - Copy the config values

2. **Update .env File** (1 minute)

   - Open `.env` file in project root
   - Replace ALL demo values with your real Firebase values
   - Save the file

3. **Enable Firebase Services** (2 minutes)

   - In Firebase Console → **Authentication**
     - Click "Get Started"
     - Enable "Email/Password"
   - In Firebase Console → **Firestore Database**
     - Click "Create Database"
     - Select "Test mode"
     - Choose region closest to you

4. **Restart Server**

   ```bash
   npm run dev
   ```

5. **Clear Browser Cache**
   - Press Ctrl + Shift + Delete
   - Clear cache
   - Refresh page

## 📚 Detailed Guides

- **Setup:** [QUICK_START.md](./QUICK_START.md)
- **Errors:** [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
- **Full Docs:** [README.md](./README.md)

## 🆘 Still Not Working?

### Check These:

1. **.env file exists** in project root

   ```
   Games-for-Diwali/
   ├── .env  ← Must be here!
   ├── package.json
   └── src/
   ```

2. **All Firebase values are real** (not demo values)

   ```env
   VITE_FIREBASE_API_KEY=AIzaSy...  ← Real key, starts with AIzaSy
   VITE_FIREBASE_PROJECT_ID=your-actual-project  ← Your project name
   ```

3. **Dependencies installed**

   ```bash
   npm install
   ```

4. **Server is running**

   ```bash
   npm run dev
   ```

5. **Opening correct URL**
   ```
   http://localhost:3000  ← Check this!
   ```

## 🎯 What You Should See

When everything works:

1. ✅ Homepage with Diwali animations
2. ✅ "Start Your Quest" button
3. ✅ No errors in browser console (Press F12)

## 💡 Common Mistakes

❌ Forgot to save .env file
❌ Left demo values in .env
❌ Didn't enable Firebase Authentication
❌ Didn't create Firestore Database
❌ Server not running
❌ Wrong URL (should be localhost:3000)

## 📞 Need Help?

1. Read **TROUBLESHOOTING.md** - covers all common issues
2. Check browser console (F12) for error messages
3. Check terminal for error messages

---

**Remember: The #1 cause of blank page is missing Firebase config!**

**Follow steps above and you'll be running in 5 minutes!** 🚀🪔

# 🔧 TROUBLESHOOTING GUIDE

## ⚠️ Blank Page Issue - SOLVED

If you see a blank white page, this is likely due to **missing Firebase configuration**. Here's how to fix it:

### Quick Fix (5 Minutes)

#### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add Project" or use existing project
3. Name it (e.g., "codewali-quest")
4. Click "Continue" → "Create Project"

#### Step 2: Get Firebase Credentials

1. In Firebase Console, click the **⚙️ Settings** icon
2. Go to **"Project settings"**
3. Scroll to **"Your apps"** section
4. Click the **`</>`** (web) icon
5. Register app with nickname "Codewali Quest"
6. Copy the `firebaseConfig` object

It will look like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123:web:abc",
  measurementId: "G-ABC",
};
```

#### Step 3: Update .env File

1. Open the `.env` file in your project root
2. Replace the demo values with your actual Firebase config:

```env
VITE_FIREBASE_API_KEY=AIzaSy...  # Your actual API key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123:web:abc
VITE_FIREBASE_MEASUREMENT_ID=G-ABC
```

#### Step 4: Enable Firebase Services

**Enable Authentication:**

1. In Firebase Console → **Authentication**
2. Click **"Get Started"**
3. Click **"Email/Password"**
4. Toggle **"Enable"** ON
5. Click **"Save"**

**Create Firestore Database:**

1. In Firebase Console → **Firestore Database**
2. Click **"Create Database"**
3. Select **"Start in test mode"** (we'll secure it later)
4. Choose location closest to India (asia-south1)
5. Click **"Enable"**

#### Step 5: Restart Dev Server

```bash
# Stop the server (Ctrl+C in terminal)
# Start it again
npm run dev
```

#### Step 6: Clear Browser Cache

1. Press **Ctrl + Shift + Delete**
2. Select **"Cached images and files"**
3. Click **"Clear data"**
4. Refresh page (**Ctrl + F5**)

---

## 🐛 Common Errors & Fixes

### Error: "Blank white page"

**Cause:** Firebase not configured or demo credentials used

**Fix:**

1. Check `.env` file exists
2. Verify all Firebase credentials are real (not demo values)
3. Restart dev server
4. Clear browser cache

### Error: "Failed to initialize Firebase"

**Cause:** Invalid Firebase credentials

**Fix:**

1. Double-check all values in `.env`
2. Ensure no extra spaces or quotes
3. Verify project exists in Firebase Console
4. Check API key is enabled in Google Cloud Console

### Error: "Missing or insufficient permissions"

**Cause:** Firestore rules not set or too restrictive

**Fix:**

1. Go to Firebase Console → Firestore → Rules
2. Use these rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && request.auth.uid == userId;
      allow update: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

3. Click "Publish"

### Error: "Network request failed"

**Cause:** Internet connection or CORS issue

**Fix:**

1. Check internet connection
2. Disable browser extensions
3. Try incognito mode
4. Check firewall settings

### Error: "Email already in use"

**Cause:** User trying to register with existing email

**Fix:**

- Click "Already registered? Login" and use login instead
- Or use a different email address

### Error: Dependencies not installed

**Cause:** `node_modules` folder missing

**Fix:**

```bash
npm install
```

### Error: Port 3000 already in use

**Cause:** Another process using port 3000

**Fix:**

```bash
# Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Or use different port
npm run dev -- --port 3001
```

---

## 🔍 Debugging Steps

### 1. Check Browser Console

1. Open browser DevTools (**F12**)
2. Go to **Console** tab
3. Look for red errors
4. Common errors:
   - Firebase config errors → Check .env
   - Import errors → Run `npm install`
   - Network errors → Check internet

### 2. Check Terminal Output

Look for these messages:

```bash
✅ GOOD: "VITE v5.4.20 ready in XXXms"
✅ GOOD: "Local: http://localhost:3000/"

❌ BAD: "Failed to resolve import"
   Fix: npm install

❌ BAD: "EADDRINUSE: address already in use"
   Fix: Kill process or use different port
```

### 3. Verify File Structure

Ensure these files exist:

```
✓ .env (with your Firebase config)
✓ node_modules/ (folder exists)
✓ src/App.jsx
✓ src/main.jsx
✓ src/firebase/config.js
✓ package.json
```

### 4. Test Firebase Connection

Add this temporarily to `src/firebase/config.js`:

```javascript
console.log("Firebase Config:", {
  apiKey: firebaseConfig.apiKey?.substring(0, 10) + "...",
  projectId: firebaseConfig.projectId,
});
```

Check console - you should see your actual project ID.

---

## 🚀 Fresh Start (Nuclear Option)

If nothing works, try a complete reset:

```bash
# 1. Delete node_modules and lock file
rmdir /s /q node_modules
del package-lock.json

# 2. Clear npm cache
npm cache clean --force

# 3. Reinstall everything
npm install

# 4. Restart dev server
npm run dev
```

---

## ✅ Verification Checklist

Before assuming it's broken, verify:

- [ ] `.env` file exists in project root
- [ ] All Firebase credentials are copied correctly
- [ ] No extra spaces or quotes in `.env`
- [ ] Firebase Authentication is enabled
- [ ] Firestore Database is created
- [ ] `node_modules` folder exists
- [ ] Dev server is running (`npm run dev`)
- [ ] Visiting http://localhost:3000
- [ ] Browser cache cleared
- [ ] Using latest Chrome/Firefox/Edge

---

## 📞 Still Stuck?

### Check These Resources:

1. **Firebase Setup:** [QUICK_START.md](./QUICK_START.md)
2. **Full Guide:** [README.md](./README.md)
3. **Deployment:** [DEPLOYMENT.md](./DEPLOYMENT.md)

### Debug Information to Collect:

If asking for help, provide:

1. Browser console errors (screenshot)
2. Terminal output (copy/paste)
3. Node.js version (`node --version`)
4. npm version (`npm --version`)
5. Operating System
6. What you've already tried

---

## 💡 Pro Tips

1. **Always restart dev server** after changing `.env`
2. **Clear browser cache** when in doubt
3. **Use incognito mode** to test without cache
4. **Check Firebase Console** for actual errors
5. **Read error messages carefully** - they usually tell you what's wrong

---

## 🎯 Expected Behavior

When everything works:

1. ✅ Page loads in < 2 seconds
2. ✅ You see the Diwali landing page with animations
3. ✅ "Start Your Quest" button works
4. ✅ Registration form appears
5. ✅ No errors in browser console

---

**Remember:** 99% of blank page issues are due to Firebase configuration! Follow Step 1-5 above carefully. 🔥

Good luck! 🪔

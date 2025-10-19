# 🎯 Quick Start Guide - Codewali Quest

Welcome! Follow these steps to get your Diwali game platform running in minutes!

## 📋 Prerequisites Checklist

Before you start, make sure you have:

- [ ] Node.js 16+ installed ([Download](https://nodejs.org/))
- [ ] A Firebase account ([Sign up](https://console.firebase.google.com))
- [ ] A code editor (VS Code recommended)
- [ ] Git installed (optional, for deployment)

## 🚀 Quick Setup (5 Minutes!)

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add Project"
3. Name it "codewali-quest" (or your choice)
4. Disable Google Analytics (optional)
5. Click "Create Project"

### Step 3: Enable Firebase Services

**Authentication:**

1. Go to "Authentication" → "Get Started"
2. Click "Email/Password"
3. Enable it and save

**Firestore Database:**

1. Go to "Firestore Database" → "Create Database"
2. Start in "Test Mode" (we'll secure it later)
3. Choose your region (closest to India)
4. Click "Enable"

### Step 4: Get Firebase Credentials

1. Go to Project Settings (⚙️ icon)
2. Scroll to "Your apps" → "Web app"
3. Click the `</>` icon to add a web app
4. Name it "Codewali Quest Web"
5. Copy the `firebaseConfig` object

### Step 5: Configure Environment Variables

1. Copy `.env.example` to `.env`:

   ```bash
   copy .env.example .env
   ```

2. Edit `.env` and paste your Firebase config:
   ```env
   VITE_FIREBASE_API_KEY=AIzaSy...
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
   VITE_FIREBASE_APP_ID=1:123456789:web:abc...
   VITE_FIREBASE_MEASUREMENT_ID=G-ABC...
   ```

### Step 6: Secure Firestore

1. Go to Firestore → Rules
2. Replace with:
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

### Step 7: Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## ✅ Test Your Setup

1. **Registration:**

   - Click "Start Your Quest"
   - Fill in the form
   - Use a real email for verification
   - Check your email for verification link

2. **Play Games:**

   - Login after verifying email
   - Try Level 1: Light the Diyas
   - Check if score updates

3. **Leaderboard:**
   - Click "Leaderboard"
   - Your name should appear!

## 🎮 Game Controls

| Level   | Controls                          |
| ------- | --------------------------------- |
| Level 1 | Click/Tap on diyas                |
| Level 2 | Press SPACE or Tap to jump        |
| Level 3 | Click/Tap on demon                |
| Level 4 | Click/Tap on cards                |
| Level 5 | Click/Tap quiz options & crackers |

## 🎨 Customization Tips

### Change Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: '#FFB300',    // Your gold color
  secondary: '#FF6F00',  // Your orange
  // ... customize more
}
```

### Change University Name

Search and replace "RGUKT Nuzvid" in:

- `src/pages/Home.jsx`
- `src/pages/Register.jsx`
- `README.md`

### Add More Departments

Edit `src/pages/Register.jsx`:

```javascript
const departments = [
  "CSE",
  "ECE",
  "EEE",
  "MECH",
  "CIVIL",
  "CHEM",
  "MME",
  "YOUR_DEPT",
];
```

## 🐛 Troubleshooting

### "Firebase config not found"

- Check if `.env` file exists
- Verify all `VITE_FIREBASE_*` variables are set
- Restart dev server after changing `.env`

### "Permission denied" on Firestore

- Check Firestore Rules are published
- Ensure user is logged in
- Try logging out and back in

### Games not loading

- Clear browser cache (Ctrl + Shift + Delete)
- Check browser console for errors (F12)
- Ensure all dependencies installed

### Email verification not working

- Check Firebase Authentication is enabled
- Verify email templates in Firebase Console
- Use a real email address

## 📱 Mobile Testing

1. Find your local IP:

   ```bash
   ipconfig
   ```

   Look for "IPv4 Address"

2. Start dev server:

   ```bash
   npm run dev -- --host
   ```

3. Access from phone:
   ```
   http://YOUR_IP:3000
   ```

## 🎯 Next Steps

Once everything works locally:

1. **Deploy to production** (See DEPLOYMENT.md)
2. **Generate QR code** with your live URL
3. **Test on multiple devices**
4. **Prepare for your event!**

## 💡 Pro Tips

- **Dummy Data:** Create 5-10 test accounts with varying scores
- **Backup Plan:** Have a demo video ready
- **Mobile First:** 90% of users will play on phones
- **Test Network:** Ensure venue has good WiFi/mobile data
- **Monitor Live:** Keep Firebase Console open during event

## 🆘 Need Help?

- Check the full [README.md](README.md)
- Read [DEPLOYMENT.md](DEPLOYMENT.md) for deployment issues
- Firebase Docs: [firebase.google.com/docs](https://firebase.google.com/docs)
- React Docs: [react.dev](https://react.dev)

## 🎊 You're All Set!

Your Codewali Quest platform is ready!

May your event be successful and your games bug-free! 🪔✨

**Happy Diwali! Happy Coding!** 🎉

---

_Created with 💛 for Deepotsav 2025_

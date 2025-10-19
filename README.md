# 🪔 Codewali Quest - Festival of Light & Logic

A gamified Diwali-themed web platform celebrating the festival of lights through interactive games and puzzles. Built for Deepotsav 2025, RGUKT Nuzvid - Department of CSE.

![Diwali](https://img.shields.io/badge/Festival-Diwali_2025-orange?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)
![Supabase](https://img.shields.io/badge/Supabase-Latest-green?style=for-the-badge&logo=supabase)
![Vite](https://img.shields.io/badge/Vite-5.0-purple?style=for-the-badge&logo=vite)
![Vercel](https://img.shields.io/badge/Vercel-Deploy-black?style=for-the-badge&logo=vercel)

## 🎯 Project Overview

**Codewali Quest** is an interactive web-based game portal where participants can:

- Play through 5 Diwali-themed levels representing mythological stories
- Compete on a real-time leaderboard
- Learn about Diwali's cultural significance
- Experience gamified learning with beautiful animations
- See live student registration count

## ✨ Features

### 🔐 User Authentication

- Supabase Authentication with email verification
- Secure user registration with university details
- Persistent login sessions

### 🎮 5 Exciting Game Levels

1. **🪔 Memory Grid** - Pattern memorization game (3 rounds)
2. **💡 Lights Out** - Toggle puzzle to light all diyas
3. **🍬 Sweet Sort** - Arrange sweets by constraint rules
4. **💰 Memory Match** - Card matching with sacred symbols
5. **✨ Quiz & Crackers** - Diwali knowledge + firecracker burst game

### 🏆 Real-Time Leaderboard

- Live score updates using Supabase real-time
- Department-wise rankings
- Top 3 podium display with animations

### 📊 Live Statistics

- Real-time student registration counter on homepage
- Auto-updates as new users join

### 🎨 Festive Design

- Diwali color palette (Gold, Orange, Deep Purple)
- Smooth animations with Framer Motion
- Mobile-first responsive design
- Particle effects and confetti celebrations

## 🛠️ Tech Stack

| Category             | Technology                   |
| -------------------- | ---------------------------- |
| **Frontend**         | React 18.2 + Vite            |
| **Styling**          | Tailwind CSS                 |
| **Animations**       | Framer Motion                |
| **Backend**          | Supabase (Auth + PostgreSQL) |
| **Hosting**          | Vercel                       |
| **State Management** | React Context API            |
| **Icons**            | Lucide React                 |
| **Notifications**    | React Hot Toast              |

## 📦 Installation

### Prerequisites

- Node.js 16+ and npm/yarn
- Supabase account (free)
- Git

### Quick Setup (3 minutes!)

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd Games-for-Diwali
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up Supabase**

   - Create a free account at [Supabase](https://supabase.com)
   - Create a new project
   - Go to SQL Editor and run the schema (see `VERCEL_DEPLOY.md`)
   - Get your project URL and anon key from Settings → API

4. **Set up environment variables**

   Create a `.env` file in the root directory:

   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

   Or copy from template:

   ```bash
   cp .env.example .env
   # Then edit .env with your credentials
   ```

5. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173)

## 🚀 Deployment to Vercel

**Full deployment guide**: See `VERCEL_DEPLOY.md` for complete step-by-step instructions!

### Quick Deploy

1. **Push to GitHub**

   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push
   ```

2. **Deploy on Vercel**

   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`
   - Click Deploy!

3. **Configure Supabase**

   - Update redirect URLs in Supabase dashboard
   - Add your Vercel domain

**Done! Your game is live! 🎉**
vercel

````

Or connect your GitHub repo to Vercel for automatic deployments.

### Deploy to Firebase Hosting

1. **Install Firebase CLI**

```bash
npm install -g firebase-tools
````

2. **Login to Firebase**

   ```bash
   firebase login
   ```

3. **Initialize Firebase**

   ```bash
   firebase init
   ```

   - Select "Hosting"
   - Choose your Firebase project
   - Set public directory to `dist`
   - Configure as single-page app: Yes
   - Don't overwrite existing files

4. **Build and Deploy**
   ```bash
   npm run build
   firebase deploy
   ```

## 📱 QR Code Setup

After deployment, generate a QR code for your live URL:

1. Visit [QR Code Generator](https://www.qr-code-generator.com/)
2. Enter your deployment URL
3. Customize with Diwali theme colors
4. Print and display at your stall!

## 🎮 Game Scoring System

| Level     | Max Score | Description                              |
| --------- | --------- | ---------------------------------------- |
| Level 1   | 100       | Light real diyas, avoid fakes            |
| Level 2   | 150       | Complete journey + collect diyas         |
| Level 3   | 200       | Defeat demon 10 times                    |
| Level 4   | 150       | Match all 8 pairs + time bonus           |
| Level 5   | 250       | Quiz (100) + Crackers (50) + Bonus (100) |
| **Total** | **850**   | Maximum possible score                   |

## 📁 Project Structure

```
Games-for-Diwali/
├── public/
│   └── diya.svg              # Favicon
├── src/
│   ├── components/           # Reusable components
│   │   ├── DiwaliParticles.jsx
│   │   ├── LevelCard.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── Navbar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── contexts/             # React Context providers
│   │   ├── AuthContext.jsx
│   │   └── GameContext.jsx
│   ├── firebase/             # Firebase configuration
│   │   └── config.js
│   ├── pages/                # Main pages
│   │   ├── games/            # Game levels
│   │   │   ├── Level1.jsx
│   │   │   ├── Level2.jsx
│   │   │   ├── Level3.jsx
│   │   │   ├── Level4.jsx
│   │   │   └── Level5.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Home.jsx
│   │   ├── Leaderboard.jsx
│   │   └── Register.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example              # Environment variables template
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🎨 Customization

### Colors (tailwind.config.js)

```javascript
colors: {
  primary: '#FFB300',      // Golden Yellow
  secondary: '#FF6F00',    // Deep Orange
  background: '#1A001A',   // Royal Purple
  accent: '#E91E63',       // Festive Pink
  gold: '#FFD700',         // Gold
  deepPurple: '#4A148C',   // Deep Purple
}
```

### Fonts

- Headings: Poppins (Bold)
- Body: Inter

## 📊 Firebase Data Structure

### User Document

```javascript
{
  userID: "N210665",
  name: "Student Name",
  email: "email@rguktn.ac.in",
  department: "CSE",
  year: "3rd",
  phone: "1234567890",
  score: 450,
  levels: {
    1: true,
    2: true,
    3: false,
    4: false,
    5: false
  },
  levelScores: {
    1: 85,
    2: 120,
    3: 0,
    4: 0,
    5: 0
  },
  createdAt: "2025-10-18T10:30:00.000Z",
  lastPlayed: "2025-10-18T11:45:00.000Z"
}
```

## 🐛 Troubleshooting

### Firebase Authentication Issues

- Ensure Email/Password authentication is enabled in Firebase Console
- Check that your `.env` file has correct Firebase credentials
- Verify email verification is not blocking login

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Firestore Permission Denied

- Update Firestore rules as shown in setup
- Ensure user is authenticated before accessing data

## 🤝 Contributing

This project was created for Deepotsav 2025. Feel free to:

- Report bugs
- Suggest improvements
- Add new game levels
- Enhance animations

## 📄 License

This project is created for educational purposes for RGUKT Nuzvid's Deepotsav 2025 event.

## 🎉 Credits

**Organized By:** Department of Computer Science and Engineering
**Event:** Deepotsav 2025, RGUKT Nuzvid
**Theme:** Festival of Lights & Logic

### Contributors

- Project Lead: [Your Name]
- Frontend Development: [Team Members]
- Game Logic: [Team Members]
- Backend & Firebase: [Team Members]
- UI/UX Design: [Team Members]

## 🌟 Taglines

> "Light Up Logic, Celebrate the Code!"
>
> "Where Festivity Meets Technology"
>
> "From Diyas to Data — Let the Light Guide You"

## 📞 Support

For issues or questions:

- Create an issue in the GitHub repository
- Contact: [your-email@rguktn.ac.in]

---

Made with 💛 for Deepotsav 2025 🪔

**Happy Diwali! May the light of knowledge illuminate your path!** ✨

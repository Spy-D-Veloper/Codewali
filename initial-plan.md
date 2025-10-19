# 🪔 **Project Document: “Codewali Quest — Festival of Light & Logic”**

---

## 🎯 1. Project Overview

**Project Title:**
**Codewali Quest — Festival of Light & Logic**

**Organized By:**
Department of Computer Science and Engineering (CSE)

**Event:**
Deepotsav 2025, RGUKT-Nuzvid

**Theme:**
A gamified Diwali-themed web portal that celebrates the _festival of lights_ through logic, puzzles, and mini-games — symbolizing the victory of light over darkness, knowledge over ignorance, and good over evil.

---

## 💡 2. Project Concept

The CSE stall presents an **interactive web-based game portal** accessible via **QR code**.
Participants can scan the QR using their mobile devices to register and play through multiple **Diwali-themed levels**, each representing a story or reason behind Diwali celebrations.

Players earn scores based on their performance in each level, progressing through the quest to light all lamps of Diwali. A **real-time leaderboard** displays top scorers, adding competitiveness and engagement.

The goal is to:

- Showcase CSE creativity and technology in a festive context.
- Engage visitors through interactive gameplay.
- Educate participants about Diwali’s significance in a fun way.

---

## 🧩 3. Core Features

### 🧾 **User Registration**

- Fields: Name, University ID, Email, Department, Year, Phone number
- Email or SMS OTP Verification _(optional if free API available)_
- Data stored securely in the backend (Firebase/Database)

### 🧠 **Dashboard (CTF-style Interface)**

- Level-based unlocking system (Level 1 open, others locked)
- Each level contains a different game or puzzle.
- Player can only proceed after completing the current level.
- Responsive and optimized for mobile view.

### 🎮 **Game Levels (Thematic Progression)**

| Level | Theme             | Mini-Game                | Concept                                                            |
| ----- | ----------------- | ------------------------ | ------------------------------------------------------------------ |
| 1     | Rama’s Return     | **Light the Diyas**      | Reaction game where player lights diyas along the path to Ayodhya. |
| 2     | Krishna’s Victory | **Defeat Narakasura**    | Action tap game: throw chakras to destroy demons.                  |
| 3     | Lakshmi’s Visit   | **Clean the House**      | Swipe-and-tap puzzle: clean the home & light lamps.                |
| 4     | Knowledge Flame   | **Connect the Circuits** | Rotate tiles to link all diyas to the power source.                |
| 5     | Bhai Dooj         | **Gift the Joy**         | Match gifts to correct pairs within a time limit.                  |

Each completed level rewards the player with points.

### 🧮 **Scoring and Leaderboard**

- Score system (based on performance & speed)
- Live leaderboard displaying:

  - Player Name
  - Department
  - Score
  - Timestamp

- Leaderboard updates in real-time (Firebase/Supabase Realtime Database)

### 📱 **Mobile-First Design**

- Touch-friendly interface (taps, swipes)
- Single-page, smooth animations
- Responsive layout for all screen sizes
- Minimal loading time

### ✨ **Festive Aesthetics**

- Diwali-themed color palette: Deep Purple, Gold, Orange, Crimson
- UI elements: Diyas, Rangoli, Fireworks, Lamps
- Subtle background music & sound effects
- Animated transitions between levels

---

## 🏗️ 4. System Architecture

### **Frontend**

- **Framework:** React.js (with Vite for fast load)
- **UI Styling:** Tailwind CSS / ShadCN UI
- **Animations:** Framer Motion / Lottie
- **Game Logic:** JavaScript Canvas / Phaser.js for interactive games

### **Backend**

- **Authentication:** Firebase Auth (Email + optional OTP)
- **Database:** Firebase Firestore / Supabase (for storing user data & scores)
- **Hosting:**

  - **Frontend:** Vercel / GitHub Pages
  - **Backend:** Firebase Functions or Supabase Edge Functions (if required)

### **Leaderboard Integration**

- Real-time updates using Firebase Firestore listeners
- Cached locally for faster refresh
- Prevent duplicate submissions with unique user IDs

### **Game Progress Tracking**

- Each user has a document in database:

  ```json
  {
    "userID": "N210665",
    "name": "Uday Cherri",
    "department": "CSE",
    "email": "n210665@rguktn.ac.in",
    "year": "3rd",
    "score": 320,
    "levels": {
      "1": true,
      "2": true,
      "3": false,
      "4": false,
      "5": false
    }
  }
  ```

- Each time a player completes a level, the corresponding flag is updated and next level unlocks.

---

## 🔐 5. User Flow

1. **Scan QR Code** → Redirects to website homepage.
2. **Registration Page** → Fill details → (OTP Verification if enabled).
3. **Dashboard Page** → Level 1 unlocked, others locked.
4. **Play Level 1** → Complete → auto-unlock Level 2.
5. **Play all levels** → Final score displayed.
6. **Leaderboard Page** → View rankings in real time.
7. **Share Option** → “I completed Codewali Quest!” (optional social share link).

---

## 🪄 6. Design & UI Guidelines

### **Color Palette**

| Element    | Color                   |
| ---------- | ----------------------- |
| Primary    | #FFB300 (Golden Yellow) |
| Secondary  | #FF6F00 (Deep Orange)   |
| Background | #1A001A (Royal Purple)  |
| Accent     | #E91E63 (Festive Pink)  |
| Text       | #FFFFFF                 |

### **Typography**

- Headings: _Poppins / Nunito Sans (Bold)_
- Body: _Inter / Open Sans_

### **Iconography**

- Diyas, lamps, chakras, lotus, coins, firecrackers
- Use SVGs or Lottie animations

### **Layout**

- **Top Nav:** Logo (Codewali Quest), Leaderboard, Logout
- **Main Section:** Level Cards in a grid (locked/unlocked)
- **Bottom:** “Light your path to victory” tagline

---

## 💰 7. Optional Enhancements (if time permits)

- 🎟 **Referral Bonus:** Extra points for inviting friends via unique QR link.
- 🧧 **Random Rewards:** Lucky spinner after completing all levels.
- 📸 **Photo Booth:** Upload your face → generates Diwali-themed frame (“Codewali Champion”).
- 🕹 **Offline Display:** Project a live leaderboard on a screen in your stall.

---

## 🧰 8. Tools & Platforms

| Category          | Tool / Platform                                                     |
| ----------------- | ------------------------------------------------------------------- |
| Frontend          | React, Vite, Tailwind                                               |
| Game Engine       | Phaser.js / Vanilla JS Canvas                                       |
| Backend           | Firebase (Auth + Firestore)                                         |
| Hosting           | Vercel / Firebase Hosting / GitHub Pages                            |
| Real-time Updates | Firebase Realtime Database                                          |
| OTP Service       | Firebase Email Link or Free SMS API (e.g., Fast2SMS - limited free) |
| QR Code           | qr-code-generator.com / goqr.me                                     |

---

## 🧮 9. Scoring Model

| Level     | Max Points | Criteria               |
| --------- | ---------- | ---------------------- |
| 1         | 100        | Diyas lit before time  |
| 2         | 150        | Demons defeated        |
| 3         | 100        | Cleanliness + speed    |
| 4         | 200        | Puzzle completion time |
| 5         | 150        | Correct matches        |
| **Total** | **700**    |                        |

Bonus for perfect completion: +50 points

Leaderboard based on total score.

---

## 🕓 10. Timeline (Development Plan)

| Phase | Duration | Task                                           |
| ----- | -------- | ---------------------------------------------- |
| 1     | Day 1–2  | Frontend UI design + Registration setup        |
| 2     | Day 3–4  | Develop 3–5 mini-games                         |
| 3     | Day 5    | Connect games with database (progress & score) |
| 4     | Day 6    | Build leaderboard + testing on mobile          |
| 5     | Day 7    | Final hosting + QR code deployment             |

---

## 🔒 11. Security & Data Privacy

- Store minimal user data only for leaderboard.
- Use Firebase security rules for controlled writes.
- Validate user input to prevent spam or duplicates.
- Use anonymous profile IDs to avoid privacy leaks.

---

## 🏁 12. Outcome and Impact

**Outcome:**

- An innovative, festive, and tech-integrated CSE stall experience.
- Increased crowd interaction and excitement.
- Recognition of CSE’s creativity, logic, and technical capability.

**Impact:**

- Promotes awareness of Diwali’s cultural roots through gamification.
- Showcases real-world tech skills (web dev, gamification, data handling).
- Strengthens department identity and community spirit.

---

## 🌟 13. Future Scope

- Re-theme for other festivals or university events.
- Add multiplayer or team-based gameplay.
- Introduce reward tokens redeemable for goodies.
- Convert into a reusable CTF-like festival platform.

---

## 🖋️ 14. Contributors

| Role                | Name           |
| ------------------- | -------------- |
| Project Lead        | [Your Name]    |
| Frontend Developers | [Team Members] |
| Game Logic Design   | [Team Members] |
| Backend & Firebase  | [Team Members] |
| UI/UX Design        | [Team Members] |
| Deployment          | [Team Members] |

---

## 🎇 15. Tagline Ideas

> - “Light Up Logic, Celebrate the Code!”
> - “Play. Learn. Celebrate. The CSE Way.”
> - “Where Festivity Meets Technology.”
> - “From Diyas to Data — Let the Light Guide You.”

---

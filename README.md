# Abdullah & Reem - Wedding Invitation (Mahal Pink Theme)

An exact digital wedding invitation inspired by the **ChungDoi Mahal Pink** template, crafted with **Next.js 14 (App Router)**, **Tailwind CSS**, and interactive features. Fully optimized for production and 1-click hosting on **Vercel**.

---

## ✨ Features & Sections

1. **Interactive Envelope Opening Cover**:
   - Authentic Mahal Pink envelope textured background (`envelope-bg.webp`)
   - Ornate wax seal medallion (`medallion-gate.webp`)
   - Couple typography in Viaoda Libre
   - "Open Invitation" button with celebratory particle confetti explosion
   - Smooth unwrap transition into the main invitation card

2. **Ambient Music Player**:
   - Floating music control with animated soundwave visualizer & spinning medallion
   - Official romantic soundtrack: Stephen Sanchez & Em Beihold - *Until I Found You*
   - Auto-plays upon envelope unwrap or user interaction with instant mute/unmute

3. **Hero & Architectural Illustration**:
   - Authentic gold arch frame (`arch-frame.webp`) with couple names & ceremony date
   - Top floral corner accents (`flower1.webp`)
   - Palace architectural manor illustration (`house.webp`), trees (`tree.webp`), birds (`bird.webp`), and botanical bouquets (`flower2.webp`, `flower3.webp`)

4. **Bride & Groom Honored Families**:
   - Framed portraits of Abdullah & Reem with ornate gold borders (`gold-frame.webp`)
   - Parents' names, family titles, and addresses in Riyadh
   - Ornate family divider (`family-divider.webp`) and gold divider lines (`gold-line.webp`)

5. **March 2027 Calendar & Realtime Countdown**:
   - Monthly calendar grid with the 9th highlighted with a pulsing golden ring
   - Live countdown timer (Days, Hours, Minutes, Seconds)
   - "Add to Google Calendar" & "Apple / iCal (.ics)" download buttons

6. **Ceremony Details & Interactive Timeline**:
   - Katb Al-Kitab ceremony at Al Faisaliah Ballroom, Riyadh
   - One-click Google Maps venue navigation
   - Visual wedding timeline with icons (Reception, Katb al-kitab, Zaffa, Kosha, Walima, Dabke, Sweets)

7. **Wedding Dress Code**:
   - Visual color swatches matching the wedding theme:
     - `#3a332c` (Deep Mocha)
     - `#b9a48a` (Sand Gold)
     - `#f6f1e8` (Silk Cream)

8. **Photo Gallery & Lightbox Viewer**:
   - Responsive masonry grid displaying 10 couple portraits
   - Full-screen lightbox modal with Previous / Next navigation, keyboard controls, and zoom

9. **Gift Box & Registry**:
   - Saudi Bank transfer information with one-click copy account number & confirmation toast
   - Bride's Wise international payment button

10. **Interactive RSVP & Guestbook**:
    - Complete RSVP form (attendance status, guest count, dietary notes) with confetti confirmation
    - Realtime guestbook where guests can leave messages & heart existing wishes

11. **Scenic Landscape Footer & Floating Navigation**:
    - Panoramic palace illustration (`scene.webp`)
    - Closing gratitude note & wedding hashtag
    - Floating bottom navigation pill for instant section jumps

---

## 🚀 Getting Started

### 1. Run Locally
```bash
# Install dependencies (if not already done)
pnpm install

# Start the development server
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Build for Production
```bash
pnpm run build
pnpm start
```

---

## 🌐 Deploy to Vercel

### Option A: Via GitHub (Recommended)
1. Initialize a git repository and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Mahal Pink Wedding Card"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Framework Preset will be automatically detected as **Next.js**.
5. Click **Deploy**.

### Option B: Via Vercel CLI
```bash
npx vercel
```
Follow the interactive prompts to deploy directly.


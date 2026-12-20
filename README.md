# Personal Portfolio Website

<div align="center">

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)

</div>

**English** · [Türkçe](README.tr.md)

---

## 📌 Description
A modern, interactive, and fully responsive personal portfolio website built to showcase projects, skills, journey, and photography. The platform leverages modern web standards including physics-based 3D graphics, live Spotify playback integration, dynamic URL-based localization, and fluid animations.

## ✨ Key Features
- 🚀 **Physics-Based 3D Lanyard Card:** Interactive, draggable 3D identity badge powered by pure Three.js, procedural canvas textures, and custom physics simulation (with a lightweight static badge fallback on mobile).
- 🎵 **Live Spotify Now Playing:** Real-time music widget showing currently playing or recently played tracks with live progress timeline and duration timers via Spotify Web API.
- 🌐 **URL-Based Bilingual Routing (`/tr` & `/en`):** SEO-friendly, pre-rendered bilingual routing built with `i18next` and `react-router-dom`.
- 📜 **Smooth Scrolling:** Buttery-smooth, native-feeling scroll experience integrated with Lenis.
- ✨ **Micro-Interactions & Fluid Animations:** Motion page transitions and accessible Lightbox modal photography gallery.
- 📱 **Fully Responsive Layout:** Clean, dark-mode-first interface optimized across all screen sizes with Tailwind CSS v4.

## 🛠️ Tech Stack
- **Frontend Core:** React 19, Vite 8, React Router v7
- **Styling:** Tailwind CSS v4, Vanilla CSS
- **3D & Physics:** Three.js (`three`)
- **Animations:** Motion (`motion/react`)
- **Scroll Engine:** `lenis` (`lenis/react`)
- **Localization (i18n):** `i18next`, `react-i18next`
- **Icons:** `lucide-react`, `react-icons`

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yigitardakidiman/kidiman-website.git
   cd kidiman-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables (Optional - for Spotify widget):**
   Copy `.env.example` to `.env` and fill in your Spotify API credentials from the Spotify Developer Dashboard:
   ```env
   SPOTIFY_CLIENT_ID=your_spotify_client_id
   SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
   SPOTIFY_REFRESH_TOKEN=your_spotify_refresh_token
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`.

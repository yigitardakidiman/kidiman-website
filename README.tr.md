# Kişisel Portfolyo Web Sitesi

<div align="center">

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)

</div>

[English](README.md) · **Türkçe**

---

## 📌 Açıklama
Projeleri, yetenekleri, deneyimleri ve fotoğrafları sergilemek için geliştirilmiş modern, etkileşimli ve tamamen duyarlı (responsive) bir kişisel portfolyo web sitesi. Uygulama; fizik tabanlı 3D grafikler, canlı Spotify entegrasyonu, dil bazlı dinamik rotalama ve akıcı animasyonlar gibi modern web standartlarını kullanmaktadır.

## ✨ Öne Çıkan Özellikler
- 🚀 **Fizik Tabanlı 3D Kart (Lanyard):** Saf Three.js, prosedürel dokular ve özel fizik simülasyonu ile güçlendirilmiş, fareyle sürüklenebilen gerçekçi 3D kimlik kartı (mobilde statik kart yedeği ile).
- 🎵 **Canlı Spotify Now Playing:** Spotify Web API üzerinden o an çalan veya en son dinlenen şarkıyı, gerçek zamanlı süre sayacı ve dinamik ilerleme çubuğu ile gösteren widget.
- 🌐 **URL Tabanlı Çift Dil Desteği (`/tr` ve `/en`):** `i18next`, `react-router-dom` ve build anı statik ön-render (SSG) entegrasyonu ile tam SEO uyumlu Türkçe/İngilizce rotalama.
- 📜 **Akıcı Kaydırma (Smooth Scroll):** Lenis entegrasyonu ile doğal ve pürüzsüz sayfa kaydırma deneyimi.
- ✨ **Mikro Etkileşimler & Akıcı Animasyonlar:** Motion destekli sayfa geçişleri ve klavye erişilebilir Lightbox modal fotoğraf galerisi.
- 📱 **Tam Duyarlı Tasarım (Mobile-First):** Tailwind CSS v4 ile mobil, tablet ve masaüstü ekranlar için optimize edilmiş modern karanlık tema (dark mode).

## 🛠️ Kullanılan Teknolojiler (Tech Stack)
- **Frontend Core:** React 19, Vite 8, React Router v7
- **Stil & Tasarım:** Tailwind CSS v4, Vanilla CSS
- **3D & Fizik Motoru:** Three.js (`three`)
- **Animasyonlar:** Motion (`motion/react`)
- **Kaydırma Deneyimi:** `lenis` (`lenis/react`)
- **Çoklu Dil (i18n):** `i18next`, `react-i18next`
- **İkonlar:** `lucide-react`, `react-icons`

## 🚀 Kurulum ve Başlangıç

1. **Repoyu bilgisayarınıza klonlayın:**
   ```bash
   git clone https://github.com/yigitardakidiman/kidiman-website.git
   cd kidiman-website
   ```

2. **Gerekli paketleri yükleyin:**
   ```bash
   npm install
   ```

3. **Ortam Değişkenlerini Ayarlayın (Opsiyonel - Spotify için):**
   `.env.example` dosyasını `.env` olarak kopyalayın ve Spotify Developer Dashboard'dan aldığınız API anahtarlarınızı ekleyin:
   ```env
   SPOTIFY_CLIENT_ID=your_spotify_client_id
   SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
   SPOTIFY_REFRESH_TOKEN=your_spotify_refresh_token
   ```

4. **Geliştirme sunucusunu başlatın:**
   ```bash
   npm run dev
   ```

5. Tarayıcınızda `http://localhost:5173` adresine gidin.

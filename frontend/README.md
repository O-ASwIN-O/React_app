# CineSphere - Premium Glassmorphic 3D Movie Application

CineSphere is a high-fidelity, interactive React + Vite web application that connects to the TMDB API to display popular movies, perform live searches, and manage local favorites with an elegant, responsive user interface.

## ✨ Features
- **Cinematic Dark Theme**: Ambient float backdrops, mesh gradients, and glowing accents.
- **Glassmorphism Design**: Frosted glass navigation header, search bar, and empty states using `backdrop-filter`.
- **Interactive 3D Movie Cards**: Real 3D hover effects with perspective tilt (`rotateX`, `rotateY`), layer-depth offsets (`translateZ`), and a glossy shimmer sweep shine transition.
- **Micro-animations**: Staggered card load cascade, breathing favorites empty state heart, active pulse clicks, and floating action button states.
- **Responsive Layout**: Designed for mobile, tablet, and ultra-wide monitor screens.

---

## 🛠️ Technology Stack
- **Framework**: React 19 (Functional Components & Hooks)
- **Tooling**: Vite (Hot Module Replacement)
- **Styling**: Modern CSS3 (CSS Variables, Flexbox, CSS Grid, 3D Transforms, Keyframes)
- **API**: The Movie Database (TMDB)

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org) installed on your system.

### 2. Installation
Navigate to the `frontend` folder and install dependencies:
```bash
cd frontend
npm install
```

### 3. Run Development Server
Start the Vite dev server:
```bash
npm run dev
```
Open your browser and navigate to the printed URL (typically `http://localhost:5173/`).

### 4. Build for Production
To bundle the application for production deployment:
```bash
npm run build
```

---

## 📁 Project Structure
```text
frontend/
├── src/
│   ├── components/
│   │   ├── MovieCard.jsx     # Card component with poster & favorites control
│   │   └── NavBar.jsx        # Navigation header
│   ├── contexts/
│   │   └── MovieContext.jsx  # Favorites management using context API
│   ├── css/
│   │   ├── App.css           # Router layout and entry transitions
│   │   ├── index.css         # Theme variables, custom scrollbars, and ambient backgrounds
│   │   ├── NavBar.css        # Glassmorphic header
│   │   ├── Home.css          # Search input styles and grid perspective
│   │   ├── MovieCard.css     # 3D tilt, shadow, shimmer, and heart controls
│   │   └── Favorites.css     # Cascade grid delay loading and empty states
│   ├── pages/
│   │   ├── Home.jsx          # Home page with movie load & search logic
│   │   └── Favorites.jsx     # Favorites page list
│   └── services/
│       └── api.js            # Fetch calls to TMDB
```

---

## 🎨 Visual Design System & Styling Explanation
For a deep dive into the 3D math, animations, colors, and layout variables used to style this project, please refer to the [Styling Explanation Guide](./STYLING_EXPLANATION.md).

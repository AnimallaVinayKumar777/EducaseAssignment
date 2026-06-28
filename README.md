# Educase School Management App

A pixel-perfect React JS implementation of the Educase mobile app design.

## 🔗 Links
- **GitHub Repo:** [your-repo-link]
- **Live Demo:** [your-netlify/vercel-link]

## 📱 Screens
1. **Splash Screen** – Animated intro with auto-redirect to Login
2. **Login Screen** – Email/password login form
3. **Home/Dashboard** – Quick access grid + latest notices
4. **Profile Screen** – User profile with stats and menu

## 🛠 Tech Stack
- React 18 (Hooks)
- Vite
- CSS (no external UI libraries)
- Google Fonts (Nunito)

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/your-username/educase-app.git
cd educase-app

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📦 Deployment (Vercel/Netlify)

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload the `dist` folder to Netlify
```

## ✨ Features
- Mobile-app interface centered on the webpage (390×844px)
- Seamless navigation between all 4 screens
- Auto-redirect from Splash to Login after 2.5 seconds
- Clean, well-formatted component structure
- Responsive design
- Pixel-perfect UI matching the Adobe XD design

## 📁 Project Structure
```
src/
  screens/
    SplashScreen.jsx
    LoginScreen.jsx
    HomeScreen.jsx
    ProfileScreen.jsx
  App.jsx
  App.css
  main.jsx
```

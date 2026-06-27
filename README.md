# Narendra Baviskar — Flutter Developer Portfolio

A premium, fully animated portfolio website built with **React.js + Vite + Tailwind CSS**.

## ✨ Features

- 🌑 Dark / Light Mode toggle
- 🖱️ Custom animated cursor
- ⏳ Loading screen with progress bar
- 📜 Scroll progress bar
- 🎭 Framer Motion animations throughout
- ⌨️ Typing animation (Hero section)
- 🔍 Scroll reveal on all sections
- 📱 Fully responsive (mobile-first)
- 🎨 Glassmorphism design with purple/blue gradient theme
- ✨ Animated particle background

## 📁 Folder Structure

```
portfolio/
├── public/
│   ├── images/          ← Add your profile photo here
│   └── resume/          ← Add your resume PDF here
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Loader.jsx
│   │   ├── AnimatedCursor.jsx
│   │   └── Reveal.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   └── Contact.jsx
│   ├── data/
│   │   └── portfolioData.js   ← Edit all your info here
│   ├── hooks/
│   │   └── index.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🛠️ Customization

1. **Personal Info** → Edit `src/data/portfolioData.js`
2. **Profile Photo** → Replace the emoji in `src/sections/Hero.jsx` with `<img src="/images/photo.jpg" />`
3. **Resume** → Add PDF to `public/resume/resume.pdf` and update download links
4. **Colors** → Modify gradients in `tailwind.config.js` and `src/index.css`
5. **Projects** → Update the `projects` object in `portfolioData.js`

## 📦 Tech Stack

- **React 18** — UI framework
- **Vite 5** — Build tool
- **Tailwind CSS 3** — Styling
- **Framer Motion 11** — Animations
- **Lucide React** — Icons

## 📄 License

MIT — feel free to use and modify.

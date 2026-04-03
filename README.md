# Elementum – Figma to React

A responsive React single-page application converted from a Figma design. Built with **Vite**, **React**, and **vanilla CSS** with a strong focus on component reusability, clean code, and pixel-perfect design accuracy.

## 🛠 Tech Stack

- **React 19** – Component-based UI
- **Vite** – Fast build tool & dev server
- **Vanilla CSS** – Custom design system with CSS variables
- **Google Fonts** – DM Sans + Playfair Display
- **Docker** – Containerized deployment with Nginx

## 📁 Project Structure

```
src/
├── components/
│   ├── common/            # Reusable components
│   │   ├── Button.jsx     # Pill-shaped button (primary/outline/dark)
│   │   ├── SectionWrapper.jsx  # Consistent section layout
│   │   └── StyledHeading.jsx   # Styled headlines with highlights
│   └── sections/          # Page sections
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── Mission.jsx
│       ├── Services.jsx
│       ├── Offerings.jsx
│       ├── Testimonials.jsx
│       ├── Newsletter.jsx
│       └── Footer.jsx
├── App.jsx
├── App.css
├── index.css              # Global styles & design system
└── main.jsx
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

## 🐳 Docker

### Build & Run

```bash
# Build the Docker image
docker build -t elementum-app .

# Run the container
docker run -p 3000:3000 elementum-app
```

The app will be accessible at `http://localhost:3000`.

## ✨ Features

- **Fully responsive** – Desktop, tablet, and mobile breakpoints
- **Reusable components** – Button, SectionWrapper, StyledHeading reduce duplication
- **Smooth animations** – Floating avatars, hover transitions, scroll effects
- **Clean code** – BEM naming, component isolation, zero console errors
- **Mobile menu** – Hamburger navigation with animated transitions
- **Figma-accurate** – Colors, typography, spacing, and layout match the design

## 📐 Design System

| Token | Value |
|-------|-------|
| Primary Font | DM Sans |
| Display Font | Playfair Display |
| Background | `#F8F8F3` |
| Mint Green | `#C8E6A0` |
| Light Pink | `#F4C2D0` |
| Orange Accent | `#F4A836` |
| Dark | `#1A1A1A` |

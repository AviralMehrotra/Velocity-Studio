# 🚀 Velocity Studio

> A modern, high-performance marketing agency website showcasing strategic branding and conversion optimization services.

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.19-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC.svg)](https://tailwindcss.com/)

## ✨ Features

- **🎨 Modern Design**: Clean, professional interface with smooth animations
- **📱 Fully Responsive**: Optimized for all devices and screen sizes
- **⚡ Lightning Fast**: Built with Vite for optimal performance
- **🔧 Type Safe**: Full TypeScript implementation for robust development
- **🎯 Conversion Focused**: Strategic layout designed for lead generation
- **♿ Accessible**: WCAG compliant with semantic HTML structure
- **🧩 Component Library**: Leverages shadcn/ui for consistent design system

## 🏗️ Architecture

### Key Sections

- **Hero Section**: Compelling value proposition with clear CTA
- **Services**: Strategic branding, performance marketing, conversion optimization
- **Process**: Step-by-step methodology showcase
- **Case Studies**: Portfolio of successful client projects
- **Results**: Data-driven success metrics
- **Testimonials**: Social proof and client feedback
- **Why Choose Us**: Unique value propositions
- **Contact CTA**: Lead capture and conversion

### Component Structure

```
src/
├── components/
│   ├── layout/          # Header, Footer, Navigation
│   ├── sections/        # Page sections (Hero, Services, etc.)
│   └── ui/             # Reusable UI components (shadcn/ui)
├── hooks/              # Custom React hooks
├── lib/                # Utilities and helpers
└── pages/              # Route components
```

## 🛠️ Tech Stack

### Core Technologies

- **[React 18](https://reactjs.org/)** - Modern UI library with hooks
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Vite](https://vitejs.dev/)** - Next-generation build tool
- **[React Router](https://reactrouter.com/)** - Client-side routing

### Styling & UI

- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[shadcn/ui](https://ui.shadcn.com/)** - High-quality component library
- **[Radix UI](https://www.radix-ui.com/)** - Accessible component primitives
- **[Lucide React](https://lucide.dev/)** - Beautiful icon library

### Development Tools

- **[ESLint](https://eslint.org/)** - Code linting and formatting
- **[PostCSS](https://postcss.org/)** - CSS processing
- **[Autoprefixer](https://autoprefixer.github.io/)** - CSS vendor prefixing

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/aviralmehrotra/velocity-studio.git
   cd velocity-studio
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

## 📜 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run build:dev    # Build for development
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 🎯 Performance Features

- **Code Splitting**: Automatic route-based code splitting
- **Tree Shaking**: Eliminates unused code from bundles
- **Asset Optimization**: Optimized images and static assets
- **Modern JavaScript**: ES2020+ features with Vite's fast HMR
- **CSS Optimization**: Purged and minified Tailwind CSS

## 📱 Responsive Design

- **Mobile First**: Designed for mobile devices first
- **Breakpoint System**: Tailwind's responsive breakpoints
- **Touch Friendly**: Optimized for touch interactions
- **Cross Browser**: Compatible with modern browsers

## 🔧 Customization

### Styling

- Modify `tailwind.config.ts` for custom design tokens
- Update `src/index.css` for global styles
- Customize components in `src/components/ui/`

### Content

- Update section content in `src/components/sections/`
- Modify case studies and testimonials
- Replace images in `public/` directory

## 📦 Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

### Deploy to Netlify

```bash
npm run build
# Upload dist/ folder to Netlify
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

⭐ **Star this repository if you found it helpful!**

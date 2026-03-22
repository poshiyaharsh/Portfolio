# Harsh Poshiya Portfolio

A modern, responsive, futuristic portfolio website for Harsh Poshiya built with React and Vite.

## Live Features

- Clean glassmorphism UI with light-first gradients and soft shadows
- Fully responsive layout for mobile, tablet, and desktop
- Sticky navigation with smooth scrolling
- Hero section with animated typing effect
- Skills section with animated progress bars
- Experience, projects, education, certifications, and testimonials sections
- Contact section with validation-enabled form
- Dark mode toggle
- Loading animation and section reveal transitions
- SEO-friendly metadata in the root HTML file

## Projects Section (GitHub Sync)

The Projects section is synced from public repositories of:

- https://github.com/poshiyaharsh

Behavior:

- Shows 3 projects by default
- Includes a "More Projects" button to expand and show all repositories
- Includes a "Show Less" state to collapse back to 3 projects
- Uses fallback local project cards if GitHub API is unavailable

## Tech Stack

- React 18
- Vite 5
- Framer Motion
- Lucide React
- Plain CSS (custom responsive styling)

## Folder Structure

```text
Portfolio/
	public/
		Harsh-Poshiya-Resume.pdf
	src/
		App.jsx
		index.css
		main.jsx
	index.html
	package.json
	vite.config.js
	README.md
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

### 4. Preview production build

```bash
npm run preview
```

## Deployment

This project is ready for Netlify and Vercel.

### Netlify

- Build command: npm run build
- Publish directory: dist

### Vercel

- Framework preset: Vite
- Build command: npm run build
- Output directory: dist

## Resume Download

The resume download button points to:

- /Harsh-Poshiya-Resume.pdf

Replace the placeholder file in public with your final resume PDF and keep the same filename.

## Customization Notes

- Main content and sections: src/App.jsx
- Full styling and responsive rules: src/index.css
- SEO title and meta tags: index.html

## License

This project is for personal portfolio use.

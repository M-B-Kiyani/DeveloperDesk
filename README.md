# Developer's Desk 3D Portfolio

A modern 3D portfolio website built with React and Three.js, featuring an interactive desk environment.

## Features

- **Interactive 3D Scene**: Navigate around a virtual desk with clickable objects
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Smooth Animations**: Framer Motion for fluid transitions
- **Three.js Integration**: Powered by React Three Fiber and Drei

## Tech Stack

- **React 19** - Modern React with JSX
- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **React Three Drei** - Useful helpers for R3F
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

## Project Structure

```
├── components/
│   ├── DeskScene.jsx    # Main 3D scene
│   └── Overlay.jsx      # UI overlay components
├── App.jsx              # Main app component
├── FloatingShape.jsx    # Reusable 3D shape component
├── Monitor.jsx          # 3D monitor component
├── constants.js         # Project data and constants
├── index.jsx           # App entry point
└── index.css           # Global styles
```

## Interactive Elements

- **Monitor**: Click to view coding projects
- **Notebook**: Click to read blog posts
- **Navigation**: Use bottom navigation to switch views
- **3D Controls**: Orbit around the scene with mouse/touch

## Customization

- Update project data in `constants.js`
- Modify 3D scene in `components/DeskScene.jsx`
- Customize UI in `components/Overlay.jsx`
- Adjust styling in `index.css` and Tailwind classes

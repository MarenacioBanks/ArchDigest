# Welcome to React Router!

A modern, production-ready template for building full-stack React applications using React Router.

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/remix-run/react-router-templates/tree/main/default)

## Features

- 🚀 Server-side rendering
- ⚡️ Hot Module Replacement (HMR)
- 📦 Asset bundling and optimization
- 🔄 Data loading and mutations
- 🔒 TypeScript by default
- 🎉 TailwindCSS for styling
- 📖 [React Router docs](https://reactrouter.com/)

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```

The containerized application can be deployed to any platform that supports Docker, including:

- AWS ECS
- Google Cloud Run
- Azure Container Apps
- Digital Ocean App Platform
- Fly.io
- Railway

### DIY Deployment

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Make sure to deploy the output of `npm run build`

```
├── package.json
├── package-lock.json (or pnpm-lock.yaml, or bun.lockb)
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```

## Styling

This template comes with [Tailwind CSS](https://tailwindcss.com/) already configured for a simple default starting experience. You can use whatever CSS framework you prefer.

---

Built with ❤️ using React Router.
# ArchDigest

**Turn a 2D floor plan into a realistic 3D view.**

ArchDigest is a web app for homeowners, builders and designers. The goal is simple: upload a floor plan image and get back a photorealistic, top-down 3D render that keeps every wall, door and window where you drew it.

> **Status:** early prototype. The interface, sign-in and upload flow work. **3D rendering isn't connected yet**, so uploading a plan currently opens a placeholder page.

## What works today

- **Landing page** with a project gallery (sample projects for now)
- **Sign-in and sign-out** with a [Puter](https://puter.com) account
- **Floor plan upload** by drag and drop or file picker, for JPG and PNG images
- **A page for each project** at `/visualizer/:id`, ready for the renderer

## How rendering is designed to work

```text
Floor plan (JPG/PNG)  ──►  AI image model + render prompt  ──►  Top-down 3D render
      working                     next step                        next step
```

The render prompt is already written, in [`lib/constants.ts`](lib/constants.ts). It tells the model to:

- match the plan's walls, rooms, doors and windows exactly
- remove text, labels and dimensions
- keep a straight top-down view
- add furniture only where the plan shows it
- use realistic materials and neutral daylight

## Built with

- React 19 and React Router 7, with server-side rendering
- TypeScript
- Vite 7
- Tailwind CSS 4
- Puter.js for sign-in
- Lucide icons

## Getting started

You'll need Node.js 20.19 or newer (or 22.12 or newer).

```bash
git clone https://github.com/MarenacioBanks/ArchDigest.git
cd ArchDigest
npm ci
npm run dev
```

Open <http://localhost:5173>, then choose **Log in** to sign in with Puter. Uploading is turned off until you do.

### Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Serves the production build at <http://localhost:3000> |
| `npm run typecheck` | Checks the TypeScript types |

### Docker

```bash
docker build -t archdigest .
docker run -p 3000:3000 archdigest
```

## Project layout

```text
app/
  routes/home.tsx             Landing page, upload and project gallery
  routes/visualizer.$id.tsx   Project page (placeholder)
  root.tsx                    App shell and sign-in state
components/                   Navbar, Upload and Button
lib/
  constants.ts                Render prompt and app settings
  puter.action.ts             Puter sign-in helpers
```

## Roadmap

- [ ] Generate 3D renders from uploaded plans
- [ ] Save plans and renders to the user's account
- [ ] Compare the original plan and the render side by side
- [ ] Replace the sample gallery with real projects
- [ ] Share and export renders
- [ ] Multi-floor and commercial plans

## Author

Built by **Marenacio Banks** · [marenacio.com](https://marenacio.com) · [@MarenacioBanks](https://github.com/MarenacioBanks)

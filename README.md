# CyberSentinels

A React-based landing page for a cybersecurity-focused product concept, presenting security signals, detection workflows, system architecture, and explainability.

## Overview

CyberSentinels is currently represented in this repository by a Vite + React frontend. The application is organized as a product landing experience with separate sections for:

- Security signals
- Architecture
- Detection
- Explainability
- A demo video area
- Login and signup page interfaces

The repository currently documents the frontend experience. It should not be interpreted as evidence of a deployed security monitoring or threat-detection backend.

## Tech stack

- React
- Vite
- Bootstrap
- Chart.js
- react-chartjs-2
- JavaScript (JSX)
- CSS

## Getting started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/pshravani1276/CyberSentinels.git
cd CyberSentinels
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite in your terminal.

### 4. Build for production

```bash
npm run build
```

### 5. Run lint checks

```bash
npm run lint
```

## Project structure

```text
src/
├── components/
│   ├── ArchitectureSection.jsx
│   ├── DetectionSection.jsx
│   ├── ExplainabilitySection.jsx
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── SecuritySignals.jsx
│   └── ...
├── styles/
├── App.jsx
└── main.jsx
```

The component structure separates the major landing-page sections and shared interface elements.

## Development status

This repository contains the frontend landing-page implementation. Connect or document any backend services, real detection capabilities, data sources, authentication provider, and deployment details here only when those integrations are implemented and verified.

## Contributing

1. Create a feature branch.
2. Make focused changes.
3. Run the build and lint checks.
4. Open a pull request with a clear summary of the changes.

---

**CyberSentinels** — making security concepts clearer through an explainable product experience.

# Learnly

Learnly is a modern, interactive education platform built around a simple idea: students master real-world skills best by actively building and practicing, rather than passively watching long video lectures.

The website brings together course discovery, hands-on lesson previews, study planning tools, and curated reading materials in one clean interface. Whether a visitor wants to explore a course syllabus, test out a live demo lesson, calculate a weekly study schedule, or browse recommended textbooks, Learnly makes the learning journey clear, engaging, and practical from the very first click.

## Key Features

- **Interactive Hero Experience:** Introduces Learnly's hands-on learning approach right on the landing page with an interactive widget and visual highlights.
- **Course Catalog & Full Syllabus Viewer:** Allows learners to browse available courses and open detailed syllabus modals to review modules and learning outcomes before getting started.
- **Hands-On Demo Lessons:** Includes an interactive demo lesson modal so visitors can experience how Learnly teaches concepts step by step directly in the browser.
- **Learning Time Calculator:** Helps students estimate how long it will take to reach their learning goals based on their weekly schedule and study pace.
- **Academic Bookstore & Study Bag:** Features a curated bookshelf of recommended resources paired with a slide-out study bag drawer where users can collect and manage books.
- **Transparent Pricing & Account Modal:** Displays clear plan options alongside a clean sign-in and registration modal for new and returning learners.

## Project Structure

```text
├── index.html          # Main HTML entry point
├── src/
│   ├── components/     # UI components (Catalog, Modals, Calculator, Bookstore, Study Bag, Pricing)
│   ├── data/           # Structured course and book datasets
│   ├── main.tsx        # Application root
│   ├── state.ts        # Shared application state management
│   └── style.css       # Global styles and Tailwind CSS setup
└── tests/
    └── flows.mjs       # End-to-end user flow tests
```

## Tech Stack

- **Frontend:** React 19, TypeScript
- **Build Tool:** Vite
- **Styling & Motion:** Tailwind CSS, Framer Motion, Lucide Icons
- **Typography:** Plus Jakarta Sans, Instrument Serif, JetBrains Mono
- **Testing:** Playwright

## Getting Started

Follow these steps to run Learnly on your computer:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/bcs24020042-afk/Learnly-Education-website.git](https://github.com/bcs24020042-afk/Learnly-Education-website.git)
   cd Learnly-Education-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```

4. **Open in your browser:**
   Visit the local URL shown in your terminal (usually `http://localhost:5173`) to view the website.

# Student Career Portal Authentication System

A complete, modern, responsive, and production-quality frontend authentication portal developed as a web development internship **Task-2 submission**.

This system implements a premium Glassmorphism UI aesthetic, full real-time form validation, custom CSS layout transitions, custom password strength tracking, light/dark mode configuration, and persistent local storage user creation to mock full portal login, signup, and recovery flows.

---

## 🚀 Live Demo & Key Features

*   **Premium Glassmorphic Design:** Harmonious dark/light theme gradients, backdrop filters (`blur(16px)`), customized card glows, floating input layouts, and button translation transitions.
*   **Persistent Theme Config:** Simple, elegant switch triggers between light and dark modes, saving selections in `localStorage` to retain preferences on page reloads.
*   **Simulated Accounts Engine:** Storing registration entries in `localStorage` so that newly created accounts can actually be logged into.
*   **Comprehensive Data Validation:** Checks for input presence, correct email structures, 10-digit mobile formats, minimum 8-character password lengths, and matching double-typed entries with real-time UI warning messages.
*   **Interactive Password Strength Tracker:** Live validation of password complexity requirements (uppercase/lowercase check, numeric requirement, symbol requirement) showing Weak (Red), Medium (Yellow), and Strong (Green) progress indicators.
*   **Guarded Router Engine:** Visual route locks protecting the `/dashboard` workspace. Accessing it directly without an active mock user session redirects back to `/login`.
*   **Toast Alerts:** Styled visual toaster alerts using `react-toastify` for validation warning indicators, successful logins, password edits, and signups.

---

## 📂 Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx            # Dynamic navigation layout containing the ThemeToggle and session loggers
│   ├── Footer.jsx            # Professional footer detailing social vectors and external terms
│   ├── PasswordStrength.jsx  # Interactive checklist analyzer and complexity progress bars
│   ├── ThemeToggle.jsx       # Persistent DOM controller for theme variations
│   └── Loader.jsx            # Fullscreen glass backdrop spinner for simulated delays
│
├── pages/
│   ├── Login.jsx             # Email/Password form with show/hide password buttons and mock social signins
│   ├── Register.jsx          # Register inputs with terms checkers and validation hook ties
│   ├── ForgotPassword.jsx    # Email parser to mock code generation link dispatches
│   ├── ResetPassword.jsx     # User recovery interface to commit password revisions
│   └── Dashboard.jsx         # User workspace complete with student statistics and activity listings
│
├── context/
│   └── AuthContext.jsx       # Mock accounts database manager persisting user actions in localStorage
│
├── styles/
│   └── auth.css              # Custom styling sheet declaring variables, blurs, grids, and transitions
│
├── App.jsx                   # Global wrappers linking layouts, Toast Containers, and router engines
├── main.jsx                  # React entry point
└── routes.jsx                # Protected and Public route-guard definitions
```

---

## ⚙️ Installation & Running Locally

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

1.  **Clone / Download the Repository**
    ```bash
    git clone <repository-url>
    cd student-career-portal-auth
    ```

2.  **Install Project Dependencies**
    ```bash
    npm install
    ```

3.  **Run Development Server**
    ```bash
    npm run dev
    ```
    The app will start running on your local loopback address (usually `http://localhost:5173`).

4.  **Build Production Package**
    ```bash
    npm run build
    ```
react
bootstrap
javascript
authentication
login-page
registration-form
responsive-design
frontend
vite
web-development
---

## ☁️ Deployment Guide

### Deploying to Vercel (Recommended)
This React project is configured using Vite and compiles to a standard single-page application (SPA).

1.  Install the Vercel CLI tool: `npm i -g vercel`.
2.  Run `vercel` in the root workspace directory.
3.  Configure default settings:
    *   **Build Command:** `npm run build` or `vite build`
    *   **Output Directory:** `dist`
4.  To prevent 404 issues on page reloads due to React Router navigation routing, a `vercel.json` rewrite configuration should be placed in the project root:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

---

## ♿ Accessibility & Standards

*   **ARIA Roles:** Focus controls and state disclosures are updated using `aria-invalid` and `aria-describedby` flags connected with custom labels.
*   **Forms Hierarchy:** Handled using appropriate `<form>` submit events, `<label>` pairings, and tab key indices.
*   **Viewport Compatibility:** Employs mobile-first Bootstrap breakpoints (`576px`, `768px`, `992px`, `1200px`) scaling cards and sizes for full responsiveness.

# Lab Record: React Hooks Dashboard

## 1. Aim
To build a focused dashboard project using React that includes a real-time digital clock and centralized user control settings to understand the essential functionality of the `useState`, `useEffect`, and `useContext` hooks.

## 2. Explanation of Hooks
*   **useState**: This manages dynamic component states. It stores the `userName` at the application's root, handles the text `inputValue` while you type a new username, manages the dashboard `theme` string ("dark" or "light"), and holds the `time` object which triggers re-renders. 
*   **useEffect**: This hook runs side effects that sit outside standard React component rendering. We used it in two core ways:
    *   **Interval Timers**: In the `Clock.jsx` component, `setInterval` runs independently when the component mounts, ensuring the DOM visually refreshes the clock text every 1 second accurately.
    *   **Browser APIs / Local Storage**: In `App.jsx`, when the user toggles light/dark mode, `useEffect` synchronizes this variable immediately to `localStorage`. A secondary effect pulls from `localStorage` on initial mount to restore this interface securely!
*   **useContext**: Eliminates tedious "prop drilling". We established `UserContext` inside `App.jsx`, providing parameters such as `{ userName, setUserName, theme, setTheme }`. Both the isolated `Navbar.jsx` and `Settings.jsx` cards easily attach directly to this context to update and render logic globally.

## 3. Component Structure
The project restricts files to basic architectural structures without any disjointed wrappers:
```
src/
├── App.jsx       (Main layout wrapping and UserContext Provider)
├── Navbar.jsx    (Top header cleanly greeting the context username)
├── Clock.jsx     (Handles calculations to render a stylish neon typography clock)
├── Settings.jsx  (Controls inputs, saves global names, invokes theme switching)
└── index.css     (Advanced modern styling containing dark/light variables)
```

## 4. Code Snapshot Highlights
*   **Clock Time Logic**: Limits hours to a 12-hour AM/PM format effortlessly formatting zeros by mapping `.padStart(2, '0')` dynamically directly inside the render block.
*   **Local Persistence Layouts**: The `Settings.jsx` is injected uniformly onto the Right side of the Grid Dashboard allowing side-by-side widget viewing with the clock.

## 5. Output Description
When the application opens on the screen:
*   At the top is a clean transparent glassmorphism header indicating "Dashboard Platform" alongside a greeting pointing to your username.
*   The page is symmetrically divided into two major side-by-side areas using CSS Grid templates. 
*   The **Left Panel** features the Real-Time Digital Clock. It displays a futuristic glowing cyan monospace text displaying the exact hour, minutes, and seconds which updates in real-time.
*   The **Right Panel** features the Dashboard Controls. This card provides an input mechanism to re-synchronize the username. It also features a dominant Theme Switcher. Upon clicking "Switch to Light Mode", the entire application seamlessly transforms its overarching CSS variables (`.app-container.light`) to frost white themes instantly. Upon page reload, the choice stays locked intelligently via Local Execution caching capabilities.

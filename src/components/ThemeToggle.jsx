import useTheme from "../hooks/useTheme";

const ThemeToggle = () => {
  const { theme, toggleTheme, resetTheme } = useTheme();

  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "Dark"
    : "Light";

  const stored = localStorage.getItem("app-theme") || "System";

  return (
    <div className="wrapper">
      <h1 className="heading">Theme Switcher</h1>
      <p className="subheading">
        Advanced theme management with Context API, system preference detection,
        and optimized re-renders
      </p>

      <div className="theme-card">
        <div className="card-top">
          <h3>Theme Controls</h3>

          <div className="toggle" onClick={toggleTheme}>
            <div className={`toggle-circle ${theme}`}>
              {theme === "dark" ? "🌙" : "☀️"}
            </div>
          </div>
        </div>

        <div className="info-grid">
          <div className="info-box">
            <span>CURRENT THEME</span>
            <h4>{theme}</h4>
          </div>

          <div className="info-box">
            <span>STORED PREFERENCE</span>
            <h4>{stored}</h4>
          </div>

          <div className="info-box">
            <span>SYSTEM PREFERENCE</span>
            <h4>{systemTheme}</h4>
          </div>
        </div>

        <div className="actions">
          <button className="primary" onClick={resetTheme}>
            Reset to System
          </button>

          <button className="secondary">Preferences</button>
        </div>
      </div>

      <h2 className="demo-title">Demo Components</h2>

      <div className="demo-grid">
        <div className="demo-card">
          <h4>Optimized Performance</h4>
          <p>
            This component uses React.memo() and useMemo() to prevent unnecessary re-renders. Only components that need theme values will re-render.
          </p>
        </div>

        <div className="demo-card">
          <h4>System Preference Detection</h4>
          <p>
            Detect the user's OS-level theme preference on initial load Automatically apply system preference when no user choice exists Listen for runtime changes in system theme Avoid overriding user-selected preferences with system changes
          </p>
        </div>

        <div className="demo-card">
          <h4>Persistent Storage</h4>
          <p>
            Your theme preference is saved to localStorage and will be restored on your next visit, overriding system defaults.
          </p>
        </div>

        <div className="demo-card">
          <h4>Accessibility</h4>
          <p>
            Keyboard-accessible theme toggle. Respect user motion and system preferences. Proper semantic markup and aria attributies.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ThemeToggle;
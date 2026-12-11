/**
 * EliteAssist – Theme & Direction Persistence
 * Persists Dark/Light mode in localStorage across all seven pages.
 */
(function () {
  const THEME_KEY = 'eliteassist_theme';
  const DIR_KEY = 'eliteassist_dir';

  function applyTheme(theme) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);
    localStorage.setItem(THEME_KEY, resolved);

    const iconClass = resolved === 'dark' ? 'bi bi-sun' : 'bi bi-moon';
    ['eaThemeIcon', 'eaThemeIconMobile', 'eaThemeIconDrawer'].forEach((id) => {
      const icon = document.getElementById(id);
      if (icon) icon.className = iconClass;
    });
  }

  function applyDirection(dir) {
    const resolved = dir === 'rtl' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', resolved);
    localStorage.setItem(DIR_KEY, resolved);
  }

  function initPreferences() {
    const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
    const savedDir = localStorage.getItem(DIR_KEY) || 'ltr';
    applyTheme(savedTheme);
    applyDirection(savedDir);
  }

  // Apply immediately before paint to avoid flash
  initPreferences();

  window.EliteAssistTheme = {
    toggleTheme: function () {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    },
    toggleDirection: function () {
      const current = document.documentElement.getAttribute('dir') || 'ltr';
      applyDirection(current === 'rtl' ? 'ltr' : 'rtl');
    },
    syncControls: initPreferences
  };
})();

document.addEventListener('DOMContentLoaded', function () {
  var sidebar = document.getElementById('sidebar');
  var overlay = document.getElementById('sidebarOverlay');
  var menuToggle = document.getElementById('menuToggle');
  var sidebarClose = document.getElementById('sidebarClose');

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
    document.body.style.overflow = '';
  }

  if (menuToggle) menuToggle.addEventListener('click', openSidebar);
  if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);
  if (overlay) overlay.addEventListener('click', closeSidebar);

  // ── Theme Toggle ──
  var settingsBtn = document.getElementById('settingsBtn');
  var settingsDropdown = document.getElementById('settingsDropdown');
  var themeToggle = document.getElementById('themeToggle');
  var mobileSettingsBtn = document.getElementById('mobileSettingsBtn');
  var mobileSettingsDropdown = document.getElementById('mobileSettingsDropdown');
  var mobileThemeToggle = document.getElementById('mobileThemeToggle');

  function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
  }

  function syncToggles() {
    var isDark = getCurrentTheme() === 'dark';
    if (themeToggle) themeToggle.classList.toggle('active', isDark);
    if (mobileThemeToggle) mobileThemeToggle.classList.toggle('active', isDark);
  }

  function toggleTheme() {
    var newTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('apex-theme', newTheme);
    syncToggles();
  }

  syncToggles();

  // Desktop settings dropdown
  if (settingsBtn) {
    settingsBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      settingsDropdown.classList.toggle('open');
      // Close mobile dropdown if open
      if (mobileSettingsDropdown) mobileSettingsDropdown.classList.remove('open');
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleTheme();
    });
  }

  // Mobile settings dropdown
  if (mobileSettingsBtn) {
    mobileSettingsBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      mobileSettingsDropdown.classList.toggle('open');
      // Close desktop dropdown if open
      if (settingsDropdown) settingsDropdown.classList.remove('open');
    });
  }

  if (mobileThemeToggle) {
    mobileThemeToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleTheme();
    });
  }

  // Close dropdowns when clicking outside
  document.addEventListener('click', function () {
    if (settingsDropdown) settingsDropdown.classList.remove('open');
    if (mobileSettingsDropdown) mobileSettingsDropdown.classList.remove('open');
  });
});

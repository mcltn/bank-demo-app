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
  var savedTheme = localStorage.getItem('apex-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateToggleState(savedTheme === 'dark');

  // Desktop settings dropdown
  var settingsBtn = document.getElementById('settingsBtn');
  var settingsDropdown = document.getElementById('settingsDropdown');
  var themeToggle = document.getElementById('themeToggle');

  if (settingsBtn && settingsDropdown) {
    settingsBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      settingsDropdown.classList.toggle('open');
      // Close mobile dropdown if open
      var mobileDd = document.getElementById('mobileSettingsDropdown');
      if (mobileDd) mobileDd.classList.remove('open');
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleTheme();
    });
  }

  // Mobile settings dropdown
  var mobileSettingsBtn = document.getElementById('mobileSettingsBtn');
  var mobileSettingsDropdown = document.getElementById('mobileSettingsDropdown');
  var mobileThemeToggle = document.getElementById('mobileThemeToggle');

  if (mobileSettingsBtn && mobileSettingsDropdown) {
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

  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme');
    var next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('apex-theme', next);
    updateToggleState(next === 'dark');
  }

  function updateToggleState(isDark) {
    var tracks = document.querySelectorAll('.theme-toggle-track');
    tracks.forEach(function (track) {
      if (isDark) {
        track.classList.add('active');
      } else {
        track.classList.remove('active');
      }
    });
  }
});

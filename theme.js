(() => {
  const savedTheme = localStorage.getItem('cararena-theme');
  const theme = savedTheme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;

  document.addEventListener('DOMContentLoaded', () => {
    const noticeKey = 'cararena-education-notice-dismissed';
    if (sessionStorage.getItem(noticeKey) !== 'true') {
      const overlay = document.createElement('div');
      overlay.className = 'education-notice-overlay';
      overlay.innerHTML = `
        <section class="education-notice" role="dialog" aria-modal="true" aria-labelledby="education-notice-title">
          <h2 id="education-notice-title">Educational purpose only</h2>
          <p>This website is created for educational purposes only. The information and content are provided as part of a learning project.</p>
          <button class="education-notice-close" type="button">Continue to website</button>
        </section>
      `;
      const closeNotice = () => {
        sessionStorage.setItem(noticeKey, 'true');
        overlay.remove();
      };
      overlay.querySelector('.education-notice-close').addEventListener('click', closeNotice);
      document.body.append(overlay);
      overlay.querySelector('.education-notice-close').focus();
    }

    const button = document.createElement('button');
    button.className = 'theme-toggle';
    button.type = 'button';
    button.addEventListener('click', () => {
      const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = nextTheme;
      localStorage.setItem('cararena-theme', nextTheme);
      document.dispatchEvent(new Event('cararena-theme-change'));
      updateButton();
    });
    function updateButton() {
      const isDark = document.documentElement.dataset.theme === 'dark';
      button.textContent = isDark ? 'Light mode' : 'Dark mode';
      button.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
      button.setAttribute('aria-pressed', String(isDark));
    }
    updateButton();
    document.body.append(button);
  });
})();

document.addEventListener('click', (event) => {
  const menu = event.target.closest('.menu_toggle');
  const navigation = document.getElementById('nav');
  if (menu && navigation) {
    const isOpen = navigation.classList.toggle('active');
    menu.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  } else if (navigation?.classList.contains('active') && event.target.closest('#nav a')) {
    navigation.classList.remove('active');
    document.querySelector('.menu_toggle')?.setAttribute('aria-expanded', 'false');
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const navigation = document.getElementById('nav');
  if (!navigation?.classList.contains('active')) return;
  navigation.classList.remove('active');
  const menu = document.querySelector('.menu_toggle');
  menu?.setAttribute('aria-expanded', 'false');
  menu?.focus();
});

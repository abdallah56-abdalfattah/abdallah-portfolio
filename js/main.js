document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.getElementById('menuToggle');
  const navigation = document.getElementById('mainNav');

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const themeButton = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light') document.body.classList.add('light');
  if (themeButton) {
    themeButton.textContent = document.body.classList.contains('light') ? 'Dark mode' : 'Light mode';
    themeButton.addEventListener('click', () => {
      document.body.classList.toggle('light');
      const isLight = document.body.classList.contains('light');
      localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
      themeButton.textContent = isLight ? 'Dark mode' : 'Light mode';
    });
  }

  const filterButtons = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('projectSearch');
  const projects = document.querySelectorAll('.project-item');

  function filterProjects() {
    const active = document.querySelector('.filter-btn.active');
    const category = active ? active.dataset.filter : 'all';
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    projects.forEach((project) => {
      const matchesCategory = category === 'all' || project.dataset.category === category;
      const matchesSearch = project.textContent.toLowerCase().includes(query);
      project.classList.toggle('hidden', !(matchesCategory && matchesSearch));
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      filterProjects();
    });
  });
  if (searchInput) searchInput.addEventListener('input', filterProjects);

  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      tabButtons.forEach((item) => item.classList.remove('active'));
      tabPanels.forEach((panel) => panel.classList.remove('active'));
      button.classList.add('active');
      const panel = document.getElementById(button.dataset.tab);
      if (panel) panel.classList.add('active');
    });
  });
});
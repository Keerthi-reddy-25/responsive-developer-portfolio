document.addEventListener('DOMContentLoaded', () => {
  // 1. Hamburger Menu
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  
  if (hamburger && navLinks) {
    hamburger.style.display = window.innerWidth <= 768 ? 'block' : 'none';
    
    window.addEventListener('resize', () => {
      hamburger.style.display = window.innerWidth <= 768 ? 'block' : 'none';
      if (window.innerWidth > 768) {
        navLinks.classList.remove('nav-active');
      }
    });

    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('nav-active');
      const isExpanded = navLinks.classList.contains('nav-active');
      hamburger.setAttribute('aria-expanded', isExpanded);
    });
  }

  // 2. Dark Mode Toggle
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;
  
  // Check local storage for theme preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    body.classList.add('dark-theme');
    if(themeToggle) themeToggle.innerHTML = '☀️'; // Sun icon for light mode option
  } else if (!savedTheme && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    body.classList.add('dark-theme');
    if(themeToggle) themeToggle.innerHTML = '☀️';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      body.classList.toggle('dark-theme');
      if (body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
        themeToggle.innerHTML = '☀️';
      } else {
        localStorage.setItem('theme', 'light');
        themeToggle.innerHTML = '🌙'; // Moon icon for dark mode option
      }
    });
  }

  // 3. Back to Top Button
  const backToTopBtn = document.getElementById('back-to-top');
  
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 4. Scroll Reveal Animations
  const reveals = document.querySelectorAll('.reveal');
  
  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;
    
    reveals.forEach(reveal => {
      const elementTop = reveal.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        reveal.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Trigger once on load
});

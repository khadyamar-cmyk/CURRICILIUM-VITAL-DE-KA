document.addEventListener('DOMContentLoaded', function () {
  initTheme();
  initNavigation();
  initSkillBars();
  initContactForm();
  initBackToTop();
});

function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  const icon = toggleBtn.querySelector('i');
  const storedTheme = localStorage.getItem('cv-theme');

  if (storedTheme === 'dark') {
    activateDarkMode(icon);
  }

  toggleBtn.addEventListener('click', function () {
    const currentlyDark = document.body.classList.contains('dark');
    if (currentlyDark) {
      deactivateDarkMode(icon);
    } else {
      activateDarkMode(icon);
    }
  });
}

function activateDarkMode(icon) {
  document.body.classList.add('dark');
  icon.className = 'fa-solid fa-sun';
  localStorage.setItem('cv-theme', 'dark');
}

function deactivateDarkMode(icon) {
  document.body.classList.remove('dark');
  icon.className = 'fa-solid fa-moon';
  localStorage.setItem('cv-theme', 'light');
}

function initNavigation() {
  const burgerBtn = document.getElementById('hamburger');
  const menu = document.getElementById('nav-links');
  const links = document.querySelectorAll('.nav-link');

  burgerBtn.addEventListener('click', function () {
    menu.classList.toggle('active');
  });

  for (let i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function (event) {
      event.preventDefault();
      const destination = this.getAttribute('href');
      const section = document.querySelector(destination);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
      menu.classList.remove('active');
    });
  }
}

function initSkillBars() {
  const bars = Array.from(document.querySelectorAll('.skill-fill'));

  const watcher = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (item) {
      if (!item.isIntersecting) return;
      const targetBar = item.target;
      const targetLevel = targetBar.dataset.level;
      targetBar.style.width = targetLevel + '%';
      obs.unobserve(targetBar);
    });
  }, { threshold: 0.4 });

  bars.forEach(function (bar) {
    watcher.observe(bar);
  });
}

function initContactForm() {
  const myForm = document.getElementById('contact-form');
  const confirmation = document.getElementById('form-success');

  const inputs = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    message: document.getElementById('message')
  };

  const errors = {
    name: document.getElementById('error-name'),
    email: document.getElementById('error-email'),
    message: document.getElementById('error-message')
  };

  function showError(key, text) {
    inputs[key].closest('.form-group').classList.add('invalid');
    errors[key].textContent = text;
  }

  function hideError(key) {
    inputs[key].closest('.form-group').classList.remove('invalid');
    errors[key].textContent = '';
  }

  function checkEmailFormat(text) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(text);
  }

  myForm.addEventListener('submit', function (event) {
    event.preventDefault();
    confirmation.textContent = '';

    let formOk = true;
    const nameValue = inputs.name.value.trim();
    const emailValue = inputs.email.value.trim();
    const messageValue = inputs.message.value.trim();

    if (nameValue.length === 0) {
      showError('name', 'Le nom est obligatoire.');
      formOk = false;
    } else {
      hideError('name');
    }

    if (emailValue.length === 0) {
      showError('email', "L'adresse e-mail est obligatoire.");
      formOk = false;
    } else if (!checkEmailFormat(emailValue)) {
      showError('email', 'Adresse e-mail non valide.');
      formOk = false;
    } else {
      hideError('email');
    }

    if (messageValue.length === 0) {
      showError('message', 'Le message ne peut pas être vide.');
      formOk = false;
    } else {
      hideError('message');
    }

    if (formOk) {
      confirmation.textContent = 'Merci ! Votre message a été envoyé avec succès.';
      myForm.reset();
    }
  });
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');

  window.addEventListener('scroll', function () {
    const scrolled = document.documentElement.scrollTop || document.body.scrollTop;
    if (scrolled > 400) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
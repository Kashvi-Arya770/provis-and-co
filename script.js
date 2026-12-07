
// MOBILE NAVIGATION

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {

  const opened = navLinks.classList.toggle('open');

  menuToggle.textContent = opened ? '×' : '☰';

  menuToggle.setAttribute('aria-expanded', String(opened));

});

navLinks.querySelectorAll('a').forEach(link => {

  link.addEventListener('click', () => {

    navLinks.classList.remove('open');

    menuToggle.textContent = '☰';

    menuToggle.setAttribute('aria-expanded', 'false');

  });

});


// SCROLL REVEAL ANIMATIONS

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add('visible');

      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

document.querySelectorAll('.reveal').forEach(element => {
  observer.observe(element);
});


// BACK TO TOP BUTTON

const backTop = document.getElementById('backTop');

window.addEventListener('scroll', () => {

  if (window.scrollY > 500) {

    backTop.classList.add('show');

  } else {

    backTop.classList.remove('show');

  }

});

backTop.addEventListener('click', () => {

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

});


// FOOTER YEAR

document.getElementById('year').textContent =
  new Date().getFullYear();


// DEMO CONTACT FORM

const form = document.getElementById('enquiryForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', event => {

  event.preventDefault();

  formMessage.textContent =
    'Thank you! This is a demonstration form. Connect an email service or backend to receive enquiries.';

  form.reset();

});

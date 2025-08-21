// portfolio.js

// 1. Console greeting
console.log("Welcome to Fortunato Fernando's Portfolio!");

// 2. Highlight nav link when clicked
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
  link.addEventListener('click', function() {
    navLinks.forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});

// 3. Change About section background when clicking the photo
const aboutImage = document.querySelector('#about img');
const aboutSection = document.getElementById('about');

if (aboutImage) {
  aboutImage.addEventListener('click', () => {
    aboutSection.style.backgroundColor = '#e0f7fa';
    alert("Hello! Thanks for visiting my portfolio.");
  });
}

// 4. Smooth scroll to sections
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    targetSection.scrollIntoView({ behavior: 'smooth' });
  });
});


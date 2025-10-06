// index.js - Navbar hover logic for About Us and Contact Us

document.addEventListener('DOMContentLoaded', function() {
  // Show/hide About Us hover content
  const aboutLink = document.getElementById('about-link');
  const aboutHover = document.getElementById('about-hover');
  if (aboutLink && aboutHover) {
    aboutLink.addEventListener('mouseenter', () => aboutHover.style.display = 'block');
    aboutLink.addEventListener('mouseleave', () => aboutHover.style.display = 'none');
    aboutHover.addEventListener('mouseenter', () => aboutHover.style.display = 'block');
    aboutHover.addEventListener('mouseleave', () => aboutHover.style.display = 'none');
  }
  // Show/hide Contact Us hover content
  const contactLink = document.getElementById('contact-link');
  const contactHover = document.getElementById('contact-hover');
  if (contactLink && contactHover) {
    contactLink.addEventListener('mouseenter', () => contactHover.style.display = 'block');
    contactLink.addEventListener('mouseleave', () => contactHover.style.display = 'none');
    contactHover.addEventListener('mouseenter', () => contactHover.style.display = 'block');
    contactHover.addEventListener('mouseleave', () => contactHover.style.display = 'none');
  }
});

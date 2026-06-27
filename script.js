const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.navlinks');

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

document.getElementById('year').textContent = new Date().getFullYear();

const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.navlinks');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => navLinks.classList.toggle('active'));
}
document.querySelectorAll('.navlinks a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('active'));
});
document.getElementById('year').textContent = new Date().getFullYear();

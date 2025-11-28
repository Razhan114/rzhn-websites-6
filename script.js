document.addEventListener('DOMContentLoaded', () => {
const loader = document.querySelector('.loader');
setTimeout(() => loader.style.display = 'none', 1000);

const modeToggle = document.getElementById('mode-toggle');
modeToggle.addEventListener('click', () => {
document.body.classList.toggle('dark-mode');
});

window.openModal = (title) => {
document.getElementById('modal').style.display = 'flex';
document.getElementById('modal-title').textContent = title;
};
window.closeModal = () => {
document.getElementById('modal').style.display = 'none';
};

const track = document.querySelector('.carousel-track');
const items = document.querySelectorAll('.carousel-item');
let index = 0;
document.querySelector('.next').addEventListener('click', () => {
index = (index + 1) % items.length;
track.style.transform = `translateX(-${index * 100}%)`;
});
document.querySelector('.prev').addEventListener('click', () => {
index = (index - 1 + items.length) % items.length;
track.style.transform = `translateX(-${index * 100}%)`;
});

const form = document.getElementById('contact-form');
if(form){
form.addEventListener('submit', e => {
e.preventDefault();
document.getElementById('form-status').textContent = 'Message sent successfully!';
form.reset();
});
}

// GSAP animations
gsap.from('.hero h1', {opacity:0, y:-50, duration:1});
gsap.from('.hero p', {opacity:0, y:50, duration:1, delay:0.5});
});

const navbar = document.getElementById('navbar');
let lastScroll = 0;

// Dynamic navbar height
function getNavOffset() {
  return navbar ? navbar.offsetHeight : 0;
}

// Smooth scroll
if (navbar) {
  navbar.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link || !link.hash) return;

    e.preventDefault();
    const target = document.querySelector(link.hash);
    if (!target) return;

    const y = target.getBoundingClientRect().top + window.scrollY - getNavOffset();
    window.scrollTo({ top: y, behavior: 'smooth' });
  });
}

// Scroll behavior
window.addEventListener('scroll', () => {
  const current = window.scrollY;

  if (navbar) {
    navbar.classList.toggle('scrolled', current > 150);
    if (current > lastScroll && current > 300) navbar.classList.add('hide');
    else navbar.classList.remove('hide');
  }
  lastScroll = current;

  highlightSection();
  toggleTopButton();
});

// Highlight active section
const sections = document.querySelectorAll('section, header');
const navLinks = document.querySelectorAll('#navbar a');

function highlightSection() {
  let index = sections.length;
  while (--index && window.scrollY + getNavOffset() + 50 < sections[index].offsetTop) {}

  const id = sections[index]?.id;
  if (!id) return;

  navLinks.forEach(link => {
    if (link.getAttribute('href') === `#${id}`) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Scroll to top button
const topBtn = document.createElement('button');
topBtn.textContent = '↑';
topBtn.id = 'topBtn';
document.body.appendChild(topBtn);

topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function toggleTopButton() {
  topBtn.style.display = window.scrollY > 400 ? 'block' : 'none';
}

// Fade-in animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.15 });

sections.forEach(sec => observer.observe(sec));

// Ripple effect
document.addEventListener('click', e => {
  const btn = e.target.closest('.btn');
  if (!btn) return;

  const rect = btn.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.left = (e.clientX - rect.left) + 'px';
  ripple.style.top = (e.clientY - rect.top) + 'px';

  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
});

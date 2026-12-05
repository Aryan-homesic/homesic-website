const header = document.getElementById('siteHeader');
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const dialog = document.getElementById('tokenDialog');
const dialogClose = document.getElementById('dialogClose');
const tokenForm = document.getElementById('tokenForm');
const tokenError = document.getElementById('tokenError');
const tokenSuccess = document.getElementById('tokenSuccess');
const toast = document.getElementById('toast');
let toastTimer;
const TOKEN_AMOUNT = '₹10,000';
document.querySelectorAll('[data-token-amount]').forEach(el => el.textContent = TOKEN_AMOUNT);

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('on'), 2600);
}

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

function closeMenu() {
  mobileMenu.hidden = true;
  menuBtn.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.setAttribute('aria-label', 'Open menu');
  document.body.style.overflow = '';
}
function openMenu() {
  mobileMenu.hidden = false;
  menuBtn.classList.add('open');
  menuBtn.setAttribute('aria-expanded', 'true');
  menuBtn.setAttribute('aria-label', 'Close menu');
  document.body.style.overflow = 'hidden';
}
menuBtn.addEventListener('click', () => mobileMenu.hidden ? openMenu() : closeMenu());
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !mobileMenu.hidden) closeMenu();
});

function openToken() {
  tokenForm.hidden = false;
  tokenSuccess.hidden = true;
  tokenError.textContent = '';
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('tokenName').focus(), 80);
}
function closeToken() {
  if (typeof dialog.close === 'function') dialog.close();
  else dialog.removeAttribute('open');
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-open-token]').forEach(btn => btn.addEventListener('click', openToken));
dialogClose.addEventListener('click', closeToken);
dialog.addEventListener('click', e => {
  if (e.target === dialog) closeToken();
});

tokenForm.addEventListener('submit', e => {
  e.preventDefault();
  tokenError.textContent = '';
  const name = document.getElementById('tokenName');
  const phone = document.getElementById('tokenPhone');
  const city = document.getElementById('tokenCity');
  if (!name.value.trim()) {
    tokenError.textContent = 'Please add your name.';
    name.focus();
    return;
  }
  if (phone.value.replace(/\D/g, '').length < 10) {
    tokenError.textContent = 'Please add a phone number with at least 10 digits.';
    phone.focus();
    return;
  }
  if (!city.value) {
    tokenError.textContent = 'Please choose a city.';
    city.focus();
    return;
  }
  tokenForm.hidden = true;
  tokenSuccess.hidden = false;
  showToast('Token request saved for this preview.');
});


const contactForm = document.getElementById('contactForm');
const contactError = document.getElementById('contactError');
const contactSuccess = document.getElementById('contactSuccess');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    contactError.textContent = '';
    const name = document.getElementById('cName');
    const phone = document.getElementById('cPhone');
    const city = document.getElementById('cCity');
    if (!name.value.trim()) { contactError.textContent = 'Please add your name.'; name.focus(); return; }
    if (phone.value.replace(/\D/g, '').length < 10) { contactError.textContent = 'Please add a phone number with at least 10 digits.'; phone.focus(); return; }
    if (!city.value) { contactError.textContent = 'Please choose a city.'; city.focus(); return; }
    contactForm.hidden = true;
    contactSuccess.hidden = false;
    showToast('Enquiry saved for this preview.');
  });
  contactForm.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('input', () => { contactError.textContent = ''; });
  });
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const id = link.getAttribute('href');
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
    history.replaceState(null, '', id);
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

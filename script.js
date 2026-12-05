const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open menu');
}));
document.querySelectorAll('[data-service]').forEach(a => a.addEventListener('click', () => {
  document.querySelector('#service-select').value = a.dataset.service;
}));
document.querySelector('#year').textContent = new Date().getFullYear();
// Submit through FormSubmit AJAX and report the actual provider response.
const form = document.querySelector('#enquiry-form');
const formStatus = document.querySelector('#form-status');
const submitButton = form.querySelector('button[type="submit"]');
const dialog = document.querySelector('#enquiry-dialog');
const fileMessage = 'Open the website using Live Server (http://localhost or http://127.0.0.1), then try again. Enquiries cannot be sent from a file:// address.';
function reportResult(ok, title, message) {
  formStatus.hidden = false;
  formStatus.textContent = message;
  dialog.dataset.result = ok ? 'success' : 'error';
  document.querySelector('#enquiry-dialog-icon').textContent = ok ? '✓' : '!';
  document.querySelector('#enquiry-dialog-title').textContent = title;
  document.querySelector('#enquiry-dialog-message').textContent = message;
  if (!dialog.open) dialog.showModal();
}
document.querySelector('#enquiry-dialog-close').addEventListener('click', () => dialog.close());
if (location.protocol === 'file:') {
  formStatus.hidden = false;
  formStatus.textContent = fileMessage;
}
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (location.protocol === 'file:') {
    reportResult(false, 'Enquiry not sent', fileMessage);
    return;
  }
  if (submitButton.disabled) return;
  const original = submitButton.innerHTML;
  submitButton.disabled = true;
  submitButton.textContent = 'Sending enquiry…';
  formStatus.hidden = false;
  formStatus.textContent = 'Sending your enquiry…';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch('https://formsubmit.co/ajax/melvuohr@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
      signal: controller.signal
    });
    const result = await response.json();
    const message = typeof result.message === 'string' ? result.message : '';
    if (/activat|confirm.*email|verif.*email/i.test(message)) {
      reportResult(false, 'Email activation required', 'The enquiry service requires activation. MELVUO must check its inbox for the FormSubmit activation email, then try again.');
    } else if (response.ok && (result.success === true || result.success === 'true')) {
      form.reset();
      reportResult(true, 'Enquiry submitted!', 'Thank you for contacting MELVUO. Your enquiry was accepted by our submission service. We look forward to speaking with you.');
    } else {
      reportResult(false, 'Enquiry not sent', message || 'The submission service rejected your enquiry. Please try again or email melvuohr@gmail.com.');
    }
  } catch (error) {
    reportResult(false, 'Delivery could not be confirmed', 'We could not confirm your submission. Your details are still here. Please check your internet connection or email melvuohr@gmail.com directly.');
  } finally {
    clearTimeout(timeout);
    submitButton.disabled = false;
    submitButton.innerHTML = original;
  }
});

// Progressive motion: skip animations for visitors who prefer reduced motion.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const progress = document.querySelector('.scroll-progress');
let revealObserver;
function enableMotion() {
  document.documentElement.classList.toggle('motion-ready', !motionPreference.matches);
  if (revealObserver) revealObserver.disconnect();
  document.querySelectorAll('.reveal-pending,.reveal-visible').forEach(el=>el.classList.remove('reveal-pending','reveal-visible'));
  if (motionPreference.matches || !('IntersectionObserver' in window)) return;
  revealObserver = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('reveal-pending');
      entry.target.classList.add('reveal-visible');
      revealObserver.unobserve(entry.target);
    });
  },{threshold:0.08});
  document.querySelectorAll('.section-intro, .services-grid .service, .work-item, .about-graphic, .about-copy, .steps article, .faq > div:first-child, .faq-items details, .contact-inner > div, #enquiry-form').forEach(el=>{
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    const i = Array.from(el.parentElement.children).indexOf(el);
    el.style.setProperty('--reveal-delay',Math.min(i*65,195)+'ms');
    el.classList.add('reveal-pending');
    revealObserver.observe(el);
  });
}
enableMotion();
motionPreference.addEventListener('change',enableMotion);
let scrollQueued=false;
function updateScrollProgress(){
  const total=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.transform=`scaleX(${total>0?Math.min(1,Math.max(0,window.scrollY/total)):0})`;
  scrollQueued=false;
}
window.addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateScrollProgress);}},{passive:true});
window.addEventListener('resize',updateScrollProgress);updateScrollProgress();
// Close the mobile navigation with Escape as well as link selection.
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');menu.focus();}});

document.documentElement.classList.add('js-enabled');
const arrival = document.querySelector('#arrival');
const enterSite = document.querySelector('#enter-site');
const arrivalMotion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let arrivalTimer;
function leaveArrival() {
  if (!arrival || arrival.classList.contains('is-leaving') || arrival.classList.contains('is-gone')) return;
  clearTimeout(arrivalTimer);
  arrival.classList.add('is-leaving');
  document.body.classList.remove('intro-locked');
  window.setTimeout(() => {
    arrival.classList.add('is-gone');
    arrival.setAttribute('aria-hidden', 'true');
  }, 720);
}
if (arrival && (!arrivalMotion || window.location.hash)) {
  arrival.classList.add('is-gone');
  arrival.setAttribute('aria-hidden', 'true');
} else if (arrival) {
  document.body.classList.add('intro-locked');
  arrivalTimer = window.setTimeout(leaveArrival, 3600);
  enterSite?.addEventListener('click', leaveArrival);
  arrival.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const x = event.clientX / innerWidth;
    const y = event.clientY / innerHeight;
    arrival.style.setProperty('--text-drift-x', `${((.5 - x) * 12).toFixed(1)}px`);
    arrival.style.setProperty('--text-drift-y', `${((.5 - y) * 8).toFixed(1)}px`);
    arrival.style.setProperty('--tilt-x', `${((.5 - x) * 2.4).toFixed(2)}deg`);
    arrival.style.setProperty('--tilt-y', `${((y - .5) * 1.8).toFixed(2)}deg`);
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !arrival.classList.contains('is-gone')) leaveArrival();
  });
}

const heroRunway = document.querySelector('.hero-runway');
const heroStage = document.querySelector('.hero');
const heroContent = heroStage.querySelector('.hero-stage');
const heroTitle = document.querySelector('.hero-title');
const heroFigures = [...document.querySelectorAll('.hero-contact-sheet figure')];
const studio = document.querySelector('#studio');
const studioStage = document.querySelector('.story-stage');
const workTrack = document.querySelector('.work-track');
const workStage = document.querySelector('.work-stage');
const workGrid = document.querySelector('.work-stage .archive-grid');
const archiveCards = [...document.querySelectorAll('.archive-card')];
let sceneFrame = 0;
function clamp(value, min = 0, max = 1) { return Math.max(min, Math.min(max, value)); }
function updateScrollScenes() {
  sceneFrame = 0;
  const desktop = innerWidth > 640;
  if (desktop) {
    const heroRange = heroRunway.offsetHeight - innerHeight;
    const heroProgress = clamp((scrollY - heroRunway.offsetTop) / Math.max(1, heroRange));
    const darkProgress = clamp((heroProgress - .62) / .13);
    heroStage.style.setProperty('--hero-dark', darkProgress.toFixed(3));
    heroContent.classList.toggle('is-dark', heroProgress > .685);
    heroTitle.style.transform = `translate3d(0,${-heroProgress * 122}px,0) scale(${1 - heroProgress * .42}) rotate(${-heroProgress * 2.5}deg)`;
    heroTitle.style.opacity = String(1 - clamp((heroProgress - .86) / .14));
    heroTitle.style.color = heroProgress > .685 ? '#eeece4' : '#171512';
    const spread = heroProgress * Math.min(innerWidth * .045, 58);
    heroFigures.forEach((figure, index) => {
      const offset = index - (heroFigures.length - 1) / 2;
      const baseRotation = [-7, 3, -2, 5][index] || 0;
      figure.style.transform = `translate3d(${offset * spread}px,${-heroProgress * 44}px,0) rotate(${baseRotation + offset * heroProgress * 3}deg) scale(${1 + heroProgress * .1})`;
    });
    const cap = document.querySelector('.capabilities');
    const capProgress = clamp((innerHeight * .88 - cap.getBoundingClientRect().top) / (innerHeight * .7));
    cap.style.setProperty('--chapter-reveal', capProgress.toFixed(3));
    cap.style.setProperty('--chapter-rise', `${(1 - capProgress) * 54}px`);
    const approach = document.querySelector('.approach');
    const approachProgress = clamp((innerHeight * .9 - approach.getBoundingClientRect().top) / (innerHeight * .78));
    approach.style.setProperty('--approach-progress', approachProgress.toFixed(3));
    const contact = document.querySelector('.contact');
    const contactProgress = clamp((innerHeight * .94 - contact.getBoundingClientRect().top) / (innerHeight * .68));
    contact.style.setProperty('--contact-progress', contactProgress.toFixed(3));
    contact.style.setProperty('--contact-x', `${25 + contactProgress * 52}%`);
    contact.style.setProperty('--contact-y', `${74 - contactProgress * 38}%`);
    contact.style.setProperty('--contact-glow', `${.9 + contactProgress * .35}`);    const workRange = workTrack.offsetHeight - innerHeight;
    const workProgress = clamp((scrollY - workTrack.offsetTop) / Math.max(1, workRange));
    const maxGalleryShift = Math.max(0, workGrid.scrollWidth - workStage.clientWidth + innerWidth * .08);
    workGrid.style.setProperty('--gallery-x', `${-maxGalleryShift * workProgress}px`);
    const center = innerWidth / 2;
    archiveCards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const delta = rect.left + rect.width / 2 - center;
      const distance = Math.abs(delta) / center;
      card.classList.toggle('is-focused', distance < .7);
      card.style.setProperty('--card-scale', String(1 - clamp(distance, 0, 1) * .11));
      card.style.setProperty('--card-tilt', `${clamp(delta / center, -1, 1) * -2.5}deg`);
    });
    const activeDark = [...document.querySelectorAll('.dark-section')].some(section => {
      const rect = section.getBoundingClientRect();
      return rect.top < innerHeight * .35 && rect.bottom > innerHeight * .35;
    });
    document.body.classList.toggle('dark-nav', activeDark);
  }
  const studioRect = studio.getBoundingClientRect();
  const studioProgress = clamp((innerHeight * .92 - studioRect.top) / (innerHeight * .72));
  studioStage.style.setProperty('--studio-reveal', studioProgress.toFixed(3));
  archiveCards.forEach(card => {
    const rect = card.getBoundingClientRect();
    const distance = (rect.top + rect.height / 2 - innerHeight / 2) / innerHeight;
    card.style.setProperty('--archive-drift', `${clamp(distance, -1, 1) * -18}px`);
  });
}
window.addEventListener('scroll', () => {
  if (!sceneFrame) sceneFrame = requestAnimationFrame(updateScrollScenes);
}, { passive: true });
window.addEventListener('resize', updateScrollScenes, { passive: true });
updateScrollScenes();






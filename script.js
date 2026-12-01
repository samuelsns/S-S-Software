document.querySelectorAll('[data-answer]').forEach(button=>button.addEventListener('click',()=>{document.getElementById('demo-answer').textContent=button.dataset.answer;document.querySelectorAll('[data-answer]').forEach(other=>other.setAttribute('aria-pressed',String(other===button)))}));document.getElementById('year').textContent=new Date().getFullYear();

const cases={support:['Help customers find their next step.','Explore a conversational assistant that answers common questions and guides customers toward the information or team they need.','Dialogflow, chatbots & voice bots'],messages:['Bring the conversation together.','Explore voice, messaging, or video integrations that connect customer communications with your business applications.','Twilio & custom integrations'],process:['Give repetitive work a better path.','Explore a custom application that connects information, reduces manual handoffs, and fits the way your team works.','Node.js & Google Cloud Platform']};
const tabs=[...document.querySelectorAll('[data-case]')];function selectCase(button){tabs.forEach(tab=>{tab.setAttribute('aria-selected',String(tab===button));tab.tabIndex=tab===button?0:-1});const data=cases[button.dataset.case];document.getElementById('case-title').textContent=data[0];document.getElementById('case-description').textContent=data[1];document.getElementById('case-tools').textContent=data[2];document.getElementById('use-case-panel').setAttribute('aria-labelledby',button.id)}tabs.forEach((button,index)=>{button.addEventListener('click',()=>selectCase(button));button.addEventListener('keydown',event=>{let next;if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(index+1)%tabs.length;if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(index+tabs.length-1)%tabs.length;if(event.key==='Home')next=0;if(event.key==='End')next=tabs.length-1;if(next!==undefined){event.preventDefault();selectCase(tabs[next]);tabs[next].focus()}})});

// Progressive enhancement: content remains visible without JavaScript or motion.
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const runningMotion = new Set();
function playMotion(element, frames, options = {}) {
  if (motionPreference.matches || !element.animate) return;
  const animation = element.animate(frames, {
    duration: 650, easing: 'cubic-bezier(.2,.75,.2,1)', ...options
  });
  runningMotion.add(animation);
  animation.finished.catch(() => {}).finally(() => runningMotion.delete(animation));
}
const revealTargets = document.querySelectorAll('.section-intro, .about h2, .about-statement > p, .values article, .offer-grid > a, .service, .approach-layout > div:first-child, .approach-list article, .expertise-grid article, .use-case-menu, #use-case-panel, .faq h2, .faq details, .contact .container, footer');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      const siblings = [...element.parentElement.children];
      const stagger = Math.min(siblings.indexOf(element) % 4, 3) * 65;
      playMotion(element, [{opacity: .2, transform: 'translateY(26px)'}, {opacity: 1, transform: 'translateY(0)'}], {delay: stagger});
      observer.unobserve(element);
    });
  }, {threshold: .12, rootMargin: '0px 0px -24px 0px'});
  revealTargets.forEach(element => observer.observe(element));
  const iconObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      playMotion(entry.target, [{transform: 'rotate(-45deg) scale(.78)'}, {transform: 'rotate(0deg) scale(1)'}], {duration: 800});
      iconObserver.unobserve(entry.target);
    });
  }, {threshold: .6});
  document.querySelectorAll('.offer-symbol svg, .service-icon svg, .value-icon svg, .line-icon svg, .contact-flower svg').forEach(icon => iconObserver.observe(icon));
}
const progress = document.createElement('div');
progress.className = 'scroll-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.append(progress);
let scrollFrame = null;
function updateProgress() {
  scrollFrame = null;
  const range = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0})`;
}
addEventListener('scroll', () => {if (scrollFrame === null) scrollFrame = requestAnimationFrame(updateProgress)}, {passive: true});
addEventListener('resize', updateProgress);
updateProgress();
motionPreference.addEventListener('change', event => {
  if (event.matches) runningMotion.forEach(animation => animation.cancel());
});
// Keep focused controls immediately readable during a reveal.
document.addEventListener('focusin', event => {
  runningMotion.forEach(animation => {
    const target = animation.effect?.target;
    if (target && target.contains(event.target)) animation.finish();
  });
});

const heroMotion = document.querySelector('.hero-copy');
const motionToggle = document.querySelector('.motion-toggle');
motionToggle.addEventListener('click', () => {
 const paused = heroMotion.classList.toggle('motion-paused');
 motionToggle.setAttribute('aria-pressed', String(paused));
 motionToggle.textContent = paused ? 'Play background' : 'Pause background';
});
if ('IntersectionObserver' in window) {
 new IntersectionObserver(entries => {
  heroMotion.classList.toggle('motion-offscreen', !entries[0].isIntersecting);
 }).observe(heroMotion);
}

const footerScene = document.querySelector('.footer-character-scene');
const footerMotionToggle = document.querySelector('.footer-motion-toggle');
footerMotionToggle.addEventListener('click', () => {
 const paused = footerScene.classList.toggle('characters-paused');
 footerMotionToggle.setAttribute('aria-pressed', String(paused));
 footerMotionToggle.textContent = paused ? 'Play characters' : 'Pause characters';
});
if ('IntersectionObserver' in window) {
 new IntersectionObserver(entries => footerScene.classList.toggle('characters-offscreen', !entries[0].isIntersecting)).observe(footerScene);
}

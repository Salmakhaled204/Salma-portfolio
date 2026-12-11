const grid=document.querySelector('#projectGrid');
const filters=document.querySelectorAll('.filter');
const projects=window.PORTFOLIO_PROJECTS||[];
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let featuredOn=true;
function card(p){
  const detail=`<a class="case-link" href="project.html?id=${encodeURIComponent(p.number)}" aria-label="Explore case study for ${escapeHTML(p.title)}">Explore case study <span aria-hidden="true">↗</span></a>`;
  const link=p.link?`<a class="project-link" href="${escapeHTML(p.link)}" target="_blank" rel="noopener noreferrer" aria-label="View ${escapeHTML(p.title)} source code">View code <span aria-hidden="true">↗</span></a>`:`<span class="project-no-link">${escapeHTML(p.status)}</span>`;
  const media=p.image?`<img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.imageAlt||p.title)}" loading="lazy" />`:`<span class="project-graphic">${escapeHTML(p.graphic).replace(/\n/g,'<br>')}</span>`;
  const metrics=(p.metrics||[]).length?`<div class="metric-row">${p.metrics.map(m=>`<span class="metric">${escapeHTML(m)}</span>`).join('')}</div>`:'';
  const art=p.compact?'':`<div class="project-art art-${escapeHTML(p.visual)}">${media}<div class="project-art-overlay"></div><div class="project-art-meta"><span class="art-index">${escapeHTML(p.number)} / ${escapeHTML(p.categoryLabel)}</span><span class="art-corner">✳</span></div></div>`;
  const cls='project-card'+(p.featured&&featuredOn?' featured':'')+(p.compact?' compact':'');
  return `<article class="${cls}">${art}<div class="project-body"><div class="project-meta"><span>${escapeHTML(p.categoryLabel)}</span><span>${escapeHTML(p.year)}</span></div><h3>${escapeHTML(p.title)}</h3><p class="project-subtitle">${escapeHTML(p.subtitle)}</p>${metrics}<p class="project-description">${escapeHTML(p.summary||p.description)}</p><div class="tech-tags">${p.technologies.map(t=>`<span>${escapeHTML(t)}</span>`).join('')}</div><div class="project-bottom">${detail}${link}</div></div></article>`
}
function render(filter='all'){
  const shown=projects.filter(p=>filter==='all'||p.category.includes(filter));
  featuredOn=filter==='all';
  grid.innerHTML=shown.map(card).join('');
  document.getElementById('projectTotal').textContent=`${String(shown.length).padStart(2,'0')} PROJECT${shown.length===1?'':'S'}`;
  const counter=document.querySelector('.filter-counter');
  if(counter) counter.textContent=String(projects.length).padStart(2,'0');
}
filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn))});render(btn.dataset.filter)}));
render();
const toggle=document.getElementById('menuToggle'),nav=document.getElementById('navLinks');
if(toggle&&nav){toggle.addEventListener('click',()=>{let o=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(o));toggle.setAttribute('aria-label',o?'Close navigation':'Open navigation')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}))}
if(window.matchMedia('(pointer: fine)').matches){document.addEventListener('pointermove',e=>{let g=document.querySelector('.cursor-glow');if(g){g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'}},{passive:true})}
const observer='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}}),{threshold:.08}):null;
if(observer)document.querySelectorAll('.project-card,.skill-card,.timeline-row').forEach(el=>observer.observe(el));

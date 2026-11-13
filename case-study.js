const qs = new URLSearchParams(location.search);
const id = qs.get('id');
const projects = window.PORTFOLIO_PROJECTS || [];
const project = projects.find(x => x.number === id);
const cases = window.PROJECT_CASE_STUDIES || [];
const detail = project ? cases.find(x => x.slug === project.slug) : null;
const el = document.getElementById('caseContent');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

if (!project || !detail) {
  el.innerHTML = '<section class="case-error"><h1>Project not found</h1><p>Please return to the portfolio.</p><a class="case-link" href="index.html#projects">View all projects →</a></section>';
} else {
  document.title = `${project.title} — Case Study | Salma Khaled`;
  const nodes = detail.workflow.map((v, i) => `<li class="flow-step"><span class="flow-index">${String(i + 1).padStart(2, '0')}</span><span>${esc(v)}</span></li>`).join('');
  const currentIndex = projects.findIndex(p => p.number === id);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const heroMedia = `<figure class="case-media-card"><img src="${esc(project.image)}" alt="${esc(project.imageAlt || project.title)}" /><figcaption>${esc(detail.imageCaption || 'Project visual.')}</figcaption></figure>`;

  el.innerHTML = `
    <div class="case-breadcrumb"><a href="index.html#projects">PROJECTS</a><span>/</span>${esc(project.categoryLabel)}</div>
    <section class="case-hero">
      <div>
        <p class="eyebrow">CASE STUDY ${esc(project.number)} / ${String(projects.length).padStart(2, '0')} · ${esc(project.year)}</p>
        <h1>${esc(project.title)}<span class="title-period">.</span></h1>
        <p class="case-lead">${esc(detail.challenge)}</p>
        <div class="case-taglist">${project.technologies.map(t => `<span>${esc(t)}</span>`).join('')}</div>
        <p class="case-status">${esc(project.status)}</p>
      </div>
      ${heroMedia}
    </section>

    <div class="case-main">
      <section class="case-panel">
        <p class="case-section-number">01 / THE CHALLENGE</p>
        <h2>What was the problem?</h2>
        <p>${esc(detail.context)}</p>
      </section>

      <section class="case-panel">
        <p class="case-section-number">02 / MY WORK</p>
        <h2>What I worked on</h2>
        <ul class="case-bullets">${detail.contribution.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      </section>

      <section class="case-panel case-wide">
        <p class="case-section-number">03 / TECHNICAL APPROACH</p>
        <div class="case-panel-heading">
          <div>
            <h2>How the pieces fit together</h2>
            <p>A high-level explanation of the workflow behind the project.</p>
          </div>
          <span class="diagram-label">WORKFLOW</span>
        </div>
        <ol class="workflow">${nodes}</ol>
      </section>

      <section class="case-panel">
        <p class="case-section-number">04 / EVIDENCE</p>
        <h2>What can be checked?</h2>
        <p>${esc(detail.evidence)}</p>
        ${detail.links.length
          ? `<div class="case-evidence-links">${detail.links.map(([name, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} ↗</a>`).join('')}</div>`
          : '<span class="evidence-pending">No public source/demo link currently verified</span>'}
      </section>

      <section class="case-panel">
        <p class="case-section-number">05 / REFLECTION</p>
        <h2>What this demonstrates</h2>
        <p>${esc(detail.takeaway)}</p>
        <h3>What I would improve next</h3>
        <p>${esc(detail.next)}</p>
      </section>
    </div>

    <aside class="case-integrity"><span>✳ SOURCE NOTE</span><p>${esc(detail.note)}</p></aside>
    <nav class="case-bottom-nav"><a href="index.html#projects">← Back to projects</a><a href="project.html?id=${esc(nextProject.number)}">Next project →</a></nav>
  `;
}

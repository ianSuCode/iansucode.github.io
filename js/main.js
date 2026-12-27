import { additions, education, experiences, liveDemos, profile, skills, sourceCode, works } from './data.js';

// Escapes text before it goes into HTML, so content can never break the markup.
const esc = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const asset = (src) => `./assets/${src}`;

const photo = ({ src, alt, small }) => `
  <button type="button" class="shot${small ? ' shot--small' : ''}" data-zoom="${esc(asset(src))}" data-alt="${esc(alt)}" aria-label="Enlarge: ${esc(alt)}">
    <img src="${esc(asset(src))}" alt="${esc(alt)}" loading="lazy" decoding="async" />
  </button>`;

const external = (href, text) => `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`;

function renderProfile() {
  document.querySelector('[data-slot="name"]').innerHTML =
    `${esc(profile.name)} <span class="hero__en">${esc(profile.englishName)}</span>`;
  document.querySelector('[data-slot="title"]').textContent = profile.title;
  document.querySelector('[data-slot="summary"]').textContent = profile.summary;
  const icon = (path) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true" class="icon"><path d="${path}" /></svg>`;
  const ICONS = {
    mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
    web: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21M12 3C9.5 5.6 8.2 8.6 8.2 12s1.3 6.4 3.8 9',
    code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
    pin: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  };
  document.querySelector('[data-slot="contacts"]').innerHTML = `
    <li>${icon(ICONS.mail)}<a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a></li>
    <li>${icon(ICONS.web)}<a href="${esc(profile.website)}">${esc(profile.website.replace('https://', ''))}</a></li>
    <li>${icon(ICONS.code)}${external(profile.github, profile.github.replace('https://', ''))}</li>
    <li>${icon(ICONS.pin)}<span>${esc(profile.location)}</span></li>`;
}

function renderSkills() {
  document.querySelector('[data-slot="skills"]').innerHTML = skills
    .map(
      (s) => `
      <li class="skill">
        <div class="skill__row"><span>${esc(s.name)}</span><span class="skill__value">${s.value}</span></div>
        <div class="skill__bar" role="meter" aria-label="${esc(s.name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s.value}">
          <span style="--value:${s.value}%"></span>
        </div>
        ${s.note ? `<small class="skill__note">${esc(s.note)}</small>` : ''}
      </li>`,
    )
    .join('');
}

function renderExperiences() {
  document.querySelector('[data-slot="experiences"]').innerHTML = experiences
    .map(
      (job) => `
      <article class="job">
        <header class="job__head">
          <h3>${esc(job.company)}</h3>
          <span class="job__period">${esc(job.period)}</span>
        </header>
        <ul class="job__list">
          ${job.contents
            .map((item) => {
              if (typeof item === 'string') return `<li>${esc(item)}</li>`;
              const name = item.work ? `<a href="#work-${esc(item.work)}">${esc(item.name)}</a>` : esc(item.name);
              return `<li>${name} <span class="tag">${esc(item.skills)}</span></li>`;
            })
            .join('')}
        </ul>
      </article>`,
    )
    .join('');
}

function renderWorks() {
  document.querySelector('[data-slot="works"]').innerHTML = works
    .map(
      (w) => `
      <article class="card" id="work-${esc(w.id)}">
        <h3 class="card__title">${esc(w.name)}</h3>
        <div class="gallery">${w.photos.map(photo).join('')}</div>
        <div class="card__body">
          ${w.descriptions.map((d) => `<p>${esc(d)}</p>`).join('')}
          <ul class="stack">${w.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        </div>
      </article>`,
    )
    .join('');
}

function renderDemos() {
  document.querySelector('[data-slot="demos"]').innerHTML = liveDemos
    .map(
      (d) => `
      <a class="demo" href="${esc(d.link)}">
        <span class="demo__name">${esc(d.name)} <span aria-hidden="true">→</span></span>
        <span class="demo__desc">${esc(d.description)}</span>
        <span class="tag">${esc(d.stack)}</span>
      </a>`,
    )
    .join('');
}

function renderSource() {
  document.querySelector('[data-slot="source"]').innerHTML = sourceCode
    .map((repo) => {
      const body = repo.groups
        ? repo.groups
            .map(
              (g) => `
              <h4 class="repo__group">${esc(g.label)}</h4>
              <ul class="repo__list">
                ${g.items
                  .map(
                    (i) => `
                    <li>
                      ${external(i.link, i.name)} <span class="repo__features">${esc(i.features)}</span>
                      ${i.photo ? `<div class="gallery gallery--single">${photo(i.photo)}</div>` : ''}
                    </li>`,
                  )
                  .join('')}
              </ul>`,
            )
            .join('')
        : `<p>${external(repo.link, 'GitHub')}: ${esc(repo.description)}</p>
           <div class="gallery">${repo.photos.map(photo).join('')}</div>`;
      return `
        <article class="card">
          <h3 class="card__title">${esc(repo.name)}</h3>
          <div class="card__body">${body}${repo.footer ? `<p class="repo__footer">${esc(repo.footer)}</p>` : ''}</div>
        </article>`;
    })
    .join('');
}

function renderTimeline(slot, rows) {
  document.querySelector(`[data-slot="${slot}"]`).innerHTML = rows
    .map((r) => `<li><span class="job__period">${esc(r.period)}</span> ${esc(r.text)}</li>`)
    .join('');
}

// One <dialog> shows any screenshot full size; Esc or a click outside closes it.
function setupLightbox() {
  const dialog = document.getElementById('lightbox');
  const img = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-zoom]');
    if (!trigger) return;
    img.src = trigger.dataset.zoom;
    img.alt = trigger.dataset.alt;
    caption.textContent = trigger.dataset.alt;
    dialog.showModal();
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target.closest('[data-close]')) dialog.close();
  });
  dialog.addEventListener('close', () => img.removeAttribute('src'));
}

// Highlights the nav link of the section in view.
function setupNav() {
  const links = [...document.querySelectorAll('.nav a[href^="#"]')];
  const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.removeAttribute('aria-current'));
        byId.get(entry.target.id)?.setAttribute('aria-current', 'true');
      });
    },
    { rootMargin: '-40% 0px -55% 0px' },
  );
  byId.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}

renderProfile();
renderSkills();
renderExperiences();
renderWorks();
renderDemos();
renderSource();
renderTimeline('education', education);
renderTimeline('additions', additions);
setupLightbox();
setupNav();
document.querySelector('[data-slot="year"]').textContent = new Date().getFullYear();

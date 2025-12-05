/* script.js
   Complete front-end only app for "Meet the Gensyn team"
   - Replace placeholder images by setting `photo` property in the team data to a URL.
   - Works with local files and deploys easily to GitHub Pages / Netlify.
*/

const teamData = [
  {
    name: "Ben Fielding",
    handle: "@fenbielding",
    role: "Founder",
    title: "Co-founder of Gensyn",
    bio: `<p>Co-founder of Gensyn. Holds a PhD and BSc (First-class) in Computer Science from Northumbria University.</p>
          <p>Previously: Machine Learning Consultant at Ricochet AI; Co-founder & CEO of Fair Custodian; Director at Research Analytics; Entrepreneur First LD14 cohort.</p>`,
    photo: "", // add a public URL to replace placeholder
    socials: { twitter: "@fenbielding" }
  },
  {
    name: "Harry Grieve",
    handle: "@_grieve",
    role: "Founder",
    title: "Co-founder of Gensyn",
    bio: `<p>Co-founder of Gensyn. Data scientist and entrepreneur.</p>
          <p>Education: Master of Public Affairs – Brown University; MA in Economics & Finance – University of Aberdeen.</p>
          <p>Previously: Director of Data Research at Cytora; Co-founded a skincare tech startup; Data science consultant & researcher; Former analyst at Kames Capital. Holds certifications in agile, data, and governance.</p>`,
    photo: "",
    socials: { twitter: "@_grieve" }
  },
  {
    name: "Diogo Ortega",
    handle: "@diogortega",
    role: "Engineering",
    title: "Product Manager at Gensyn",
    bio: `<p>Product Manager at Gensyn. Formerly Staff Product Manager at NEAR Protocol & Pagoda; NFT Product Lead for Coinbase Wallet.</p>`,
    photo: "",
    socials: { twitter: "@diogortega" }
  },
  {
    name: "Derek Jedamski",
    handle: "@_jedamski",
    role: "Engineering",
    title: "Engineering Manager, Machine Learning",
    bio: `<p>Engineering Manager, Machine Learning at Gensyn. Shares job openings and ML engineering updates.</p>`,
    photo: "",
    socials: { twitter: "@_jedamski" }
  },
  {
    name: "Steve Glasper",
    handle: "@SteveGlasper",
    role: "Marketing",
    title: "Brand Lead",
    bio: `<p>Brand Lead at Gensyn. 20+ years experience in product, brand & innovation strategy across retail, leisure & property sectors.</p>`,
    photo: "",
    socials: { twitter: "@SteveGlasper" }
  },
  {
    name: "Austin Virts",
    handle: "@austinvirts",
    role: "Marketing",
    title: "Marketing & Growth Lead",
    bio: `<p>Marketing & Growth Lead at Gensyn. Previously Head of Marketing at Solana; Director of Ecosystem at Aptos.</p>`,
    photo: "",
    socials: { twitter: "@austinvirts" }
  },
  {
    name: "Jeff Amico",
    handle: "@_jamico",
    role: "Operations",
    title: "COO / Head of Network Operations",
    bio: `<p>Chief Operating Officer / Head of Network Operations at Gensyn. Helps run the testnet. Former Partner at a16z (Andreessen Horowitz).</p>`,
    photo: "",
    socials: { twitter: "@_jamico" }
  },
  {
    name: "António Gonçalves",
    handle: "@antonioshrugged",
    role: "Engineering",
    title: "Smart Contracts",
    bio: `<p>Works on Smart Contracts at GensynAI.</p>`,
    photo: "",
    socials: { twitter: "@antonioshrugged" }
  },
  {
    name: "Jesse Walker",
    handle: "@jdubbnonna",
    role: "Engineering",
    title: "Software Developer",
    bio: `<p>Software developer at Gensyn. Also a great cook 😅</p>`,
    photo: "",
    socials: { twitter: "@jdubbnonna", github: "http://github.com/jdwalkerzhere" }
  },
  {
    name: "Emily Donald",
    handle: "@eaodonald",
    role: "Operations",
    title: "Head of Talent & Recruiting",
    bio: `<p>Head of Talent & Recruiting at Gensyn.</p>`,
    photo: "",
    socials: { twitter: "@eaodonald" }
  },
  {
    name: "Zang",
    handle: "@SplezzzK",
    role: "Research",
    title: "DeFi & Decentralized AI",
    bio: `<p>Works in DeFi, decentralized AI & market design at Gensyn. Reportedly pursuing a PhD at the University of Tokyo.</p>`,
    photo: "",
    socials: { twitter: "@SplezzzK" }
  },
  {
    name: "Gabriel P. Andrade",
    handle: "@gab_p_andrade",
    role: "Research",
    title: "Researcher",
    bio: `<p>Researcher at GensynAI.</p>`,
    photo: "",
    socials: { twitter: "@gab_p_andrade" }
  }
];

// ====== Utilities ======
const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));

function initials(name){
  return name.split(' ').map(n => n[0] || '').slice(0,2).join('').toUpperCase();
}

// Create placeholder SVG data URI using initials (so image can be replaced later easily)
function placeholderSVG(name, role){
  const text = initials(name);
  const roleShort = role || '';
  const bg = encodeURIComponent('#0f1720');
  const accent = encodeURIComponent('#6ee7b7');
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='512' height='512'>
    <defs>
      <linearGradient id='g' x1='0' x2='1' y1='0' y2='1'>
        <stop offset='0' stop-color='${accent}' stop-opacity='0.18'/>
        <stop offset='1' stop-color='${accent}' stop-opacity='0.06'/>
      </linearGradient>
    </defs>
    <rect width='100%' height='100%' fill='${bg}'/>
    <rect width='100%' height='100%' fill='url(#g)'/>
    <text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-size='120' font-family='Inter, Arial' fill='white' opacity='0.96'>${text}</text>
    <text x='50%' y='72%' dominant-baseline='middle' text-anchor='middle' font-size='28' font-family='Inter, Arial' fill='white' opacity='0.5'>${roleShort}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

// sanitize handle to url (strip leading @)
function handleToUrl(handle){
  if(!handle) return null;
  const h = handle.replace(/^@+/, '');
  return `https://twitter.com/${encodeURIComponent(h)}`;
}

// ====== Render functions ======
const teamGrid = $("#team-grid");

function createCard(member){
  const card = document.createElement('article');
  card.className = 'card';
  card.tabIndex = 0;
  card.setAttribute('data-name', member.name.toLowerCase());
  card.setAttribute('data-role', member.role);
  card.innerHTML = `
    <div class="avatar-wrap" aria-hidden="true">
      <img class="avatar" alt="${member.name} avatar" src="${member.photo || placeholderSVG(member.name, member.role)}" />
    </div>
    <div class="card-body">
      <div class="name">${member.name} <span class="muted" style="font-weight:400;font-size:.92rem">• ${member.handle}</span></div>
      <div class="role">${member.role} — <span class="muted">${member.title}</span></div>
      <div class="bio-snippet">${snippetFromBio(member.bio)}</div>
      <div class="socials">
        ${member.socials && member.socials.twitter ? `<a class="social-link" href="${handleToUrl(member.socials.twitter)}" target="_blank" rel="noopener noreferrer">${member.socials.twitter}</a>` : ''}
        ${member.socials && member.socials.github ? `<a class="social-link" href="${member.socials.github}" target="_blank" rel="noopener noreferrer">GitHub</a>` : ''}
      </div>
    </div>
  `;
  // click to open modal
  card.addEventListener('click', () => openModal(member));
  card.addEventListener('keydown', (e) => { if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(member); }});
  return card;
}

function snippetFromBio(bio){
  const text = bio.replace(/<\/?[^>]+(>|$)/g, "");
  return text.length > 120 ? text.slice(0,120).trim() + '…' : text;
}

function renderGrid(list){
  teamGrid.innerHTML = '';
  if(!list.length){
    teamGrid.innerHTML = `<div class="muted" style="padding:28px; background:var(--glass-2); border-radius:12px">No matches found</div>`;
    return;
  }
  const frag = document.createDocumentFragment();
  list.forEach(m => frag.appendChild(createCard(m)));
  teamGrid.appendChild(frag);
  observeReveal();
}

// ===== Modal =====
const modal = $("#modal");
const modalTitle = $("#modal-title");
const modalImg = $("#modal-img");
const modalRole = $("#modal-role");
const modalBio = $("#modal-bio");
const modalLinks = $("#modal-links");
const closeModalBtn = $("#close-modal");
const modalBackdrop = $("#modal-backdrop");

function openModal(member){
  modal.setAttribute('aria-hidden', 'false');
  modal.style.display = 'flex';
  modalTitle.textContent = `${member.name} ${member.handle ? `(${member.handle})` : ''}`;
  modalRole.textContent = `${member.role} — ${member.title || ''}`;
  modalImg.src = member.photo || placeholderSVG(member.name, member.role);
  modalImg.alt = `${member.name} photo`;
  modalBio.innerHTML = member.bio;
  modalLinks.innerHTML = '';
  if(member.socials){
    for(const [k,v] of Object.entries(member.socials)){
      let href = v;
      if(k === 'twitter') href = handleToUrl(v);
      const a = document.createElement('a');
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = k === 'github' ? 'GitHub' : k.charAt(0).toUpperCase() + k.slice(1);
      a.className = 'social-link';
      modalLinks.appendChild(a);
    }
  }
  // focus close button for accessibility
  closeModalBtn.focus();
}

function closeModal(){
  modal.setAttribute('aria-hidden', 'true');
  modal.style.display = 'none';
}

// modal events
closeModalBtn.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape') closeModal();
});

// ===== Search & Filter =====
const searchInput = $("#search");
const filterButtons = $$(".filter-btn");

function applyFilters(){
  const q = searchInput.value.trim().toLowerCase();
  const active = filterButtons.find(b => b.classList.contains('active'));
  const filter = active ? active.dataset.filter : 'all';
  const filtered = teamData.filter(m => {
    const matchesFilter = filter === 'all' ? true : m.role === filter;
    const nameRole = (m.name + ' ' + m.role + ' ' + (m.title || '') + ' ' + (m.handle || '')).toLowerCase();
    const matchesQuery = !q || nameRole.includes(q);
    return matchesFilter && matchesQuery;
  });
  renderGrid(filtered);
}

// filter buttons behavior
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    applyFilters();
  });
});

// search behavior with debounce
function debounce(fn, wait=200){
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(()=>fn(...args), wait); };
}
searchInput.addEventListener('input', debounce(applyFilters, 160));

// ===== Scroll reveal (IntersectionObserver) =====
function observeReveal(){
  const els = Array.from(document.querySelectorAll('.card'));
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(ent => {
      if(ent.isIntersecting){
        ent.target.classList.add('revealed');
        obs.unobserve(ent.target);
      }
    });
  }, {threshold: 0.12});
  els.forEach(el => observer.observe(el));
}

// ===== Mission animation (short animated intro) =====
const missionText = `Gensyn was founded to decentralize and democratize AI compute, making machine learning training cheaper, more accessible, and independent of centralized cloud providers.`;
const missionTarget = document.getElementById('mission-anim');
function typeMission(text, el, speed=6){
  let i=0;
  const out = [];
  function step(){
    i++;
    el.textContent = text.slice(0,i);
    if(i < text.length) requestAnimationFrame(() => setTimeout(step, speed));
  }
  step();
}
typeMission(missionText, missionTarget, 6);

// initial render
renderGrid(teamData);

// set year
document.getElementById('year').textContent = new Date().getFullYear();

// === Extra polish: enable replacing images by dropping files onto a card (dev convenience)
teamGrid.addEventListener('dragover', e => e.preventDefault());
teamGrid.addEventListener('drop', async (e) => {
  // developer convenience for local editing - if you drop an image onto a card it will preview it (no upload)
  e.preventDefault();
  const f = e.dataTransfer.files && e.dataTransfer.files[0];
  if(!f || !f.type.startsWith('image/')) return;
  // find card under cursor
  const el = document.elementFromPoint(e.clientX, e.clientY);
  const card = el && el.closest && el.closest('.card');
  if(!card) return;
  const img = card.querySelector('.avatar');
  const url = URL.createObjectURL(f);
  img.src = url;
  // NOTE: temporary preview only. Replace `photo` property in teamData with a real URL for permanent replacement.
});

// small accessibility: announce results count
searchInput.addEventListener('input', debounce(() => {
  const q = searchInput.value.trim();
  const count = document.querySelectorAll('#team-grid .card').length;
  const live = document.createElement('span');
  live.setAttribute('aria-live','polite');
  live.style.position='absolute';
  live.style.left='-9999px';
  live.textContent = `${count} results${q ? ` for "${q}"` : ''}`;
  document.body.appendChild(live);
  setTimeout(()=>live.remove(), 1200);
}, 240));

'use strict';

const projects = [
  {
    "image": "bids",
    "topics": [
      "analytics",
      "business",
      "kpis"
    ],
    "title": "Business Development Performance Dashboard",
    "org": "ABIS",
    "field": "Power BI",
    "summary": "Independently developed a Power BI dashboard to monitor 1,000+ annual inquiries, bid outcomes, purchase orders and project performance.",
    "question": "Established a management reporting framework to evaluate the bid pipeline, client activity and project performance across Business Development.",
    "work": [
      "Cleaned and standardized the inquiry and purchase order records so the team could compare performance across clients.",
      "Defined award and loss rates using submitted bids as the denominator and calculated the decline rate against total inquiries.",
      "Established 2026 as the baseline year for setting annual improvement targets."
    ],
    "result": "Five reporting views covering inquiry volume, active bids, ongoing projects, client profiles and lost or declined opportunities. Deadline filters highlight bids due today, tomorrow or within the week.",
    "tools": [
      "Power BI",
      "DAX",
      "KPI design",
      "Master data"
    ]
  },
  {
    "image": "books",
    "topics": [
      "control",
      "business"
    ],
    "title": "Textbook Lifecycle Improvement & Governance",
    "fullTitle": "Improvement and Governance of the Value Chain for the Lifecycle of Textbooks",
    "org": "National Center for Curriculum",
    "field": "PMO",
    "summary": "Supported project scheduling, tracked deliverable reviews and contributed to three governance methodologies.",
    "question": "Independent Consulting / PMO · April to November 2026. Supported value chain analysis, project scheduling and progress reporting for the national textbook lifecycle project.",
    "work": [
      "Updated the project schedule and tracked key milestones and deliverables against planned dates.",
      "Recorded each review cycle, tracked how long feedback took, and flagged deliverables awaiting a response in progress reports.",
      "Coordinated workshops with education organizations, printing suppliers, and Saudi Post (SPL) to review how work moved between teams.",
      "Analyzed value chain processes and contributed to three methodologies for textbook inspection and quality control, demand estimation and supplier production capacity assessment."
    ],
    "result": "Project schedule, milestone reports and review-cycle trackers showing pending feedback, response times and deliverable status.",
    "tools": [
      "Microsoft Project",
      "Project scheduling",
      "Milestone tracking",
      "Progress reporting",
      "Business analysis"
    ],
    "arTitle": "تحسين وحوكمة سلسلة القيمة لدورة حياة الكتب الدراسية",
    "arOrg": "المركز الوطني للمناهج"
  },
  {
    "image": "training",
    "topics": [
      "analytics",
      "business"
    ],
    "title": "Virtual Reality Training Evaluation",
    "org": "Saudi Aramco",
    "field": "Analytics & testing",
    "summary": "Analyzed student performance and engagement, developed a stakeholder dashboard and conducted user acceptance testing.",
    "question": "Contributed to the development and evaluation of a virtual reality training solution for students preparing to enter oil and gas plant environments.",
    "work": [
      "Supported the development of a virtual introduction to plant operations.",
      "Analyzed student performance and engagement data and developed a dashboard for stakeholders.",
      "Conducted user acceptance testing against business and technical requirements."
    ],
    "result": "Stakeholder dashboard summarizing student performance and engagement, supported by user acceptance testing against project requirements.",
    "tools": [
      "Data analysis",
      "Dashboard design",
      "UAT",
      "3DVista"
    ]
  },
  {
    "image": "onboarding",
    "topics": [
      "analytics",
      "kpis"
    ],
    "title": "HR Onboarding Analytics Dashboard",
    "org": "ABIS",
    "field": "Power BI",
    "summary": "Developed a Power BI dashboard to monitor onboarding completion rates, employee progress and pending HR actions.",
    "question": "Prepared HR data for management reporting and operational follow-up across the employee onboarding process.",
    "work": [
      "Prepared employee records for reporting and defined how to measure completion, average progress, and elapsed days.",
      "Built a management overview of completed and in-progress onboarding cases.",
      "Organized follow-up items around document renewals, surveys, and probation milestones."
    ],
    "result": "Management dashboard showing completion rates, average progress and elapsed days, with outstanding actions for individual onboarding cases.",
    "tools": [
      "Power BI",
      "Excel",
      "Progress tracking"
    ]
  },
  {
    "image": "reporting",
    "topics": [
      "kpis",
      "analytics"
    ],
    "title": "Weekly Performance Reporting Automation",
    "org": "ABIS",
    "field": "KPI reporting",
    "summary": "Automated weekly KPI comparisons, HTML reporting and deadline notifications using Power BI, Power Automate and Outlook.",
    "question": "Developed an automated reporting workflow to compare weekly performance and notify the team of upcoming deadlines.",
    "work": [
      "Set up Power Automate to retrieve KPI values from Power BI.",
      "Compared the latest figures with the previous week and formatted the changes as an HTML report.",
      "Connected the workflow to Outlook for reporting and deadline notifications."
    ],
    "result": "Weekly HTML report combining current KPI values, week-over-week changes and deadline reminders in Outlook.",
    "tools": [
      "Power Automate",
      "Power BI",
      "Outlook",
      "HTML"
    ]
  },
  {
    "image": "certificate",
    "topics": [
      "business"
    ],
    "title": "ERP-Integrated Certificate Verification System",
    "org": "ABIS",
    "field": "Business systems",
    "summary": "Developed and deployed a certificate lookup solution using Dataverse and Power Pages to display certificate details, validity and expiry.",
    "question": "Integrated certificate verification with ERP records to enable direct access to certificate status and expiry information.",
    "work": [
      "Used Dataverse to organize certificate records within the ERP-integrated solution.",
      "Built the Power Pages interface for looking up a certificate.",
      "Displayed the certificate details, validity, and expiry together."
    ],
    "result": "Deployed verification page displaying certificate details and current validity against the corresponding ERP record.",
    "tools": [
      "Dataverse",
      "Power Pages",
      "ERP integration"
    ]
  }
];

const $ = selector => document.querySelector(selector);
const cards = $('#cards');
const dialog = $('#case');
let selected = 0;
let visible = projects;

const organizations = {
  "ABIS": {
    "id": "abis",
    "name": "Abdullah A. Al-Barrak & Sons Co. (ABIS)",
    "file": "abis.png"
  },
  "National Center for Curriculum": {
    "id": "ncc",
    "name": "National Center for Curriculum",
    "file": "ncc.png"
  },
  "Saudi Aramco": {
    "id": "aramco",
    "name": "Saudi Aramco",
    "file": "aramco.jpg"
  }
};

function projectOrganization(project) {
  const org = organizations[project.org];
  const symbol = `<span class="org-mark ${org.id}" title="${org.name}"><img src="logos/${org.file}" alt="${org.name}"></span>`;
  return symbol + arabicName(project.arOrg) + '<span class="field">' + project.field + '</span>';
}

cards.innerHTML = projects.map((project, index) => `
  <article class="project" data-id="${index}">
  <button class="card" data-id="${index}" aria-haspopup="dialog" aria-label="Read case study: ${project.title} · ${project.org}${project.arTitle ? ' · ' + project.arTitle : ''}">
    <span class="cover">
      <img loading="lazy" src="images/${document.documentElement.dataset.art ? document.documentElement.dataset.art + "/" : ""}${project.image}.svg" alt="">
      <span class="expand"><svg aria-hidden="true"><use href="#plus"/></svg></span>
    </span>
    <span class="tag organization">${projectOrganization(project)}</span>
    <span class="project-title">${project.title}${arabicName(project.arTitle)}</span>
    <span class="summary">${project.summary}</span>
  </button>
  </article>`).join('');

function filter(topic) {
  visible = projects.filter(project => topic === 'all' || project.topics.includes(topic));
  for (const card of cards.children) card.hidden = !visible.includes(projects[card.dataset.id]);
  for (const button of document.querySelectorAll('[data-filter]')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === topic));
  }
  $('#status').textContent = visible.length + (visible.length === 1 ? ' project' : ' projects') + ' shown';
}

$('.filters').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) filter(button.dataset.filter);
});
for (const point of document.querySelectorAll('.point')) {
  point.addEventListener('click', () => filter(point.dataset.topic));
}
for (const link of document.querySelectorAll('#view, nav [href="#projects"]')) {
  link.addEventListener('click', () => filter('all'));
}

// Only the two proper names in the textbook entry are bilingual.
function arabicName(name) {
  return name ? '<bdi lang="ar" dir="rtl">'+name+'</bdi>' : '';
}
function showProject(project) {
  selected = visible.indexOf(project);
  $('#details').innerHTML = `
    <div class="meta organization">${projectOrganization(project)}</div>
    <h2 tabindex="-1" id="case-title">${project.fullTitle || project.title}<span>.</span>${arabicName(project.arTitle)}</h2>
    <p>${project.question}</p>
    <h3>Key responsibilities</h3>
    <ul>${project.work.map(text => '<li>' + text + '</li>').join('')}</ul>
    <h3>Deliverables</h3>
    <p>${project.result}</p>
    <div class="tools">${project.tools.map(tool => '<span>' + tool + '</span>').join('')}</div>`;
  $('#next').hidden = visible.length < 2;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $('#case-title').focus({preventScroll:true});
}
cards.addEventListener('click', event => {
  const card = event.target.closest('.card');
  if (card) showProject(projects[card.dataset.id]);
});
$('#next').addEventListener('click', () => showProject(visible[(selected + 1) % visible.length]));
$('.close').onclick = $('.dismiss').onclick = () => dialog.close();
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

const header = $('#header');
const menu = $('#menu');
function toggleMenu(open) {
  header.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menu.onclick = () => {
  toggleMenu(!header.classList.contains('open'));
  if (header.classList.contains('open') && menu.matches(':focus-visible')) links[0].focus();
};
document.addEventListener('click', event => {
  if (event.target.closest('a') || !header.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) toggleMenu(false);
});
const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => $(link.hash));
function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 15);
  const position = header.offsetHeight + 50;
  let current = sections.findLastIndex(section => section.getBoundingClientRect().top <= position);
  if ($('#contact').getBoundingClientRect().top < window.innerHeight * .58) current = -1;
  links.forEach((link,index) => {
    if(index === current && !link.hasAttribute('aria-current')) link.setAttribute('aria-current','location');
    else if (index !== current) link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateHeader, {passive:true});
window.addEventListener('resize', () => {toggleMenu(false);updateHeader()});
updateHeader();

let copyTimer;
$('#copy-email').onclick = async () => {
  clearTimeout(copyTimer);
  try {
    await navigator.clipboard.writeText($('#email').textContent);
    $('#feedback').textContent = 'Email copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents($('#email'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $('#feedback').textContent = 'Email selected. Use Copy to save it.';
  }
  copyTimer = setTimeout(() => { $('#feedback').textContent = '' }, 3500);
};

// The downloadable PDF remains the fallback when native dialogs are unavailable.
const cv = $('#cv');
const viewport = $('.cv-scroll');
const sheet = $('.cv-scroll img');
let scale = 100;
function zoom(level) {
  const prev=scale;
  scale = Math.min(300, Math.max(75,level));
  const x=(viewport.scrollLeft + viewport.clientWidth/2)*scale/prev;
  const y=viewport.scrollTop*scale/prev;
  sheet.style.width=scale+'%';
  viewport.scrollLeft=x-viewport.clientWidth/2;
  viewport.scrollTop=y;
  $('#fit').textContent=scale+'%';
  $('#out').disabled=scale===75;
  $('#in').disabled=scale===300;
}
document.querySelectorAll('.cv-open').forEach(link=>link.addEventListener('click',event=>{
  if (!cv.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  sheet.loading='eager';
  cv.showModal();
  zoom(100);
  viewport.scrollTo(0,0);
}));
$('#out').onclick=()=>zoom(scale-25);
$('#in').onclick=()=>zoom(scale+25);
$('#fit').onclick=()=>zoom(100);
$('.close-cv').onclick=()=>cv.close();
cv.addEventListener('click',event=>{
  if (event.target!==cv) return;
  const box=cv.getBoundingClientRect();
  if (event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom) cv.close();
});

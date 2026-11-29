import { cp, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';

const data = JSON.parse(await readFile('src/content.json', 'utf8'));
const origin = 'https://www.mrbussey.com';
const email = 'mailto:Richard@MrBussey.com';
const cvPath = 'assets/richard-k-bussey-cv.pdf';
const meeting = 'https://meetings-na2.hubspot.com/richard-bussey';
const linkedin = 'https://www.linkedin.com/in/misterbussey';
const pages = new Map();
const nav = [['six-pillars', 'Services'], ['projects', 'Projects'], ['sql-data-platforms', 'Data platforms'], ['about', 'Experience'], ['contact', 'Contact']];
const pillars = [
  ['Smart Workflow Automation', 'smart-workflow-automation', 'Automate repetitive work with PowerShell, C#, and Power Automate.'],
  ['Instant Insight Reporting', 'instant-insight-reporting-1', 'Connect data sources and deliver decision-ready Power BI reports and dashboards.'],
  ['Precision Data Integrity', 'precision-data-integrity-1', 'Validate, deduplicate, and standardize data to support dependable reporting and audits.'],
  ['Seamless System Sync', 'seamless-system-sync-1', 'Connect ERP, CRM, payroll, scheduling, and other business systems.'],
  ['Scalable Data Foundations', 'scalable-data-foundations-1', 'Build secure, supportable cloud and on-premises data platforms.'],
  ['High-Speed Custom Tooling', 'high-speed-custom-tooling-1', 'Build lightweight tools for batch processing, reporting, and operational workflows.'],
];
const escape = (value) => value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const paragraph = (value) => '<p>' + escape(value) + '</p>';
const title = (value) => '<h2>' + escape(value) + '</h2>';
const url = (prefix, path = '') => prefix + (path ? path + '/' : '') + 'index.html';
const button = (href, label, secondary = false) => '<a class="button' + (secondary ? ' secondary' : '') + '" href="' + href + '">' + label + '</a>';
const portrait = (prefix) => '<img class="portrait" src="' + prefix + 'assets/portrait.jpg" alt="Richard K. Bussey in a dark suit and white tie" width="800" height="875">';
const photos = ['workflow', 'reporting', 'integrity', 'integration', 'foundations', 'tooling'];
const groups = [
  ['Reduce manual work', 'Automate repetitive processes and give teams purpose-built tools.', [0, 5]],
  ['Make data trustworthy', 'Improve data quality and make reporting easier to use.', [2, 1]],
  ['Connect and scale systems', 'Bring disconnected platforms together and build a foundation for growth.', [3, 4]],
];
const pillarImage = (prefix, index, lazy = true) => '<img class="pillar-image" src="' + prefix + 'assets/pillar-' + photos[index] + '.jpg" alt=""' + (lazy ? ' loading="lazy"' : '') + '>';
const groupCards = (p) => groups.map(([heading, description, indices]) => `
  <section class="service-group"><div><h2>${heading}</h2><p>${description}</p></div>
  <div class="grid two">${indices.map((index) => {
  const [name, slug, summary] = pillars[index];
  return `<article class="service-tile">${pillarImage(p, index)}<div><h3><a href="${url(p, slug)}">${name}</a></h3><p>${summary}</p></div></article>`;
}).join('')}</div></section>`).join('');
const projectCards = (p) => `
  <div class="grid two work-grid">
    <article class="card"><p class="eyebrow">Automation framework</p><h3>EPAF</h3><p>Modular PowerShell automation with defined interfaces, API compatibility checks, and automated quality gates.</p><a href="${url(p, 'projects')}#epaf">Explore EPAF</a> · <a href="${url(p, 'epaf-reference')}">Technical reference</a></article>
    <article class="card"><p class="eyebrow">ERP application</p><h3>MrBERP</h3><p>A PowerShell, Pode, and SQLite application in development around purchasing, inventory, manufacturing, and sales for a jewelry-business workflow.</p><a href="${url(p, 'projects')}#mrberp">Explore MrBERP</a></article>
  </div>`;
pages.set('', {
  name: 'Richard K. Bussey', description: 'Senior data and integration engineer specializing in SQL Server, Azure data platforms, and operational automation.',
  body: (p) => `
    <section class="hero"><div class="hero-inner wrap">
      <div class="hero-copy"><p class="eyebrow">Richard K. Bussey</p><h1>Data &amp; integration engineering</h1>
      <p class="lead">I build reliable data integrations, automate operational workflows, and support enterprise SQL Server and Azure environments.</p>
      <div class="actions">${button(url(p, 'six-pillars'), 'Explore services')}${button(url(p, 'contact'), 'Get in touch', true)}</div></div>
      <figure>${portrait(p)}<figcaption>Richard K. Bussey <span>Senior Data &amp; Integration Engineer</span></figcaption></figure>
    </div></section>
    <section class="wrap section services"><div class="section-head"><p class="eyebrow">Services</p><h2>Six Pillars to Success™</h2><p>Start with the problem you need to solve.</p></div>${groupCards(p)}</section>
    <section class="band"><div class="wrap section"><div class="section-head"><h2>Selected engineering projects</h2><p>Two projects in active development.</p></div>${projectCards(p)}</div></section>
    <section class="wrap section credibility split"><div><p class="eyebrow">Enterprise experience</p><h2>Database operations and Azure data platforms</h2><p>I’ve led ERP implementations and cloud migrations while staying hands-on with development, database administration, and production troubleshooting.</p><div class="actions">${button(url(p, 'sql-data-platforms'), 'View platform work', true)}<a href="${url(p, 'about')}">Read my experience</a></div></div><div class="evidence"><div><h3>Telgian</h3><p>Dynamics 365 integrations and a centralized data platform built on Azure Synapse and Data Lake.</p></div><div><h3>AtriCure</h3><p>SQL Server Always On architecture across three data centers, a Dynamics GP database migration to Azure SQL Managed Instance, and enterprise reporting.</p></div><a href="${url(p, 'files')}">Download my CV</a></div></section>
    <section class="contact-band"><div class="wrap section cta"><div><h2>Let’s talk about your project.</h2><a href="${email}">Richard@MrBussey.com</a></div>${button(meeting, 'Schedule a conversation')}</div></section>`
});

const headings = new Set([
  'Database Reliability & Operations',
  'SQL Performance & Troubleshooting', 'Azure Data Platforms & Architecture', 'Data Integration & Automation', 'Enterprise Reporting',
  'Selected Experience', 'Core Technologies', 'Key Benefits:', 'How It Works:', 'Example:'
]);
const renderLines = (lines) => lines.map((line) => {
  if (headings.has(line)) return title(line.replace(/:$/, ''));
  if (/^(AtriCure —|Telgian —)/.test(line)) return '<h3>' + escape(line) + '</h3>';
  return paragraph(line);
}).join('\n');
const articles = (heading, intro, content) => '<section class="page-head"><div class="wrap"><h1>' + escape(heading) + '</h1><p class="lead">' + escape(intro) + '</p></div></section><div class="wrap section">' + content + '</div>';
const reading = (content) => '<div class="reading">' + content + '</div>';
const experience = data.experience.map(({ employer, title, dates, summary, highlights }) => `
  <article class="experience-role"><h3>${escape(employer)}</h3><p class="project-name">${escape(title)}</p>
  <p class="date">${escape(dates)}</p>${paragraph(summary)}<ul>${highlights.map((item) => '<li>' + escape(item) + '</li>').join('')}</ul></article>`).join('');
const skills = data.skills.map(([name, summary]) => '<dt>' + escape(name) + '</dt><dd>' + escape(summary) + '</dd>').join('');

pages.set('about', {
  name: 'About & Experience', description: 'Richard K. Bussey’s recent architecture, integration, data platform, and automation experience.',
  body: (p) => articles('About & Experience', 'Richard K. Bussey · Senior Technology Architect',
    `<div class="split intro"><div><h2>Architecture and hands-on engineering</h2>
    <p>I design and modernize enterprise data platforms, databases, integrations, and applications. I work with finance, operations, IT, and implementation teams from requirements and design through deployment and production support.</p>
    <p>Based in the Cincinnati area and open to remote work. U.S. Marine Corps veteran, honorably discharged.</p>
    <div class="actions"><a class="button" href="${p + cvPath}" download>Download CV (PDF)</a>${button(linkedin, 'LinkedIn', true)}</div></div>${portrait(p)}</div>
    ${reading(`<h2>Recent enterprise experience</h2>${experience}
    <h2>Independent software engineering</h2>
    <h3>Enterprise PowerShell Automation Framework (EPAF)</h3><p class="date">2012 – Present</p>
    <p>Creator, principal architect, and lead developer. I’ve developed reusable PowerShell components, automated testing, documentation, and release governance for a modular automation framework.</p>
    <p><a href="${url(p, 'projects')}#epaf">Explore EPAF</a> · <a href="${url(p, 'epaf-reference')}">Read the technical reference</a></p>
    <h3>MrBERP</h3><p class="date">2026 – Present</p>
    <p>Creator, product architect, and lead developer of a modular ERP and CRM application in active development. The project uses PowerShell, Pode, and SQLite. The CV records a release quality gate with 208 passing Pester tests.</p>
    <p><a href="${url(p, 'projects')}#mrberp">Explore MrBERP</a></p>
    <h2>Technical skills</h2><dl>${skills}</dl>
    <h2>Earlier experience</h2><p>Developed and supported SQL Server databases, software, reporting, automation, and infrastructure across manufacturing, engineering, construction, and commercial organizations.</p>`)}`)
});

pages.set('projects', {
  name: 'Projects', description: 'Engineering projects by Richard K. Bussey, including EPAF and MrBERP.',
  body: (p) => articles('Selected engineering projects', 'Automation architecture and connected business workflows.',
    reading(`<article id="epaf"><p class="eyebrow">In active development</p><h2>EPAF</h2><p class="project-name">PowerShell Automation Framework</p>
    <p>Automation often starts with individual scripts. As those scripts grow, consistent execution, testing, maintenance, and release management take more effort. EPAF brings structure to that work through reusable components, explicit interfaces, controlled execution, and documented engineering decisions.</p>
    <h3>My contribution</h3><p>Architectural direction, requirements definition, development oversight, and validation. Areas of focus include execution management and control-plane development, public API compatibility checks, automated quality gates, and Windows and Linux CI validation.</p>
    <p>${button(url(p, 'epaf-reference'), 'Open EPAF technical reference')}</p>
    <h3>Development objectives</h3><p>Developer workspace generation, promotion between development and test environments, and production deployment or installation packaging remain development objectives. Features and release scope continue to evolve.</p></article>
    <article id="mrberp"><p class="eyebrow">In active development</p><h2>MrBERP</h2><p class="project-name">Business operations &amp; ERP application</p>
    <p>MrBERP is being developed around jewelry-business workflows. It uses PowerShell, Pode, and SQLite, with a browser interface and APIs.</p>
    <h3>My contribution</h3><p>Business requirements, application and data architecture, workflow design, development, and validation.</p>
    <h3>Areas in development</h3><p>Materials and finished-product inventory, purchasing and vendors, manufacturing and work in progress, customers and sales orders, shipping, financial operations, and reporting. Implementation and validation vary by area. UI and release-readiness validation are ongoing.</p></article>
    ${button(url(p, 'contact'), 'Discuss my work')}`))
});
pages.set('sql-data-platforms', {
  name: 'SQL & Data Platforms', description: 'SQL Server, Azure data architecture, enterprise reporting, integrations, and operational automation.',
  body: (p) => articles('SQL Server & Azure Data Platforms', 'Reliable database operations, connected systems, and data your teams can use.',
    reading(renderLines(data.platform) + '<h2>Discuss your data platform needs</h2>' + button(url(p, 'contact'), 'Discuss an opportunity')))
});
pages.set('six-pillars', {
  name: 'Six Pillars to Success™', description: 'Six practical engineering disciplines for automation, reporting, data integrity, integration, architecture, and custom tools.',
  body: (p) => articles('Six Pillars to Success™', 'Automation and data solutions for day-to-day business operations.',
    '<div class="services">' + groupCards(p) + '</div>' + reading(`<h2>Frequently asked questions</h2>
    <details><summary>How is data protected during automation?</summary><p>Solutions can run within the existing environment. I design for least-privilege access and use encryption appropriate to the workflow and platform.</p></details>
    <details><summary>What happens if a process breaks?</summary><p>Automated workflows can log failures such as missing files or lost connections and notify the people responsible for following up.</p></details>
    <details><summary>How do teams run the tools?</summary><p>Where appropriate, custom console applications can reduce a task to a short command or a single click.</p></details>
    <details><summary>Will these solutions work with existing software?</summary><p>I confirm compatibility up front. Depending on the systems, integrations can use C#, PowerShell, APIs, or Power Automate connectors.</p></details>
    <p><a href="${email}">Email Richard with a question</a></p>`))
});
function renderPillar(lines) {
  const benefits = lines.indexOf('Key Benefits:');
  const process = lines.indexOf('How It Works:');
  const example = lines.indexOf('Example:');
  const list = (items, tag) => '<' + tag + '>' + items.map((item) => {
    const separator = item.indexOf(': ');
    const content = separator === -1 ? escape(item) : '<strong>' + escape(item.slice(0, separator)) + '</strong> ' + escape(item.slice(separator + 2));
    return '<li>' + content + '</li>';
  }).join('') + '</' + tag + '>';
  return `<div class="pillar-intro">${lines.slice(0, benefits).map(paragraph).join('')}</div>
    <div class="grid two"><section class="card"><h2>What this improves</h2>${list(lines.slice(benefits + 1, process), 'ul')}</section>
    <section class="card"><h2>How it works</h2>${list(lines.slice(process + 1, example), 'ol')}</section></div>
    <section class="example"><h2>Example</h2>${lines.slice(example + 1).map(paragraph).join('')}</section>`;
}
pillars.forEach(([name, slug, intro], index) => pages.set(slug, {
  name, description: intro,
  body: (p) => `<section class="pillar-hero"><div class="wrap pillar-hero-inner"><div><p><a href="${url(p, 'six-pillars')}">Six Pillars to Success™</a></p><h1>${name}</h1><p class="lead">${intro}</p></div>${pillarImage(p, index, false)}</div></section>
    <div class="wrap section pillar-detail">${renderPillar(data.pillars[index])}
    <div class="actions">${button(url(p, 'contact'), 'Discuss your needs')}<a href="${url(p, 'six-pillars')}">View all six pillars</a></div></div>`
}));
pages.set('contact', {
  name: 'Contact', description: 'Contact Richard K. Bussey or schedule a meeting to discuss data engineering and integration work.',
  body: () => articles('Contact Richard', 'Let’s talk about your team’s data, integration, or automation needs.',
    '<div class="grid two"><section class="card"><h2>Send a message</h2><p>Include a short description of the opportunity. You can attach a job description or project brief in your email app.</p><p><a href="' + email + '">Richard@MrBussey.com</a><br><a href="tel:+15133415681">(513) 341-5681</a></p>' + button(email, 'Email Richard') + '</section><section class="card"><h2>Schedule a meeting</h2><p>Choose a time through HubSpot Meetings or connect on LinkedIn.</p><div class="actions">' + button(meeting, 'Book a meeting') + button(linkedin, 'LinkedIn', true) + '</div></section></div>')
});
pages.set('files', {
  name: 'Download CV', description: 'Download the comprehensive CV of Richard K. Bussey as a PDF.',
  body: (p) => articles('Download CV', 'Richard K. Bussey · Senior Technology Architect',
    reading('<div class="card"><h2>Richard K. Bussey’s comprehensive CV</h2><p>Enterprise architecture, database engineering, integrations, ERP, automation, and independent software projects.</p><div class="actions"><a class="button" href="' + p + cvPath + '" download>Download CV (PDF)</a><a href="' + p + cvPath + '">Open PDF in browser</a><a href="' + url(p, 'about') + '">View experience</a></div></div>'))
});

const siteHeader = (prefix, active) => `<header><div class="wrap top"><a class="brand" href="${url(prefix)}"><img src="${prefix}assets/mrb-logo.svg" alt="" width="2022" height="778"><span>MrBussey<small>Consulting LLC</small></span></a>
<nav aria-label="Main navigation">${nav.map(([slug, label]) => `<a href="${url(prefix, slug)}"${slug === active ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
<a class="nav-cv" href="${url(prefix, 'files')}"${active === 'files' ? ' aria-current="page"' : ''}>CV</a></div></header>`;
const siteFooter = (prefix) => `<footer><div class="wrap foot"><p>© 2025 MrBussey Consulting LLC</p><div><a href="${email}">Email</a><a href="${linkedin}">LinkedIn</a><a href="${url(prefix, 'files')}">Download CV</a></div></div></footer>`;

function document(path, page, prefix, canonical = true) {
  const canonicalUrl = canonical ? origin + '/' + (path ? path + '/' : '') : null;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(page.name)} | ${path ? 'MrBussey Consulting' : 'Senior Data &amp; Integration Engineer'}</title>
<meta name="description" content="${escape(page.description)}">
${canonicalUrl ? '<link rel="canonical" href="' + canonicalUrl + '">' : '<meta name="robots" content="noindex">'}
<link rel="icon" href="${prefix}assets/favicon.png"><link rel="stylesheet" href="${prefix}styles.css"></head>
<body><a class="skip" href="#content">Skip to content</a>
${siteHeader(prefix, path)}
<main id="content">${page.body(prefix)}</main>
${siteFooter(prefix)}</body></html>\n`;
}
async function buildReference(output) {
  const source = 'src/epaf-reference';
  const destination = join(output, 'epaf-reference');
  await cp(source, destination, { recursive: true });
  await cp('src/reference-theme.css', join(destination, 'assets/reference.css'));
  const script = join(destination, 'assets/reference.js');
  const referenceScript = await readFile(script, 'utf8');
  await writeFile(script, referenceScript
    .replaceAll("'nav details'", "'#nav details'")
    .replace('if(innerWidth<801)', "if(matchMedia('(max-width: 50rem)').matches)"));

  const entries = await readdir(source, { recursive: true, withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
    const input = join(entry.parentPath, entry.name);
    const path = relative(source, input);
    const prefix = '../'.repeat(path.split(sep).length);
    const original = await readFile(input, 'utf8');
    const parts = original.match(/<title>(.*?)<\/title>[\s\S]*?<body([^>]*)>[\s\S]*?(<nav id="nav"[\s\S]*?<\/nav>)<main>([\s\S]*?)<footer>[\s\S]*?<\/main>([\s\S]*?)<\/body>/i);
    if (!parts) throw new Error('Unrecognized EPAF reference page: ' + path);
    const [, title, attrs, contentsNav, content, scripts] = parts;
    const isHome = path === 'index.html';
    const pageTitle = isHome ? 'EPAF Technical Reference' : title;
    const refPrefix = '../'.repeat(path.split(sep).length - 1);
    const sideNav = contentsNav.replace('<nav id="nav">', '<nav id="nav" aria-label="EPAF reference contents">');
    const article = isHome ? content : entry.name === 'index.html'
      ? content.replace(/<article><h2>(.*?)<\/h2>/, '<article><h1>$1</h1>')
      : content.replace(/(<article>)(<h2>)([\s\S]*?)<\/h2><h3>([\s\S]*?)<\/h3>/, '$1<p class="reference-chapter">$3</p><h1>$4</h1>');
    const filename = join(destination, path);
    await mkdir(dirname(filename), { recursive: true });
    await writeFile(filename, `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${pageTitle} | MrBussey Consulting</title><link rel="icon" href="${prefix}assets/favicon.png"><link rel="stylesheet" href="${prefix}styles.css"><link rel="stylesheet" href="${refPrefix}assets/reference.css"></head>
<body class="reference"${attrs}><a class="skip" href="#content">Skip to content</a>
${siteHeader(prefix, 'projects')}
<div class="reference-bar"><div class="wrap reference-tools"><a href="${refPrefix}index.html">EPAF Technical Reference</a><div><button type="button" aria-controls="nav" aria-expanded="true" id="toggle">Contents</button><button type="button" onclick="window.print()">Print</button></div></div></div>
<div class="wrap reference-layout">${sideNav}<main id="content" class="reference-content">${article}</main></div>
${siteFooter(prefix)}${scripts}</body></html>\n`);
  }
}

const output = process.env.SITE_OUTPUT || 'dist';
await mkdir(output, { recursive: true });
await cp('src/assets', join(output, 'assets'), { recursive: true });
await buildReference(output);
await cp('src/styles.css', join(output, 'styles.css'));
for (const [slug, page] of pages) {
  const folder = join(output, slug);
  await mkdir(folder, { recursive: true });
  await writeFile(join(folder, 'index.html'), document(slug, page, slug ? '../' : './'));
}
const aliases = { 'six-pillars™': 'six-pillars', 'sql-&-data-platforms': 'sql-data-platforms', 'instant-insight-reporting': 'instant-insight-reporting-1', 'ols/products': '' };
for (const [slug, target] of Object.entries(aliases)) {
  const folder = join(output, slug);
  await mkdir(folder, { recursive: true });
  const destination = url('../'.repeat(slug.split('/').length), target);
  const canonicalPath = target ? target + '/' : '';
  await writeFile(join(folder, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(pages.get(target).name)}</title><link rel="canonical" href="${origin}/${canonicalPath}"><meta http-equiv="refresh" content="0;url=${destination}"></head><body><p><a href="${destination}">Continue to ${escape(pages.get(target).name)}</a></p></body></html>\n`);
}
await writeFile(join(output, '_redirects'), Object.entries(aliases).map(([slug, target]) => '/' + encodeURI(slug) + ' /' + (target ? target + '/' : '') + ' 301!').join('\n').replace('/sql-&-data-platforms', '/sql-%26-data-platforms') + '\n');
await writeFile(join(output, '404.html'), document('', {
  name: 'Page not found', description: 'Return to the MrBussey Consulting home page.',
  body: () => articles('Page not found', 'That address does not have a page.', button('/', 'Go to the homepage'))
}, '/', false));
await writeFile(join(output, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
await writeFile(join(output, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  [...pages.keys()].map((slug) => '  <url><loc>' + origin + '/' + (slug ? slug + '/' : '') + '</loc></url>').join('\n') + '\n</urlset>\n');
console.log('Built ' + pages.size + ' pages and ' + Object.keys(aliases).length + ' legacy aliases in ' + output);

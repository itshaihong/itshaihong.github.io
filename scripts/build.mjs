import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {marked} from 'marked';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const pages=[
 ['index','Home','Selected projects in embedded systems, hardware acceleration and 3D perception.'],
 ['reconstruction','3D reconstruction','Geometry-guided SAM3D reconstruction with tracking, fusion and evaluation.'],
 ['sbss','FPGA velocity search','Workload analysis, VE2302 HLS prototyping and numerical verification.'],
 ['lenet','LeNet-5 acceleration','CPU, GPU and FPGA inference benchmarks with explicit comparison boundaries.'],
 ['trajectory','Trajectory prediction','LSTM-based range–Doppler prediction for satellite conjunction assessment.'],
 ['embedded','Firmware & integration','Zynq firmware, SpaceWire middleware and camera replay.'],
 ['camera','Wigglegram camera','Independent multi-camera hardware and software integration.'],
 ['about','About & contact','Experience, education and technical skills of Haihong Yu.']
];
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const clean=s=>s.replace(/<[^>]*>/g,'').replace(/&[^;]+;/g,' ').trim();
const slug=s=>clean(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const records=[];
for(const [id,title,description] of pages){
 const md=await fs.readFile(path.join(root,'content',id+'.md'),'utf8');
 const headings=[];
 let html=marked.parse(md).replace(/<h([1-4])>(.*?)<\/h\1>/gs,(all,n,t)=>{const anchor=slug(t);if(n==='2')headings.push([anchor,clean(t)]);return `<h${n} id="${anchor}">${t}</h${n}>`;});
 html=html.replace(/<table>/g,'<div class="table-wrapper" tabindex="0" role="region" aria-label="Project data table"><table>').replace(/<\/table>/g,'</table></div>');
 html=html.replace(/<img src="([^"]+)" alt="([^"]*)">/g,'<a class="figure-link" href="$1" aria-label="Open figure: $2"><img src="$1" alt="$2" loading="lazy" decoding="async"></a>');
 const toc=id==='index'||id==='about'?'':`<nav class="page-toc" aria-label="On this page"><strong>On this page</strong><ul>${headings.map(([a,t])=>`<li><a href="#${a}">${esc(t)}</a></li>`).join('')}</ul></nav>`;
 // Place the contents list after the introductory block, before the first section.
 if(toc){const marker=html.indexOf('<h2 ');html=html.slice(0,marker)+toc+html.slice(marker);}
 records.push({id,title,description,html,text:clean(marked.parse(md)).replace(/\s+/g,' ')});
}
const nav=(id)=>`<ul class="nav-list">${pages.map(([slug,title])=>`<li class="nav-list-item"><a class="nav-list-link${slug===id?' active':''}" href="${slug}.html"${slug===id?' aria-current="page"':''}>${esc(title)}</a></li>`).join('')}</ul>`;
for(const r of records){
 const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(r.title)} | Haihong Yu</title><meta name="description" content="${esc(r.description)}"><meta name="theme-color" content="#f5f6fa"><link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="assets/css/just-the-docs.css"><link rel="stylesheet" href="assets/css/portfolio.css"><script defer src="assets/search-data.js"></script><script defer src="assets/site.js"></script></head>
<body><a class="skip-to-main" href="#main-content">Skip to main content</a>
<header class="side-bar"><div class="site-header"><a href="index.html" class="site-title lh-tight">Haihong Yu</a><button id="menu-button" class="site-button btn-reset" type="button" aria-label="Toggle navigation" aria-controls="site-nav" aria-expanded="false">Menu</button></div><div class="site-subtitle">Engineering portfolio</div><nav aria-label="Main navigation" id="site-nav" class="site-nav">${nav(r.id)}</nav><div class="portfolio-sidebar-footer"><a href="https://github.com/itshaihong">GitHub</a><span> / </span><a href="mailto:haihongyu28@gmail.com">Email</a><p>Embedded systems<br>Hardware acceleration<br>3D perception</p></div></header>
<div class="main" id="top"><div class="main-header"><div class="portfolio-search" role="search"><label for="search-input">Search projects</label><input id="search-input" type="search" placeholder="Search projects, tools, results…" autocomplete="off" aria-controls="project-results"><div id="project-results" class="project-results" hidden><p id="search-status" role="status" aria-live="polite"></p><ul id="search-links"></ul></div></div><a class="header-guide" href="https://itshaihong.github.io/StudentGuide/">StudentGuide</a></div>
<div class="main-content-wrap"><main id="main-content" class="main-content" tabindex="-1"><p class="breadcrumb"><a href="index.html">Portfolio</a>${r.id==='index'?'':` / ${esc(r.title)}`}</p>${r.html}</main><footer class="portfolio-footer"><a href="#top">Back to top</a><p>Haihong Yu · <a href="mailto:haihongyu28@gmail.com">haihongyu28@gmail.com</a></p><p class="theme-credit">Styled with <a href="https://github.com/just-the-docs/just-the-docs">Just the Docs</a>, matching my <a href="https://github.com/itshaihong/StudentGuide">StudentGuide</a>. Selected figures are credited on their project pages.</p></footer></div></div></body></html>`;
 await fs.writeFile(path.join(root,r.id+'.html'),html);
}
await fs.writeFile(path.join(root,'assets/search-data.js'),'window.PROJECTS='+JSON.stringify(records.map(({id,title,description,text})=>({id,title,description,text}))).replaceAll('<','\\u003c')+';');
await fs.writeFile(path.join(root,'.nojekyll'),'');
console.log(`Built ${records.length} pages from Markdown.`);

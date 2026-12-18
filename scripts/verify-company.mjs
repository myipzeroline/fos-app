import assert from 'node:assert/strict';import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync('content/site.json'));const a=JSON.parse(fs.readFileSync('content/recognition.json'));
for(const r of a){assert(d.projects.some(p=>p.id===r.projectId));assert(d.news.some(n=>n.slug.startsWith(r.newsPrefix)));}
const pdf=fs.readFileSync('public/downloads/fos-company-profile.pdf');assert(pdf.subarray(0,5).toString()==='%PDF-');assert(pdf.length>100000);
const page=fs.readFileSync('.next/server/app/projects/76.html','utf8');for(const s of ['PROJECT AT A GLANCE','DESIGN NARRATIVE','Selected awards','Discuss your next project','fos-company-profile.pdf'])assert(page.includes(s),s);
console.log('PASS recognition references, generated case study, enquiry and PDF download');

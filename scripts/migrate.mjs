import fs from 'node:fs';
import {load} from 'cheerio';
import sanitize from 'sanitize-html';
const media=JSON.parse(fs.readFileSync('content/media.json','utf8'));
const cleanText=s=>s.replace(/\s+/g,' ').trim();
const read=f=>load(fs.readFileSync('content/source/'+f,'utf8').replace(/<!--[\s\S]*?-->/g,''));
export const canonical=u=>new URL(u,'http://fos.co.th/').href.replace('www.fos.co.th','fos.co.th');
const image=u=>u ? media[canonical(u)]||u : '';
const route=u=>{
 if(!u||u==='#')return u;
 const parsed=new URL(u,'http://fos.co.th/');
 if(!['fos.co.th','www.fos.co.th'].includes(parsed.hostname))return u;
 if(media[canonical(u)])return image(u);
 if(parsed.pathname==='/project-detail.php')return '/projects/'+parsed.searchParams.get('pjid');
 const paths={'index.php':'','project.php':'projects','about.php':'practice','news.php':'news','press.php':'press','contact.php':'contact','service.php':'practice/services','makakrai.php':'practice/makakrai','widsara.php':'practice/widsara','rinchai.php':'practice/rinchai'};
 const key=parsed.pathname.slice(1);return key in paths?'/'+paths[key]+parsed.hash:u;
};
function html(s){return sanitize(s||'',{allowedTags:['p','br','b','strong','em','i','a','h3','h4','ul','ol','li','blockquote','sup','sub'],allowedAttributes:{a:['href','rel']},transformTags:{a:(t,a)=>({tagName:t,attribs:{href:route(a.href||''),rel:'noopener noreferrer'}})}}).replace(/<p>\s*<\/p>/g,'').trim();}
const unique=a=>[...new Set(a.filter(Boolean))];
const index=read('project.php');
const projects=index('.gallery-items > .gallery-item').toArray().map(e=>{const el=index(e);return {id:el.find('a').attr('href').match(/pjid=(\d+)/)[1],title:cleanText(el.find('h3').text()),category:cleanText(el.find('.grid-item span').text()),image:image(el.find('img').attr('src')),listed:true};});
for(const file of fs.readdirSync('content/source').filter(f=>f.startsWith('project-detail'))){
 const id=file.split('=')[1];const $=read(file);let p=projects.find(x=>x.id===id);
 if(!p){p={id,title:cleanText($('.content h2').first().text()),category:'Retail',image:'',listed:false};projects.push(p);}
 p.images=unique($('.gallery-items img').toArray().map(e=>image($(e).attr('src'))));p.image||=p.images[0];
 p.facts=$('.custom-inner table tr').toArray().map(e=>{const td=$(e).find('td');return {label:cleanText(td.first().text()),value:cleanText(td.last().text())};}).filter(f=>f.value);
 const details=$('.custom-inner .col-md-6').last().clone();details.find('table,h3,.content-nav').remove();p.html=html(details.html());
 p.location=p.facts.find(f=>f.label==='Location')?.value||'';
}
function articles(file){const $=read(file);return $('article').toArray().map((e,i)=>{const el=$(e);const title=cleanText(el.find('h2').text());return {slug:`${String(i+1).padStart(3,'0')}-${title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'').slice(0,90)}`,title,date:cleanText(el.find('.creat-list').text()),html:html(el.find('.blog-text').html()),images:unique(el.find('.blog-media img').toArray().map(e=>image($(e).closest('a').attr('href')||$(e).attr('src'))))};});}
const $=read('about.php');
const section=(id)=>{const e=$(id).clone();e.find('h2,.services-holder,.team-holder,.serv-post,img').remove();return html(e.html());};
const disciplines=$('.serv-details').toArray().map((e,i)=>{const el=$(e).clone();const title=cleanText(el.find('h3').text());el.find('h3').remove();return {title,html:html(el.html()),image:image($('.serv-item img').eq(i).attr('src'))};});
const people=['makakrai','widsara','rinchai'].map(slug=>{const $=read(slug+'.php');const el=$('#sec1 .col-md-8').clone();const title=cleanText(el.find('h2').text());el.find('h2').remove();return {slug,title,html:html(el.html()),image:image($('#sec1 img').attr('src')),listed:slug!=='rinchai'};});
const officeImages=unique($('#anchor4 img').toArray().map(e=>image($(e).attr('src'))));
const home=read('index.php');
const hero=home('.slideshow-item .bg').toArray().map(e=>image(home(e).attr('style').match(/url\('([^']+)/)[1]));
const services=read('service.php');
const serviceSections=services('.serv-details').toArray().map(e=>html(services(e).html()));
const content={projects,news:articles('news.php'),press:articles('press.php'),practice:{about:section('#anchor1'),disciplinesIntro:section('#anchor2'),office:section('#anchor4'),disciplines,people,officeImages,aboutImage:image($('#anchor1 img').attr('src')),services:serviceSections},hero,contact:{email:'office@fos.co.th',phone:'+66 (0) 2 619 5656',address:'87/2 Soi Phaholyothin 5, Phaholyothin Road, Phayathai, Bangkok 10400, Thailand',map:image('fos_map.jpg'),application:image('downloads/foundry_of_space_application_form.pdf')}};
fs.writeFileSync('content/site.json',JSON.stringify(content,null,2));
console.log({projects:projects.length,news:content.news.length,press:content.press.length,people:people.length,officeImages,hero:hero.length});
console.log(projects.map(p=>({id:p.id,title:p.title,images:p.images.length,words:p.html.length})).filter(p=>/mega|erawan|siam|ikea/i.test(p.title)));

import fs from 'node:fs';import sharp from 'sharp';
const media=JSON.parse(fs.readFileSync('content/media.json'));const result={};
for(const path of new Set(Object.values(media))){try{const m=await sharp('public'+path).metadata();result[path]={width:m.width,height:m.height};}catch{}}
fs.writeFileSync('content/image-sizes.json',JSON.stringify(result));console.log('Image dimensions:',Object.keys(result).length);
fs.mkdirSync('public/social',{recursive:true});const data=JSON.parse(fs.readFileSync('content/site.json'));const jobs=[['home',data.hero[11]],...data.projects.map(p=>['project-'+p.id,p.image]),...data.news.map(p=>['news-'+p.slug,p.images[0]]),...data.press.map(p=>['press-'+p.slug,p.images[0]])];
for(const [name,src] of jobs){if(src)await sharp('public'+src).resize(1200,630,{fit:'cover'}).jpeg({quality:85}).toFile('public/social/'+name+'.jpg');}
console.log('Social previews:',jobs.length);

import fs from 'node:fs';import assert from 'node:assert/strict';
const data=JSON.parse(fs.readFileSync('content/site.json'));const media=JSON.parse(fs.readFileSync('content/media.json'));
assert.equal(data.projects.length,55);assert.equal(data.news.length,92);assert.equal(data.press.length,22);assert.equal(data.practice.people.length,3);
const missing=Object.entries(media).filter(([u,p])=>!u.endsWith('.js')&&(!fs.existsSync('public'+p)||fs.statSync('public'+p).size===0));
fs.writeFileSync('content/missing-media.json',JSON.stringify(missing,null,2));console.log({projects:55,news:92,press:22,media:Object.keys(media).length,missing:missing.length});assert.equal(missing.length,0);

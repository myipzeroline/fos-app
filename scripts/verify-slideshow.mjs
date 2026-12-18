import fs from 'node:fs';import assert from 'node:assert/strict';import {load} from 'cheerio';
const data=JSON.parse(fs.readFileSync('content/site.json'));assert.equal(data.hero.length,15);assert.equal(new Set(data.hero).size,15);
const $=load(fs.readFileSync('.next/server/app/index.html','utf8'));assert.equal($('[aria-roledescription="carousel"]').length,1);assert.equal($('.hero-slide.is-active').length,1);for(const label of ['Previous slide','Next slide','Pause slideshow'])assert.equal($(`button[aria-label="${label}"]`).length,1);
assert.equal($('.original-logo img').attr('src'),'/media/7bab1a31271f55fa3a.png');assert.equal($('.original-footer-logo img').attr('src'),'/media/40fa02bfb836ac8fbf.png');assert.equal($('.brand').length,0);
console.log('PASS 15 original slides, initial slide/control markup, original header/footer logo assets');

import fs from 'node:fs';import assert from 'node:assert/strict';import {load} from 'cheerio';
const data=JSON.parse(fs.readFileSync('content/site.json'));assert.equal(data.hero.length,15);assert.equal(new Set(data.hero).size,15);
const $=load(fs.readFileSync('.next/server/app/index.html','utf8'));assert.equal($('[aria-roledescription="carousel"]').length,1);assert.equal($('.hero-slide.is-active').length,1);for(const label of ['Previous slide','Next slide','Pause slideshow'])assert.equal($(`button[aria-label="${label}"]`).length,1);
for (const region of ['header', 'footer']) {
  const logo = $(region + ' .fos-logo[href="/"] img');
  assert.equal(logo.length, 1);
  assert.equal(logo.attr('src'), '/fos.svg');
  assert.equal(logo.attr('alt'), 'FOS — Foundry of Space');
}
assert(fs.existsSync('public/fos.svg'));
console.log('PASS 15 original slides, initial slide/control markup, FOS header/footer logos');

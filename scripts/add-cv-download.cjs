const { readFileSync, writeFileSync } = require('node:fs');

const htmlPath = 'public/index.html';
const html = readFileSync(htmlPath, 'utf8');
const socialLinks = '<div class="social-links text-center">';
if (html.split(socialLinks).length !== 2) {
  throw new Error('Expected one social links section in the Elegant theme output');
}

const download = '<p class="hidden-print"><a class="btn btn-default btn-sm" href="cv.pdf" download="cv.pdf">Download CV</a></p>';
writeFileSync(htmlPath, html.replace(socialLinks, socialLinks + download));

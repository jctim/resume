const { readFileSync, writeFileSync } = require('node:fs');

const htmlPath = 'public/index.html';
const html = readFileSync(htmlPath, 'utf8');
const bodyEnd = html.lastIndexOf('</body>');
if (bodyEnd === -1) {
  throw new Error('Expected a closing body tag in the Elegant theme output');
}

const download = `
<a class="hidden-print" href="cv.pdf" download="cv.pdf" aria-label="Download CV" title="Download CV"
   style="position: fixed; right: max(1rem, env(safe-area-inset-right)); bottom: max(1rem, env(safe-area-inset-bottom)); z-index: 1030; line-height: 0; border-radius: 50%; background: transparent; box-shadow: none;">
  <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true" focusable="false">
    <circle cx="28" cy="28" r="28" fill="#06253a"/>
    <path d="M28 15v20m-7-7 7 7 7-7M17 35v6h22v-6"
          fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
</a>
`;

writeFileSync(htmlPath, html.slice(0, bodyEnd) + download + html.slice(bodyEnd));

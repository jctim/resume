const { readFileSync, writeFileSync } = require('node:fs');

const htmlPath = 'public/index.html';
const html = readFileSync(htmlPath, 'utf8');
const bodyEnd = html.lastIndexOf('</body>');
if (bodyEnd === -1) {
  throw new Error('Expected a closing body tag in the Elegant theme output');
}

const download = `
<a class="btn btn-primary hidden-print" href="cv.pdf" download="cv.pdf"
   style="position: fixed; right: max(1rem, env(safe-area-inset-right)); bottom: max(1rem, env(safe-area-inset-bottom)); z-index: 1030;">
  Download CV
</a>
`;

writeFileSync(htmlPath, html.slice(0, bodyEnd) + download + html.slice(bodyEnd));

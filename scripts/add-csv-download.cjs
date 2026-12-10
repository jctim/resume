const { readFileSync, writeFileSync } = require('node:fs');

const resume = JSON.parse(readFileSync('resume.json', 'utf8'));
const { basics = {} } = resume;
const columns = ['section', 'name', 'role', 'start_date', 'end_date', 'summary', 'details', 'url'];

const rows = [
  ['profile', basics.name, basics.label, '', '', basics.summary, basics.email],
  ...(basics.profiles ?? []).map(({ network, username, url }) =>
    ['link', network, username, '', '', '', '', url]),
  ...(resume.work ?? []).map(({ name, position, startDate, endDate, summary, highlights, url }) =>
    ['work', name, position, startDate, endDate, summary, highlights, url]),
  ...(resume.projects ?? []).map(({ name, entity, startDate, endDate, description, highlights, url }) =>
    ['project', name, entity, startDate, endDate, description, highlights, url]),
  ...(resume.education ?? []).map(({ institution, studyType, startDate, endDate, area }) =>
    ['education', institution, studyType, startDate, endDate, area]),
  ...(resume.skills ?? []).map(({ name, keywords }) =>
    ['skill', name, '', '', '', '', keywords]),
  ...(resume.languages ?? []).map(({ language }) => ['language', language]),
  ...(resume.interests ?? []).map(({ name, keywords }) =>
    ['interest', name, '', '', '', '', keywords]),
];

function csvCell(value) {
  const text = Array.isArray(value) ? value.join('\n') : String(value ?? '');
  return '"' + text.replaceAll('"', '""') + '"';
}

const csv = [columns, ...rows]
  .map(row => columns.map((_, index) => csvCell(row[index])).join(','))
  .join('\r\n');

const htmlPath = 'public/index.html';
const html = readFileSync(htmlPath, 'utf8');
const socialLinks = '<div class="social-links text-center">';
if (html.split(socialLinks).length !== 2) {
  throw new Error('Expected one social links section in the Elegant theme output');
}

const download = '<p class="hidden-print"><a class="btn btn-default btn-sm" href="resume.csv" download="resume.csv">Download CSV</a></p>';
writeFileSync('public/resume.csv', '\uFEFF' + csv + '\r\n');
writeFileSync(htmlPath, html.replace(socialLinks, socialLinks + download));

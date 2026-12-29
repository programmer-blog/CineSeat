// Turns a simple Markdown file into a PDF. No packages needed. ASCII text only.
// Run: node scripts/make-pdf.mjs input.md output.pdf
import { readFileSync, writeFileSync } from 'node:fs';

const [input, output] = process.argv.slice(2);
if (!input || !output) throw new Error('Usage: node scripts/make-pdf.mjs input.md output.pdf');

const WIDTH = 595;
const HEIGHT = 842;
const MARGIN = 50;

// F1 normal, F2 bold, F3 fixed width (used for tables).
function style(line) {
  if (line.startsWith('# ')) return { text: line.slice(2), font: 'F2', size: 18, max: 50, gap: 8 };
  if (line.startsWith('## ')) return { text: line.slice(3), font: 'F2', size: 13, max: 68, gap: 6 };
  if (line.startsWith('|')) return { text: line, font: 'F3', size: 8.5, max: 97, gap: 0 };
  return { text: line, font: 'F1', size: 10.5, max: 92, gap: 0 };
}

function wrap(text, max) {
  const lines = [''];
  for (const word of text.split(' ')) {
    const last = lines.at(-1);
    if (last && last.length + word.length + 1 > max) lines.push(`  ${word}`);
    else lines[lines.length - 1] = last ? `${last} ${word}` : word;
  }
  return lines;
}

function tableRows(rows) {
  const cells = rows
    .filter((row) => !/^\|[-| ]+\|$/.test(row))
    .map((row) => row.slice(1, -1).split('|').map((cell) => cell.trim()));
  const widths = cells[0].map((_, i) => Math.max(...cells.map((row) => row[i].length)));
  return cells.map((row) => `| ${row.map((cell, i) => cell.padEnd(widths[i])).join(' | ')} |`);
}

const source = readFileSync(input, 'utf8').split(/\r?\n/);
const lines = [];
for (let i = 0; i < source.length; i += 1) {
  if (source[i].startsWith('|')) {
    const rows = [];
    while (source[i]?.startsWith('|')) rows.push(source[i++]);
    i -= 1;
    lines.push(...tableRows(rows));
  } else {
    lines.push(source[i]);
  }
}

const escape = (text) => text.replace(/[\\()]/g, '\\$&');
const pages = [[]];
let y = HEIGHT - MARGIN;
for (const line of lines) {
  const { text, font, size, max, gap } = style(line);
  y -= gap;
  for (const part of wrap(text, max)) {
    if (y < MARGIN) {
      pages.push([]);
      y = HEIGHT - MARGIN;
    }
    pages.at(-1).push(`BT /${font} ${size} Tf ${MARGIN} ${y} Td (${escape(part)}) Tj ET`);
    y -= size * 1.5;
  }
}

// Objects 1 to 5 are fixed. Each page then takes two: the page and its content.
const font = (name) => `<< /Type /Font /Subtype /Type1 /BaseFont /${name} >>`;
const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${6 + i * 2} 0 R`).join(' ')}] >>`,
  font('Helvetica'),
  font('Helvetica-Bold'),
  font('Courier'),
];
pages.forEach((page, i) => {
  const content = page.join('\n');
  objects.push(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${WIDTH} ${HEIGHT}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents ${7 + i * 2} 0 R >>`,
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
  );
});

let pdf = '%PDF-1.4\n';
const offsets = objects.map((body, i) => {
  const offset = pdf.length;
  pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
  return offset;
});
const xref = pdf.length;
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
pdf += offsets.map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`).join('');
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;

writeFileSync(output, pdf, 'latin1');
console.log(`${output}: ${pages.length} page(s)`);

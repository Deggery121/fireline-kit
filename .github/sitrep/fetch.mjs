/**
 * Downloads NICC's current situation report and writes it as JSON. Usage: node fetch.mjs <out.json> [local.pdf]
 * Needs pdftotext (poppler-utils). On any problem it exits with an error and leaves the last good file alone.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { parseReport } from './parse.mjs';

const URL = 'https://www.nifc.gov/nicc-files/sitreprt.pdf';
const [out, local] = process.argv.slice(2);
let pdf;
if (local) pdf = readFileSync(local);
else {
  const r = await fetch(URL, { signal: AbortSignal.timeout(60_000) });
  if (!r.ok) throw new Error(`nifc.gov answered ${r.status}`);
  pdf = Buffer.from(await r.arrayBuffer());
}
if (pdf.subarray(0, 5).toString() !== '%PDF-') throw new Error('nifc.gov did not return a PDF');
const report = parseReport(execFileSync('pdftotext', ['-layout', '-enc', 'UTF-8', '-', '-'], { input: pdf, maxBuffer: 20e6 }).toString('utf8'));
const old = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : null;
if (old && old.reportDate > report.reportDate) throw new Error(`Got an older report (${report.reportDate}) than the one saved (${old.reportDate})`);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(report));
console.log(`${report.dateText}: ${report.sections.length} sections, ${report.sections.flatMap((s) => s.blocks).reduce((n, b) => n + (b.t === 'fires' ? b.rows.length : 0), 0)} fires.`);

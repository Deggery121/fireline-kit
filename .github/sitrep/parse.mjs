/**
 * Turns the text of NICC's situation report (pdftotext -layout) into the sections the app shows.
 * Anything that isn't recognized is kept as plain text rather than dropped, so a layout change shows up as ugly text, not missing text.
 */
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const AREA = /^(.+ Area) \(PL (\w+)\)$/;
const UNIT = /(?:^|\s)([A-Z]{2}-[A-Z0-9]{2,5})\s+(.+)$/;
const FIRE_KEYS = ['acres', 'acresChange', 'pct', 'ctn', 'est', 'people', 'peopleChange', 'crews', 'engines', 'heli', 'lost', 'cost', 'own'];
const FIRE_HEAD = /^(Total Chge in|Incident Name\s+Unit|Acres\s+Acres\s+PPL)/;
const NARRATIVE = /^(\* )?[^.,]+, .+?\. (CIMT|Started|Transfer|\S+ miles? )/;
/** Link titles whose links are lost in plain text. */
const LINK_ONLY = /^(Understanding the IMSR|IMSR Map|National Predictive Services Outlook|National Weather Service|Short Range Forecast Discussion|6 Minutes for Safety)/;
const cells = (l) => l.trim().split(/\s{2,}/);

export function parseReport(text) {
  // pdftotext starts each page with a form feed; remember which lines open a page.
  const lines = text.replace(/\r/g, '').split('\n').map((raw) => ({ page: raw.startsWith('\f'), x: raw.replace(/\f/g, '').trim() }));
  const date = lines.slice(0, 12).map((l) => /^\w+,? ([A-Z][a-z]+) (\d{1,2}), (\d{4})\b/.exec(l.x)).find(Boolean);
  const month = date ? MONTHS.indexOf(date[1].toLowerCase()) + 1 : 0;
  if (!month) throw new Error('No report date found: the PDF layout may have changed.');
  const reportDate = `${date[3]}-${String(month).padStart(2, '0')}-${date[2].padStart(2, '0')}`;
  const at = lines.findIndex((l) => l.x === date[0] || l.x.startsWith(date[0]));
  const pl = /National Preparedness Level (\w+)/.exec(text)?.[1] ?? '';

  const sections = [];
  let sec, para, fires, orphan, table;
  const add = (b) => { sec.blocks.push(b); return b; };
  const endPara = () => { if (para) add({ t: 'p', x: para.join(' ') }); para = null; };
  const endOrphan = () => { if (orphan.length) add({ t: 'p', x: orphan.join(' ') }); orphan = []; };
  const close = () => { endPara(); endOrphan(); fires = null; table = null; };
  const open = (title, area = '', level = '') => { if (sec) close(); sec = { area, pl: level, title, blocks: [] }; sections.push(sec); };
  orphan = [];
  open('National fire activity');

  for (let i = at + 1; i < lines.length; i++) {
    const { page, x } = lines[i];
    if (!x) { endPara(); if (table && !table.sparse) table = null; continue; }
    if (/^National Preparedness Level/.test(x) || /^National Fire Activity:?$/.test(x)) continue;
    let m;
    if ((m = AREA.exec(x))) { open(m[1], m[1], m[2]); continue; }
    if (/^Active Incident Resource Summary$/.test(x)) { open('Resources on active incidents'); continue; }
    if ((m = /^Fires and Acres (Yesterday|Year-to-Date)/.exec(x))) { open(`Fires and acres ${m[1].toLowerCase()}`); continue; }
    if (/^Predictive Services Discussion/.test(x)) { open('Predictive services'); continue; }
    if (LINK_ONLY.test(x)) { endPara(); continue; }

    if (/^Fire Activity and Teams Assigned\s+Totals$/.test(x)) { close(); table = add({ t: 'table', rows: [cells(x)] }); continue; }
    if (/^Ten Year Average\s/.test(x)) { open('Ten-year average'); table = add({ t: 'table', rows: [cells(x)] }); continue; }
    if (/^(Cumulative|GACC|Acres|Personnel)\b/.test(x) && sec.title.startsWith('Resources')) continue;
    if ((m = /^([A-Z]{4}|Total)\s+(?=\S+\s+\S+)(.+)$/.exec(x)) && sec.title.startsWith('Resources')) {
      const v = m[2].split(/\s+/), base = ['Incidents', 'Acres', 'Crews', 'Engines', 'Helicopters', 'People', 'Change'];
      if (v.length === 7 || v.length === 8) {
        table ??= add({ t: 'table', rows: [['Center', ...(v.length === 8 ? ['PL'] : []), ...base]] });
        table.sparse = true; table.rows.push([m[1], ...v]); continue;
      }
    }
    if (sec.title.startsWith('Fires and acres')) {
      if (/^(Fires\/|Acres)$/.test(x)) continue;
      if (/^Geographic Area\s/.test(x)) { if (!table) { table = add({ t: 'table', rows: [['Area', '', ...cells(x).slice(1)]] }); table.sparse = true; } continue; }
      if (table && (m = /^(.*?)\s+(FIRES|ACRES):?\s+([\d,\s-]+)$/.exec(x))) { table.rows.push([m[1] === 'TOTAL' ? 'Total' : m[1], m[2] === 'FIRES' ? 'Fires' : 'Acres', ...m[3].trim().split(/\s+/)]); continue; }
    }

    if (FIRE_HEAD.test(x)) { endPara(); table = null; if (!fires) { fires = add({ t: 'fires', rows: [] }); } continue; }
    if (fires) {
      const u = UNIT.exec(x), v = u ? u[2].split(/\s+/) : [];
      if (u && v.length === FIRE_KEYS.length) {
        const own = x.slice(0, u.index).trim();
        const wrapped = !own;                       // a long name is printed on the lines above and below its row
        const name = wrapped ? orphan.join(' ') : own;
        if (wrapped) orphan = []; else endOrphan();
        fires.rows.push({ name, unit: u[1], ...Object.fromEntries(FIRE_KEYS.map((k, j) => [k, v[j]])) });
        fires.wrapped = wrapped;
        continue;
      }
      if (u) { add({ t: 'p', x: x.replace(/\s+/g, ' ') }); continue; }
      if (/ [–-] /.test(x)) { endOrphan(); add({ t: 'p', x }); fires.wrapped = false; continue; } // unit code legend
      if (fires.wrapped) { fires.rows.at(-1).name += ` ${x}`; fires.wrapped = false; continue; }
      orphan.push(x); continue;
    }
    if (table && cells(x).length > 1) { table.rows.push(cells(x)); continue; }
    table = null;
    // A paragraph can end at the bottom of a page with no blank line after it: a short last line, or a new
    // "Fire name, unit. N miles ..." opening, gives it away.
    const last = para?.at(-1);
    if (page && last && /[.!?]$/.test(last) && (last.length < 85 || NARRATIVE.test(x))) endPara();
    (para ??= []).push(x);
  }
  close();
  for (const s of sections) for (const b of s.blocks) { delete b.wrapped; delete b.sparse; }
  const out = sections.filter((s) => (s.blocks = s.blocks.filter((b) => b.t === 'p' || b.rows.length)).length);
  if (!out.some((s) => s.title.startsWith('Resources')) || !out.some((s) => s.title.startsWith('Fires and acres'))) throw new Error('Expected tables not found: the PDF layout may have changed.');
  return { v: 1, reportDate, dateText: date[0], pl, sections: out };
}

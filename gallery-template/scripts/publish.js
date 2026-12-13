// Runs in GitHub Actions: reads an approved issue and adds the widget to the gallery.
const fs = require('fs');
const body = process.env.ISSUE_BODY || '', num = process.env.ISSUE_NUMBER, author = process.env.ISSUE_AUTHOR || 'unknown';
const m = body.match(/```json\s*([\s\S]*?)```/); if (!m) throw new Error('No JSON in the issue');
const { meta = {}, widget } = JSON.parse(m[1]);
const TYPES = ['clock', 'analog', 'battery', 'cpu', 'ram', 'media', 'count', 'text', 'custom', 'group', 'dock', 'image', 'island', 'vinyl', 'player', 'apps'];
const BAD = /<script|<iframe|<object|<embed|<link|<meta|javascript:|\bon\w+\s*=|url\(\s*['"]?https?:|(src|href)\s*=\s*['"]?https?:/i;
function check(w, d = 0) {
  if (!w || !TYPES.includes(w.type) || d > 4) throw new Error('Invalid widget type');
  if (BAD.test(JSON.stringify(w.o || {}))) throw new Error('Suspicious content in the widget');
  if ((w.type === 'dock' || w.type === 'apps') && (w.o.items || []).some(i => i.path || i.uwp)) throw new Error('App paths are not allowed');
  (w.o && w.o.children || []).forEach(c => check(c, d + 1));
}
check(widget);
const name = String(meta.name || 'Widget').slice(0, 60), description = String(meta.description || '').slice(0, 300);
const tags = [].concat(meta.tags || []).map(t => String(t).slice(0, 20)).slice(0, 8);
const id = (name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'widget') + '-' + num;
fs.mkdirSync('widgets', { recursive: true });
fs.writeFileSync(`widgets/${id}.json`, JSON.stringify({ meta: { name, description, tags, author }, widget }, null, 1));
const idx = JSON.parse(fs.readFileSync('index.json', 'utf8'));
idx.push({ id, name, author, description, tags, created: new Date().toISOString().slice(0, 10) });
fs.writeFileSync('index.json', JSON.stringify(idx, null, 1));
console.log('Added', id);

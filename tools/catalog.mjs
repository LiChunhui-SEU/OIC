import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../database/', import.meta.url);
const read = file => JSON.parse(readFileSync(new URL(file, root), 'utf8'));
const list = dir => readdirSync(new URL(dir, root)).sort();
const schema = read('series.schema.json');
const vna = read('vna.json');
const contract = read('operations/vna.sparameter.read_existing.json');
const models = new Map();

function checkUrl(url) {
  const parsed = new URL(url);
  assert(parsed.protocol === 'https:' && !parsed.username && !parsed.password, url);
}

function add(model, item) {
  const key = model.toUpperCase();
  assert(model.trim() === model && key && !models.has(key), 'Invalid or duplicate model ' + model);
  assert(schema.properties.category.enum.includes(item.category), model);
  assert(schema.properties.brand.enum.includes(item.brand), model);
  assert(item.operations.length && item.note, model);
  const ids = new Set();
  for (const op of item.operations) {
    const label = model + '/' + op.id;
    assert(op.id && !ids.has(op.id), label);
    ids.add(op.id);
    assert(op.title && op.unit && op.group && ['r', 'rw', 'w'].includes(op.access), label);
    assert(op.scpi && /^[A-Z0-9:*][A-Za-z0-9:?' ,.<>{}_|-]+$/.test(op.scpi), label);
    assert(op.locator || (Number.isInteger(op.page) && op.page > 0), label);
    checkUrl(op.reference || item.manual.url);
  }
  models.set(key, { model, ...item });
}

for (const vendor of list('vendors')) {
  for (const file of list('vendors/' + vendor).filter(f => f.endsWith('.json'))) {
    const path = 'vendors/' + vendor + '/' + file;
    const d = read(path);
    assert(d.operation_id === contract.id && vna.models.includes(d.model), path);
    for (const source of d.sources) checkUrl(source.url);
    for (const q of d.example_queries) assert(d.sources.some(s => s.id === q.source_id), path);
    const operations = vna.operations.filter(o => Object.hasOwn(o.profiles, d.model))
      .map(({ profiles, ...op }) => ({ ...op, ...profiles[d.model] }));
    add(d.model, { brand: d.brand === 'Rohde & Schwarz' ? 'R&S' : d.brand,
      series: d.series, category: d.category, note: d.note, path, operations });
  }
}
assert.deepEqual(new Set(models.keys()), new Set(vna.models));
for (const op of vna.operations) {
  for (const model of Object.keys(op.profiles)) assert(models.has(model), model);
}

for (const file of list('series').filter(f => f.endsWith('.json'))) {
  const path = 'series/' + file;
  const s = read(path);
  assert(s.series && s.models.length && s.manual.edition, path);
  assert(s.evidence.manual && s.evidence.hardware === false && s.evidence.replay === false, path);
  checkUrl(s.manual.url);
  assert(Boolean(s.inherits) !== Boolean(s.operations), path);
  const source = s.inherits && models.get(s.inherits);
  if (s.inherits) assert(source?.brand === s.brand && source.category === s.category, path);
  for (const model of s.models) {
    if (source) {
      const [lo, hi] = s.ranges[model];
      assert(lo > 0 && hi > lo, model);
    }
    const { brand, category, series, note, manual } = s;
    add(model, { brand, category, series, note, manual, path,
      operations: source ? source.operations : s.operations });
  }
}

export const catalog = [...models.values()];
export function stats() {
  const commands = catalog.flatMap(d => d.operations.map(o => o.scpi));
  return { vendors: new Set(catalog.map(d => d.brand)).size, models: models.size,
    bindings: commands.length, templates: new Set(commands).size };
}

function main([model, id]) {
  if (!model || model === '--check') {
    console.log(stats());
    if (!model) console.log('Usage: node tools/catalog.mjs MODEL [OPERATION]');
    return;
  }
  const device = models.get(model.toUpperCase());
  if (!device) {
    console.error('Unknown model: ' + model);
    process.exitCode = 1;
    return;
  }
  const matches = device.operations.filter(op => !id || op.id.toLowerCase() === id.toLowerCase());
  if (!matches.length) {
    console.error('Unknown operation for ' + device.model + ': ' + id);
    process.exitCode = 1;
    return;
  }
  console.log(device.brand, device.model, device.series);
  console.log(device.note);
  for (const op of matches) {
    console.log([op.id, op.access, op.scpi, op.title, op.unit].join('\t'));
    if (id) console.log(op.locator || 'p.' + op.page, op.reference || device.manual.url);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv.slice(2));

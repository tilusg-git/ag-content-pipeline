#!/usr/bin/env node
/* Accountability Guild: give every Content Pipeline card a work-type tag.
 *
 * The Asana connector can't create or apply tags, so this uses the REST API with
 * the token in secrets/asana-token.txt (gitignored, never committed).
 *
 *   node scripts/asana_type_tags.js           dry run: prints what would change
 *   node scripts/asana_type_tags.js --apply   creates missing tags, tags the cards
 *
 * The type comes from the card's "TYPE:" line, or its [Prefix] if there is none.
 * A card that already has a type tag is left alone, so it is safe to re-run and
 * never undoes a tag changed by hand. It only adds tags; it edits nothing else.
 */
const fs = require('fs');
const path = require('path');

const PROJECT = '1218128111784157';
const WORKSPACE = '1215347525908131';
const TOKEN_PATH = path.join(__dirname, '..', 'secrets', 'asana-token.txt');
const APPLY = process.argv.includes('--apply');

const TAGS = {
  'Social Post': 'light-blue',
  'Blog Post': 'light-green',
  'Web Page': 'light-purple',
  'Launch Listing': 'light-orange',
  'Site Fix': 'light-warm-gray',
};
const BY_TYPE = {
  social: 'Social Post',
  blog: 'Blog Post',
  'topical-pillar': 'Web Page',
  'product-pillar': 'Web Page',
  'launch-listing': 'Launch Listing',
  'site-fix': 'Site Fix',
};
const BY_PREFIX = [
  [/^\[(topical|product) pillar\]/i, 'Web Page'],
  [/^\[blog( rewrite)?\]/i, 'Blog Post'],
  [/^\[launch\]/i, 'Launch Listing'],
  [/^\[site fix\]/i, 'Site Fix'],
  [/^\[(quote|product|product idea|field notes|study|long-form|one-liner|video)\]/i, 'Social Post'],
];

if (!fs.existsSync(TOKEN_PATH)) {
  console.error(`Missing ${TOKEN_PATH}: save an Asana personal access token there first.`);
  process.exit(1);
}
const TOKEN = fs.readFileSync(TOKEN_PATH, 'utf8').trim();

async function api(method, route, data) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(`https://app.asana.com/api/1.0${route}`, {
      method,
      headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
      body: data ? JSON.stringify({ data }) : undefined,
    });
    if (res.status === 429 && attempt < 5) {
      const seconds = Number(res.headers.get('retry-after')) || 10;
      await new Promise((r) => setTimeout(r, seconds * 1000));
      continue;
    }
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      const why = (json.errors || []).map((e) => e.message).join('; ');
      throw new Error(`${method} ${route.split('?')[0]}: ${res.status} ${why}`);
    }
    return json;
  }
}

async function getAll(route) {
  const items = [];
  let offset = '';
  do {
    const page = await api('GET', `${route}&limit=100${offset && `&offset=${encodeURIComponent(offset)}`}`);
    items.push(...page.data);
    offset = page.next_page ? page.next_page.offset : '';
  } while (offset);
  return items;
}

const fromNotes = (task) => {
  const m = /^\s*TYPE:\s*([a-z-]+)[ \t]*$/im.exec(task.notes || '');
  return m && BY_TYPE[m[1].toLowerCase()];
};
const fromTitle = (task) => (BY_PREFIX.find(([re]) => re.test(task.name)) || [])[1];

(async () => {
  const tasks = await getAll(`/projects/${PROJECT}/tasks?opt_fields=name,notes,tags.name`);
  const counts = {};
  const todo = [];
  let already = 0;
  let problems = 0;

  for (const task of tasks) {
    const existing = task.tags.map((t) => t.name).filter((n) => n in TAGS);
    if (existing.length) { already++; continue; }
    const a = fromNotes(task);
    const b = fromTitle(task);
    const tag = a || b;
    if (!tag) { problems++; console.log(`UNCLASSIFIED  ${task.gid}  ${task.name}`); continue; }
    if (a && b && a !== b) console.log(`MISMATCH  TYPE line says ${a}, title says ${b} (using ${a})  ${task.gid}  ${task.name}`);
    counts[tag] = (counts[tag] || 0) + 1;
    todo.push({ task, tag });
  }
  console.log(`${tasks.length} cards, ${already} already tagged, ${todo.length} to tag:`, counts);
  if (!APPLY) { console.log('Dry run. Add --apply to tag them.'); return; }

  const gids = {};
  for (const t of await getAll(`/workspaces/${WORKSPACE}/tags?opt_fields=name`)) {
    if (t.name in TAGS && !gids[t.name]) gids[t.name] = t.gid;
  }
  for (const tag of Object.keys(counts)) {
    if (gids[tag]) continue;
    const made = await api('POST', `/workspaces/${WORKSPACE}/tags`, { name: tag, color: TAGS[tag] });
    gids[tag] = made.data.gid;
    console.log(`Created tag "${tag}"`);
  }
  let done = 0;
  const queue = [...todo];
  const worker = async () => {
    for (let item; (item = queue.shift());) {
      const { task, tag } = item;
      try {
        await api('POST', `/tasks/${task.gid}/addTag`, { tag: gids[tag] });
        done++;
      } catch (e) {
        problems++;
        console.log(`FAILED  ${task.gid}  ${task.name}  ${e.message}`);
      }
    }
  };
  await Promise.all(Array.from({ length: 5 }, worker)); // 5 at a time, gentle on Asana's limits
  console.log(`Tagged ${done} of ${todo.length}.`);
  if (problems) process.exitCode = 1;
})().catch((e) => { console.error(e.message); process.exit(1); });

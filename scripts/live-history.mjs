// Adds today's totals to live/history.json so the stats can be charted over time.
// The workflow puts the saved history there first. One row per day (Los Angeles time);
// later runs on the same day update that row. If the saved file looks wrong this stops
// with an error, so the publish step never replaces good history with bad.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const FILE = 'live/history.json';
const read = (name) => (existsSync(`live/${name}.json`) ? JSON.parse(readFileSync(`live/${name}.json`, 'utf8')) : null);

const history = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : { days: [] };
if (!Array.isArray(history.days)) throw new Error('history.json has no days list, not touching it');
const before = history.days.length;

// totals only, never what was watched or played
const pick = (o, keys) => (o ? Object.fromEntries(keys.filter((k) => Number.isFinite(o[k])).map((k) => [k, o[k]])) : {});
const today = {
  anime: pick(read('anime'), ['entries', 'completed', 'episodes', 'planToWatch']),
  xbox: pick(read('xbox'), ['gamerscore', 'gamesPlayed', 'achievements', 'completed']),
  music: pick(read('music'), ['scrobbles']),
};

const date = process.env.HISTORY_DATE || new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
let row = history.days.find((d) => d.date === date);
if (!row) history.days.push((row = { date }));
// a feed that failed this run keeps whatever was saved earlier today
for (const [name, values] of Object.entries(today)) if (Object.keys(values).length) row[name] = { ...row[name], ...values };

history.days.sort((a, b) => a.date.localeCompare(b.date));
if (history.days.length < before) throw new Error('history got shorter, stopping');
writeFileSync(FILE, JSON.stringify(history, null, 1));
console.log(`history: ${history.days.length} days, latest ${date}`);

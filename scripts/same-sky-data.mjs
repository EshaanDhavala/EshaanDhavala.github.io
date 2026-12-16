// Copy what the Same Sky demo needs from that repo: node scripts/same-sky-data.mjs ../Same_Sky
// Takes the first 40 skies, in order, whose first chat is at most 5 messages, so it fits on a phone. Wins and losses both stay in.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const from = `${process.argv[2]}/web/data`, to = 'public/data/same-sky';
const read = (f) => JSON.parse(readFileSync(`${from}/${f}`, 'utf8'));
const short = (e) => e.filter(([, said]) => typeof said === 'string').length <= 5;
mkdirSync(to, { recursive: true });
const skies = read('boards.json').filter((b) => b.games.length && short(b.games[0].e)).slice(0, 40).map(({ v, won, of, games }) => ({ v, won, of, e: games[0].e }));
const { fifths, ai_alone, facts_alone, games_per_board } = read('results.json');
writeFileSync(`${to}/skies.json`, JSON.stringify(skies));
writeFileSync(`${to}/result.json`, JSON.stringify({ fifths, ai_alone, facts_alone, games_per_board }));
console.log(skies.length, 'skies');

import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const folder = new URL('../public/data/download/', import.meta.url);
const read = (name) => readFileSync(new URL(name, folder), 'utf8');
const csvs = readdirSync(folder).filter((name) => name.endsWith('.csv'));
const rows = (name) => read(name).trim().split('\n').slice(1);

describe('the files to download', () => {
  it('have nothing that says who a player is', () => {
    assert.equal(csvs.length, 6);
    for (const name of csvs) {
      const text = read(name);
      // Steam and Discord IDs are 17 to 20 digits.
      assert.doesNotMatch(text, /\d{17}/, name);
      assert.doesNotMatch(text.split('\n')[0], /steam|discord|name|invite|account|_id\b/i, name);
    }
  });

  it('have at least 10 players alike in every row of players.csv', () => {
    const counts = new Map();
    for (const row of rows('players.csv')) counts.set(row, (counts.get(row) ?? 0) + 1);
    assert.equal(rows('players.csv').length, 14064);
    assert.ok(Math.min(...counts.values()) >= 10);
  });

  it('agree with the numbers on the page', () => {
    const { totals, weeks } = JSON.parse(readFileSync(new URL('../public/data/lifetime.json', import.meta.url), 'utf8'));
    assert.equal(rows('matches.csv').length, totals.matches);
    assert.equal(rows('daily.csv').length, totals.days);
    assert.deepEqual(rows('weekly.csv').map((r) => Number(r.split(',')[1])), weeks.map((w) => w.players));
  });

  it('give the average visit shown on the page', () => {
    const { average_stay_minutes: shown } = JSON.parse(readFileSync(new URL('../public/data/lifetime.json', import.meta.url), 'utf8'));
    const [header] = read('daily.csv').split('\n');
    const [stays, average] = ['stays', 'average_stay_minutes'].map((name) => header.split(',').indexOf(name));
    const days = rows('daily.csv').map((row) => row.split(',')).filter((row) => row[average] !== '');
    const total = days.reduce((n, row) => n + Number(row[stays]) * Number(row[average]), 0);
    assert.ok(Math.abs(total / days.reduce((n, row) => n + Number(row[stays]), 0) - shown) < 0.1);
  });

  it('are all linked from the page', () => {
    const page = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
    for (const name of readdirSync(folder)) assert.ok(page.includes(`data/download/${name}`), name);
  });
});

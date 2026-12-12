// Emberdeck engine: run state, the branching spire map, and turn-based combat.
// Pure logic (no DOM) so it can be exercised headlessly; ui.js renders it.
import { Rng } from './rng.js';
import { CARDS, STARTER_DECK, REWARD_POOL, ENEMIES, ENCOUNTERS, RELICS } from './data.js';

export const FLOORS = 13; // rows 0..11 of rooms, row 12 is the Warden
let uid = 1;

export function cardInstance(id) { return { uid: uid++, id, up: false }; }
export function cardDef(inst) {
  const base = CARDS[inst.id];
  return inst.up && base.up ? { ...base, ...base.up } : base;
}
export function cardText(inst) {
  const d = cardDef(inst);
  return d.text.replace(/\{(\w+)\}/g, (_, k) => `<b>${d[k] ?? ''}</b>`);
}
export function cardName(inst) { return CARDS[inst.id].name + (inst.up ? '+' : ''); }

export function newRun(seedText) {
  const rng = new Rng(seedText);
  const run = {
    seed: seedText, rng, hp: 78, maxHp: 78, gold: 99,
    deck: STARTER_DECK.map(cardInstance), relics: [], floor: -1,
    map: buildMap(rng), nodeId: null, battlesWon: 0, cardsPlayed: 0, over: null,
  };
  return run;
}

// Branching map: each row holds 3-4 rooms; every room links to 1-2 rooms above.
export function buildMap(rng) {
  const rows = [];
  for (let r = 0; r < FLOORS - 1; r++) {
    const count = r === 0 ? 3 : rng.int(3, 4);
    const row = [];
    for (let i = 0; i < count; i++) {
      let type = 'battle';
      if (r === FLOORS - 2) type = 'rest';            // camp before the boss
      else if (r > 0) type = rng.weighted([
        ['battle', 46], ['elite', r > 3 ? 13 : 0], ['shop', 12],
        ['rest', 12], ['event', 17] ]);
      row.push({ id: `r${r}n${i}`, row: r, col: i, cols: count, type, next: [], done: false });
    }
    rows.push(row);
  }
  rows.push([{ id: 'boss', row: FLOORS - 1, col: 0, cols: 1, type: 'boss', next: [], done: false }]);
  for (let r = 0; r < FLOORS - 1; r++) {
    const cur = rows[r], nxt = rows[r + 1];
    for (const node of cur) {
      const x = (node.col + 0.5) / node.cols;
      const sorted = nxt.slice().sort((a, b) =>
        Math.abs((a.col + 0.5) / a.cols - x) - Math.abs((b.col + 0.5) / b.cols - x));
      node.next = [sorted[0].id];
      if (sorted[1] && rng.chance(0.55)) node.next.push(sorted[1].id);
    }
    // guarantee every room above is reachable from somewhere
    for (const up of nxt) {
      if (!cur.some(n => n.next.includes(up.id))) {
        const x = (up.col + 0.5) / up.cols;
        const near = cur.slice().sort((a, b) =>
          Math.abs((a.col + 0.5) / a.cols - x) - Math.abs((b.col + 0.5) / b.cols - x))[0];
        near.next.push(up.id);
      }
    }
  }
  return rows;
}
export function nodeById(run, id) {
  for (const row of run.map) for (const n of row) if (n.id === id) return n;
  return null;
}
export function availableNodes(run) {
  if (!run.nodeId) return run.map[0];
  return nodeById(run, run.nodeId).next.map(id => nodeById(run, id));
}

export function encounterFor(run, node) {
  const r = node.row;
  const table = node.type === 'boss' ? ENCOUNTERS.boss
    : node.type === 'elite' ? ENCOUNTERS.elite
    : r < 3 ? ENCOUNTERS.early : r < 8 ? ENCOUNTERS.mid : ENCOUNTERS.late;
  return run.rng.pick(table).map(id => makeEnemy(run, id, r));
}
function makeEnemy(run, id, row) {
  const def = ENEMIES[id];
  const hp = run.rng.int(def.hp[0], def.hp[1]) + (def.boss || def.elite ? 0 : Math.floor(row * 0.8));
  return { id, name: def.name, art: def.art, hp, maxHp: hp, block: 0,
    poison: 0, weak: 0, vuln: 0, strength: 0, intent: null, lastMove: -1,
    elite: !!def.elite, boss: !!def.boss };
}
export function rollIntent(run, foe) {
  const moves = ENEMIES[foe.id].moves;
  let i = run.rng.int(0, moves.length - 1);
  if (i === foe.lastMove && moves.length > 2 && run.rng.chance(0.7)) i = (i + 1) % moves.length;
  foe.lastMove = i;
  foe.intent = moves[i];
  return foe.intent;
}
export function intentText(foe) {
  const m = foe.intent;
  if (!m) return '';
  if (m.kind === 'attack') return `${Math.max(0, m.dmg + foe.strength)}`;
  if (m.kind === 'multi') return `${Math.max(0, m.dmg + foe.strength)}x${m.hits}`;
  if (m.kind === 'defend') return `${m.block}`;
  if (m.kind === 'buff') return `+${m.strength} Str`;
  return ''; // debuff: the label alone says it
}

// ---------------- combat ----------------
export function startCombat(run, node) {
  const c = {
    node, foes: encounterFor(run, node), turn: 0, energy: 0, maxEnergy: 3,
    drawPile: run.rng.shuffle(run.deck.map(x => ({ ...x }))),
    hand: [], discard: [], exhaust: [], block: 0,
    strength: 0, dex: 0, thorns: 0, ritual: 0, retainBlock: false,
    poison: 0, weak: 0, vuln: 0, log: [], done: null,
  };
  if (run.relics.includes('crown')) c.maxEnergy = 4;
  if (run.relics.includes('whetstone')) c.strength += 1;
  if (run.relics.includes('plate')) c.block += 8;
  if (run.relics.includes('fang')) c.thorns += 2;
  if (run.relics.includes('vial')) for (const f of c.foes) f.poison += 3;
  for (const f of c.foes) rollIntent(run, f);
  return c;
}
export function drawCards(run, c, n) {
  for (let i = 0; i < n; i++) {
    if (!c.drawPile.length) {
      if (!c.discard.length) return;
      c.drawPile = run.rng.shuffle(c.discard); c.discard = [];
      c.log.push('Discard pile shuffled into the draw pile.');
    }
    if (c.hand.length < 10) c.hand.push(c.drawPile.pop());
  }
}
export function beginTurn(run, c) {
  c.turn++;
  if (!c.retainBlock && c.turn > 1) c.block = 0;
  if (c.ritual) { c.strength += c.ritual; c.log.push(`Living Furnace: +${c.ritual} Strength.`); }
  c.energy = c.maxEnergy + (c.turn === 1 && run.relics.includes('lantern') ? 1 : 0);
  drawCards(run, c, 5 + (c.turn === 1 && run.relics.includes('boots') ? 1 : 0));
}
function hurt(run, c, target, raw, fx) {
  // target: 'hero' or a foe object. Returns HP actually lost.
  let dmg = Math.max(0, Math.floor(raw));
  if (target === 'hero') {
    const blocked = Math.min(c.block, dmg);
    c.block -= blocked; dmg -= blocked;
    run.hp -= dmg;
    fx.push({ who: 'hero', amount: dmg, blocked });
    if (run.hp <= 0) { run.hp = 0; c.done = 'lost'; }
    return dmg;
  }
  const blocked = Math.min(target.block, dmg);
  target.block -= blocked; dmg -= blocked;
  target.hp -= dmg;
  fx.push({ who: target, amount: dmg, blocked });
  if (target.hp <= 0 && !target.dead) { target.dead = true; target.hp = 0; c.log.push(`${target.name} falls!`); }
  return dmg;
}
export function playCard(run, c, handIndex, targetFoe) {
  const inst = c.hand[handIndex];
  if (!inst) return null;
  const d = cardDef(inst);
  if (d.cost > c.energy) return null;
  const needsTarget = d.type === 'attack' || d.poison || d.doublePoison || d.weak || d.vuln;
  const living = c.foes.filter(f => !f.dead);
  let target = targetFoe && !targetFoe.dead ? targetFoe : living[0];
  if (needsTarget && !d.all && !target) return null;
  c.energy -= d.cost;
  c.hand.splice(handIndex, 1);
  run.cardsPlayed++;
  const fx = [];
  const targets = d.all ? living : [target];
  if (d.dmg) {
    for (const t of targets) {
      for (let h = 0; h < (d.hits || 1); h++) {
        if (t.dead) break;
        let dmg = d.dmg + c.strength;
        if (c.weak) dmg = Math.floor(dmg * 0.75);
        if (t.vuln) dmg = Math.floor(dmg * 1.5);
        hurt(run, c, t, dmg, fx);
      }
    }
  }
  for (const t of targets) {
    if (!t || t.dead) continue;
    if (d.poison) t.poison += d.poison;
    if (d.weak) t.weak += d.weak;
    if (d.vuln) t.vuln += d.vuln;
    if (d.doublePoison) t.poison *= 2;
  }
  if (d.block) c.block += d.block + c.dex;
  if (d.strength) c.strength += d.strength;
  if (d.dex) c.dex += d.dex;
  if (d.thorns) c.thorns += d.thorns;
  if (d.ritual) c.ritual += d.ritual;
  if (d.retainBlock) c.retainBlock = true;
  if (d.energy) c.energy += d.energy;
  if (d.draw) drawCards(run, c, d.draw);
  if (d.heal) { run.hp = Math.min(run.maxHp, run.hp + d.heal); fx.push({ who: 'hero', heal: d.heal }); }
  if (d.selfDmg) hurt(run, c, 'hero', d.selfDmg, fx);
  (d.exhaust || d.type === 'power' ? c.exhaust : c.discard).push(inst);
  c.log.push(`Played <b>${cardName(inst)}</b>.`);
  if (c.foes.every(f => f.dead)) c.done = 'won';
  return fx;
}
export function endTurn(run, c) {
  const fx = [];
  c.discard.push(...c.hand); c.hand = [];
  for (const foe of c.foes) {
    if (foe.dead || c.done) continue;
    if (foe.poison > 0) {
      hurt(run, c, foe, foe.poison, fx);
      fx[fx.length - 1].poison = true;
      foe.poison = Math.max(0, foe.poison - 1);
      if (foe.dead) continue;
    }
    foe.block = 0;
    const m = foe.intent;
    if (m.kind === 'attack' || m.kind === 'multi') {
      for (let h = 0; h < (m.hits || 1); h++) {
        let dmg = m.dmg + foe.strength;
        if (foe.weak) dmg = Math.floor(dmg * 0.75);
        if (c.vuln) dmg = Math.floor(dmg * 1.5);
        const before = run.hp;
        hurt(run, c, 'hero', dmg, fx);
        if (c.thorns && run.hp < before + 999) hurt(run, c, foe, c.thorns, fx);
        if (c.done) break;
      }
      c.log.push(`${foe.name} attacks.`);
    } else if (m.kind === 'defend') {
      foe.block += m.block; c.log.push(`${foe.name} braces (+${m.block} Block).`);
    } else if (m.kind === 'buff') {
      foe.strength += m.strength || 0; c.log.push(`${foe.name}: ${m.label} (+${m.strength} Strength).`);
    } else if (m.kind === 'debuff') {
      if (m.weak) c.weak += m.weak;
      if (m.vuln) c.vuln += m.vuln;
      if (m.poison) c.poison += m.poison;
      c.log.push(`${foe.name}: ${m.label}.`);
    }
    if (foe.weak) foe.weak--;
    if (foe.vuln) foe.vuln--;
    if (!foe.dead) rollIntent(run, foe);
  }
  if (c.poison > 0 && !c.done) {
    hurt(run, c, 'hero', c.poison, fx);
    fx[fx.length - 1].poison = true;
    c.poison = Math.max(0, c.poison - 1);
  }
  if (c.weak) c.weak--;
  if (c.vuln) c.vuln--;
  if (!c.done && c.foes.every(f => f.dead)) c.done = 'won';
  if (!c.done) beginTurn(run, c);
  return fx;
}

// ---------------- rewards / shop / relics ----------------
export function rollCardChoices(run, n) {
  const out = [];
  const seen = new Set();
  while (out.length < n) {
    const rarity = run.rng.weighted([['common', 58], ['uncommon', 32], ['rare', 10]]);
    const pool = REWARD_POOL.filter(id => CARDS[id].rarity === rarity && !seen.has(id));
    if (!pool.length) continue;
    const id = run.rng.pick(pool);
    seen.add(id); out.push(cardInstance(id));
  }
  return out;
}
export function battleGold(run, node) {
  let gold = node.type === 'elite' ? run.rng.int(55, 80) : run.rng.int(14, 28);
  if (run.relics.includes('purse')) gold = Math.floor(gold * 1.25);
  return gold;
}
export function rollRelic(run) {
  const pool = Object.keys(RELICS).filter(id => !run.relics.includes(id));
  return pool.length ? run.rng.pick(pool) : null;
}
export function gainRelic(run, id) {
  if (!id || run.relics.includes(id)) return;
  run.relics.push(id);
  if (id === 'heart') { run.maxHp += 8; run.hp += 8; }
  if (id === 'crown') { run.maxHp = Math.max(10, run.maxHp - 10); run.hp = Math.min(run.hp, run.maxHp); }
}
export function cardPrice(inst) {
  const r = CARDS[inst.id].rarity;
  return r === 'rare' ? 150 : r === 'uncommon' ? 90 : 55;
}

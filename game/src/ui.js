// Emberdeck UI: screens (title, map, combat, reward, shop, rest, event, end),
// card rendering, targeting, keyboard/mouse/touch input and floating numbers.
import { CARDS, RELICS, EVENTS } from './data.js';
import { icon, figure, spireArt } from './art.js';
import { sfx, startDrone, setSound, soundOn } from './audio.js';
import {
  newRun, nodeById, availableNodes, startCombat, beginTurn, playCard, endTurn,
  cardDef, cardText, cardName, cardInstance, rollCardChoices, battleGold,
  rollRelic, gainRelic, cardPrice, intentText, FLOORS,
} from './engine.js';

const $ = sel => document.querySelector(sel);
const NODE_ICON = { battle:'sword', elite:'axe', shop:'purse', rest:'stoke', event:'catalyst', boss:'crown' };
const NODE_NAME = { battle:'Battle', elite:'Elite', shop:'Shop', rest:'Campfire', event:'Mystery', boss:'THE WARDEN' };
const INTENT_ICON = { attack:'attack', multi:'multi', defend:'defendI', buff:'buffI', debuff:'debuffI' };

export class Emberdeck {
  constructor() {
    this.run = null; this.combat = null; this.selected = -1;
    this.screen = 'title'; this.shop = null; this.pendingReward = null;
    this.bindChrome();
    document.addEventListener('keydown', e => this.onKey(e));
  }
  bindChrome() {
    $('#btn-deck').onclick = () => { sfx.click(); this.showDeck(); };
    $('#btn-map').onclick = () => { sfx.click(); if (this.run) this.showMapOverlay(); };
    $('#btn-help').onclick = () => { sfx.click(); this.showHelp(); };
    $('#btn-sound').onclick = e => {
      setSound(!soundOn);
      e.target.textContent = soundOn ? 'Sound on' : 'Sound off';
    };
    $('#overlay').addEventListener('click', e => {
      if (e.target.id === 'overlay') this.closeOverlay();
    });
  }
  hint(html) { $('#hintbar').innerHTML = html; }
  syncTop() {
    const r = this.run;
    $('#deckcount').textContent = r ? r.deck.length : 0;
    $('#runstats').innerHTML = r ? `
      <span class="stat hp">HP <b>${r.hp}/${r.maxHp}</b></span>
      <span class="stat gold">Gold <b>${r.gold}</b></span>
      <span class="stat floor">Floor <b>${Math.max(1, r.floor + 1)}/${FLOORS}</b></span>
      <span class="stat">Seed <b>${r.seed}</b></span>` : '';
    $('#relicbar').innerHTML = r ? r.relics.map(id =>
      `<div class="relic" data-tip="<b>${RELICS[id].name}</b> — ${RELICS[id].text}">${icon(RELICS[id].art)}</div>`
    ).join('') : '';
  }

  // ---------- title ----------
  showTitle(seed = '') {
    this.screen = 'title'; this.run = null; this.combat = null; this.syncTop();
    $('#stage').innerHTML = `
    <div class="screen">
      ${spireArt()}
      <h1 class="title">EMBERDECK</h1>
      <div class="subtitle">ASCENT OF THE CINDER SPIRE</div>
      <p style="max-width:720px;font-size:17.5px;line-height:1.55;color:var(--bone-dim)">
        A roguelike deckbuilder. Climb 13 floors of a burning spire: draft cards after
        every battle, read each enemy's intent before it lands, spend gold, hoard relics —
        and fell <b style="color:var(--ember2)">The Ashen Warden</b> at the top. Death is permanent; the deck is yours to build.</p>
      <div class="seedrow"><label for="seed">Seed</label>
        <input id="seed" value="${seed}" placeholder="random" maxlength="24">
        <button class="bigbtn" id="btn-start">Begin the Ascent</button></div>
      <div class="howto">
        <div class="panel"><h3>COMBAT</h3>Each turn you draw 5 cards and gain
          <b>3 Energy</b>. Click a card, then click its target. <b>Block</b> absorbs damage
          but expires next turn. Enemies telegraph their <b>intent</b> above their heads.</div>
        <div class="panel"><h3>THE CLIMB</h3>Pick your road on the branching map:
          battles, elites, shops, campfires and mysteries. HP carries between fights —
          rest, heal and upgrade, or push your luck for better cards.</div>
        <div class="panel"><h3>KEYS</h3><b>1–9</b> play a card, <b>Enter</b> ends the turn,
          <b>D</b> views your deck, <b>M</b> the map, <b>Esc</b> cancels. Touch works too.</div>
      </div>
    </div>`;
    this.hint('Press <b>Enter</b> or click <b>Begin the Ascent</b>. Same seed, same spire.');
    const start = () => {
      const s = $('#seed').value.trim() || Math.random().toString(36).slice(2, 8);
      startDrone(); sfx.power(); this.startRun(s);
    };
    $('#btn-start').onclick = start;
    $('#seed').addEventListener('keydown', e => { if (e.key === 'Enter') start(); e.stopPropagation(); });
  }
  startRun(seed) {
    this.run = newRun(seed);
    this.syncTop();
    this.showMap('The spire looms. Choose your first room.');
  }

  // ---------- map ----------
  mapSvg(interactive) {
    const r = this.run, W = 780, H = 648;
    const pos = n => [((n.col + 0.5) / n.cols) * W, H - 34 - (n.row / (FLOORS - 1)) * (H - 76)];
    let edges = '', nodes = '';
    for (const row of r.map) for (const n of row) {
      const [x, y] = pos(n);
      for (const id of n.next) {
        const [x2, y2] = pos(nodeById(r, id));
        const taken = n.done && nodeById(r, id).done;
        edges += `<line class="mapedge${taken ? ' taken' : ''}" x1="${x}" y1="${y}" x2="${x2}" y2="${y2}"/>`;
      }
    }
    const avail = new Set(availableNodes(r).map(n => n.id));
    for (const row of r.map) for (const n of row) {
      const [x, y] = pos(n);
      const cls = ['mapnode', n.type, n.done ? 'done' : '',
        r.nodeId === n.id ? 'here' : '', interactive && avail.has(n.id) ? 'avail' : ''].join(' ');
      const rad = n.type === 'boss' ? 27 : n.type === 'elite' ? 21 : 18;
      nodes += `<g class="${cls}" data-node="${n.id}" transform="translate(${x},${y})">
        <circle class="disc" r="${rad}"></circle>
        <g transform="translate(-13,-13) scale(0.41)">${icon(NODE_ICON[n.type]).replace(/<svg[^>]*>|<\/svg>/g, '')}</g>
        ${n.type === 'boss' ? `<text y="${rad + 18}">THE WARDEN</text>` : ''}
        <title>${NODE_NAME[n.type]} — floor ${n.row + 1}</title></g>`;
    }
    return `<svg id="mapsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Spire map">${edges}${nodes}</svg>`;
  }
  showMap(message = '') {
    this.screen = 'map'; this.combat = null; this.syncTop();
    $('#stage').innerHTML = `<div class="mapwrap">
      <div class="maphead">THE CINDER SPIRE</div>
      <div class="mapsub">${message || 'Choose your road upward.'}</div>
      ${this.mapSvg(true)}
      <div class="maplegend">
        <span><b>Sword</b> Battle</span><span><b>Axe</b> Elite (relic!)</span>
        <span><b>Purse</b> Shop</span><span><b>Flame</b> Campfire</span>
        <span><b>?</b> Mystery</span><span><b>Crown</b> The Ashen Warden</span>
      </div></div>`;
    this.hint('Click a glowing room to enter it. The road only goes up.');
    document.querySelectorAll('.mapnode.avail').forEach(el =>
      el.addEventListener('click', () => this.enterNode(el.dataset.node)));
  }
  enterNode(id) {
    const r = this.run, node = nodeById(r, id);
    r.nodeId = id; r.floor = node.row; node.done = true;
    sfx.click(); this.syncTop();
    if (node.type === 'shop') return this.showShop();
    if (node.type === 'rest') return this.showRest();
    if (node.type === 'event') return this.showEvent();
    this.combat = startCombat(r, node);
    beginTurn(r, this.combat);
    this.selected = -1; this.screen = 'combat';
    this.renderCombat(node.type === 'boss' ? 'THE ASHEN WARDEN' : node.type === 'elite' ? 'ELITE!' : '');
  }

  // ---------- cards ----------
  cardHtml(inst, extra = '', key = '') {
    const d = cardDef(inst);
    return `<div class="card ${d.type} ${d.rarity} ${inst.up ? 'upgraded' : ''} ${extra}" data-uid="${inst.uid}">
      <div class="cost">${d.cost}</div>
      <div class="cname">${cardName(inst)}</div>
      <div class="ctype">${d.type} · ${d.rarity}</div>
      <div class="art">${icon(d.art)}</div>
      <div class="ctext">${cardText(inst)}</div>
      ${key ? `<div class="key">${key}</div>` : ''}</div>`;
  }
  statusChips(o, isHero) {
    const chips = [];
    const add = (cls, label, v) => { if (v) chips.push(`<span class="status ${cls}">${label} ${v}</span>`); };
    add('poison', 'Poison', o.poison); add('weak', 'Weak', o.weak);
    add('vuln', 'Vulnerable', o.vuln); add('strength', 'Strength', o.strength);
    if (isHero) { add('dex', 'Dexterity', o.dex); add('thorns', 'Thorns', o.thorns);
      add('ritual', 'Furnace', o.ritual); }
    return chips.join('');
  }

  // ---------- combat ----------
  renderCombat(banner = '') {
    const r = this.run, c = this.combat;
    const foes = c.foes.map((f, i) => {
      const m = f.intent;
      const intent = f.dead ? '' : `<div class="intent ${m.kind === 'defend' ? 'defend' : m.kind === 'buff' || m.kind === 'debuff' ? 'buff' : ''}">
        ${icon(INTENT_ICON[m.kind])}<span>${intentText(f)}${m.label ? ' ' + m.label : ''}</span></div>`;
      return `<div class="foe ${f.boss ? 'boss' : ''} ${f.dead ? 'dead' : ''} ${this.selected >= 0 && !f.dead ? 'targetable' : ''}" data-foe="${i}">
        ${intent}<div>${figure(f.art)}</div>
        <div class="nameplate">${f.name}</div>
        <div class="hpbar"><div class="fill" style="width:${Math.max(0, f.hp / f.maxHp * 100)}%"></div>
          <div class="num">${f.hp} / ${f.maxHp}</div></div>
        ${f.block ? `<div class="blockbadge">Block ${f.block}</div>` : ''}
        <div class="statusrow">${this.statusChips(f, false)}</div></div>`;
    }).join('');
    const hand = c.hand.map((inst, i) => {
      const d = cardDef(inst);
      const cls = (d.cost <= c.energy ? 'playable' : 'unplayable') + (i === this.selected ? ' selected' : '');
      return this.cardHtml(inst, cls, String(i + 1));
    }).join('');
    $('#stage').innerHTML = `<div class="combat">
      <div class="arena"><div class="ground"></div>
        <div class="hero" id="hero">${figure('hero')}
          <div class="nameplate">The Climber</div>
          <div class="hpbar"><div class="fill" style="width:${r.hp / r.maxHp * 100}%"></div>
            <div class="num">${r.hp} / ${r.maxHp}</div></div>
          ${c.block ? `<div class="blockbadge">Block ${c.block}</div>` : ''}
          <div class="statusrow">${this.statusChips(c, true)}</div></div>
        <div class="foes">${foes}</div>
        ${banner ? `<div class="banner"><span>${banner}</span></div>` : ''}
      </div>
      <div class="log">${c.log.slice(-1)[0] || ''}</div>
      <div class="handzone">
        <div class="pile"><div class="stack">${c.drawPile.length}</div>Draw pile</div>
        <div class="energyorb"><div><div class="n">${c.energy}/${c.maxEnergy}</div><div class="lbl">ENERGY</div></div></div>
        <div id="hand">${hand}</div>
        <div class="endturn"><button class="bigbtn" id="btn-end">End Turn</button>
          <div class="turnlbl">Turn ${c.turn} · Enter</div></div>
        <div class="pile discardpile"><div class="stack">${c.discard.length}</div>Discard</div>
      </div></div>`;
    this.hint(this.selected >= 0
      ? 'Now click the enemy to strike — or press <b>Esc</b> to cancel.'
      : 'Click a card to play it. Read the <b>intent</b> above each enemy before you commit.');
    document.querySelectorAll('#hand .card').forEach((el, i) =>
      el.addEventListener('click', () => this.clickCard(i)));
    document.querySelectorAll('.foe').forEach(el =>
      el.addEventListener('click', () => {
        if (this.selected >= 0) this.playSelected(c.foes[Number(el.dataset.foe)]);
      }));
    $('#btn-end').onclick = () => this.doEndTurn();
    this.syncTop();
  }
  needsTarget(inst) {
    const d = cardDef(inst);
    return !d.all && (d.type === 'attack' || d.poison || d.doublePoison || d.weak || d.vuln);
  }
  clickCard(i) {
    const c = this.combat, inst = c.hand[i];
    if (!inst || cardDef(inst).cost > c.energy) { sfx.click(); return; }
    const living = c.foes.filter(f => !f.dead);
    if (this.needsTarget(inst) && living.length > 1) {
      this.selected = this.selected === i ? -1 : i;
      sfx.click(); this.renderCombat();
    } else {
      this.selected = i; this.playSelected(living[0]);
    }
  }
  playSelected(foe) {
    const c = this.combat, i = this.selected;
    this.selected = -1;
    const fx = playCard(this.run, c, i, foe);
    if (!fx) { this.renderCombat(); return; }
    sfx.card();
    if (fx.some(f => f.amount > 0)) sfx.hit();
    if (fx.some(f => f.heal)) sfx.heal();
    this.renderCombat();
    this.showFx(fx);
    if (c.done) setTimeout(() => this.combatOver(), 650);
  }
  doEndTurn() {
    const c = this.combat;
    if (!c || c.done) return;
    this.selected = -1;
    const fx = endTurn(this.run, c);
    sfx.turn();
    if (fx.some(f => f.who === 'hero' && f.amount > 0)) sfx.hurt();
    this.renderCombat();
    this.showFx(fx);
    if (c.done) setTimeout(() => this.combatOver(), 750);
  }
  showFx(fx) {
    for (const f of fx) {
      const el = f.who === 'hero' ? $('#hero')
        : document.querySelector(`[data-foe="${this.combat.foes.indexOf(f.who)}"]`);
      if (!el) continue;
      el.classList.add('hit');
      const rect = el.getBoundingClientRect();
      const div = document.createElement('div');
      div.className = 'floater' + (f.heal ? ' heal' : f.poison ? ' poison' : f.amount === 0 && f.blocked ? ' block' : '');
      div.textContent = f.heal ? `+${f.heal}` : f.amount > 0 ? `-${f.amount}` : f.blocked ? 'Blocked' : '0';
      div.style.left = (rect.left + rect.width / 2 + (Math.random() * 50 - 25)) + 'px';
      div.style.top = (rect.top + 60) + 'px';
      $('#floaters').appendChild(div);
      setTimeout(() => div.remove(), 1100);
    }
  }
  combatOver() {
    const r = this.run, c = this.combat, node = c.node;
    if (c.done === 'lost') { sfx.lose(); return this.showEnd(false); }
    r.battlesWon++;
    if (r.relics.includes('heart')) r.hp = Math.min(r.maxHp, r.hp + 4);
    if (node.type === 'boss') { sfx.win(); return this.showEnd(true); }
    sfx.win();
    const gold = battleGold(r, node);
    r.gold += gold;
    const relic = node.type === 'elite' ? rollRelic(r) : null;
    if (relic) gainRelic(r, relic);
    const choices = rollCardChoices(r, r.relics.includes('idol') ? 4 : 3);
    this.screen = 'reward'; this.syncTop();
    $('#stage').innerHTML = `<div class="sheet panel">
      <h2>VICTORY</h2>
      <p>You loot <b style="color:var(--gold)">${gold} gold</b>${relic
        ? ` and claim the <b style="color:var(--gold)">${RELICS[relic].name}</b> — ${RELICS[relic].text}` : ''}.
        Add one card to your deck:</p>
      <div class="cardrow">${choices.map(inst => this.cardHtml(inst, 'playable')).join('')}</div>
      <div class="rowbtns"><button class="ghostbtn" id="btn-skip">Skip — keep the deck lean</button></div>
    </div>`;
    this.hint('A lean deck draws its best cards more often. Skipping is a real choice.');
    document.querySelectorAll('.cardrow .card').forEach((el, i) =>
      el.addEventListener('click', () => {
        r.deck.push(choices[i]); sfx.coin();
        this.showMap(`Added ${cardName(choices[i])} to your deck.`);
      }));
    $('#btn-skip').onclick = () => this.showMap('You leave the spoils and climb on.');
  }

  // ---------- shop / rest / event ----------
  showShop() {
    const r = this.run;
    if (!this.shop || this.shop.floor !== r.floor) {
      this.shop = { floor: r.floor, cards: rollCardChoices(r, 5),
        relic: rollRelic(r), removed: false, healed: false };
    }
    const s = this.shop;
    this.screen = 'shop'; this.syncTop();
    const relicPrice = 160;
    $('#stage').innerHTML = `<div class="sheet panel">
      <h2>THE SOOT MERCHANT</h2>
      <p>"Cards, relics, and forgetting — all for gold, climber." You hold
        <b style="color:var(--gold)">${r.gold} gold</b>.</p>
      <div class="cardrow">${s.cards.map(inst =>
        `<div>${this.cardHtml(inst, inst.sold ? 'soldout' : 'playable')}
         <div class="shopprice">${inst.sold ? 'SOLD' : cardPrice(inst) + ' gold'}</div></div>`).join('')}
      </div>
      <div class="rowbtns">
        ${s.relic ? `<button class="ghostbtn" id="buy-relic" ${r.gold < relicPrice ? 'disabled' : ''}>
          ${RELICS[s.relic].name} — ${relicPrice} gold<br><small>${RELICS[s.relic].text}</small></button>` : ''}
        <button class="ghostbtn" id="buy-remove" ${s.removed || r.gold < 75 ? 'disabled' : ''}>
          Forget a card — 75 gold</button>
        <button class="ghostbtn" id="buy-heal" ${s.healed || r.gold < 50 ? 'disabled' : ''}>
          Hot meal: heal 14 — 50 gold</button>
        <button class="bigbtn" id="btn-leave">Climb on</button>
      </div></div>`;
    this.hint('Click a card to buy it. Removing weak starters makes every draw stronger.');
    document.querySelectorAll('.cardrow .card').forEach((el, i) =>
      el.addEventListener('click', () => {
        const inst = s.cards[i], price = cardPrice(inst);
        if (inst.sold || r.gold < price) return;
        r.gold -= price; inst.sold = true; r.deck.push(inst); sfx.coin();
        this.showShop();
      }));
    const on = (id, fn) => { const el = $(id); if (el) el.onclick = fn; };
    on('#buy-relic', () => { r.gold -= relicPrice; gainRelic(r, s.relic); s.relic = null; sfx.coin(); this.showShop(); });
    on('#buy-heal', () => { r.gold -= 50; s.healed = true; r.hp = Math.min(r.maxHp, r.hp + 14); sfx.heal(); this.showShop(); });
    on('#buy-remove', () => this.pickDeckCard('Forget which card?', inst => {
      r.gold -= 75; s.removed = true;
      r.deck = r.deck.filter(x => x.uid !== inst.uid); this.closeOverlay(); this.showShop();
    }));
    on('#btn-leave', () => { this.shop = null; this.showMap('The merchant waves you upward.'); });
  }
  showRest() {
    const r = this.run;
    this.screen = 'rest'; this.syncTop();
    const heal = Math.floor(r.maxHp * 0.3);
    $('#stage').innerHTML = `<div class="sheet panel">
      <h2>CAMPFIRE</h2>
      <p>A sheltered ledge, a small fire, the whole burning valley below.
        Rest, or hone your deck for what waits above?</p>
      <div class="choicegrid">
        <button class="choice panel" id="rest-heal"><h3>Rest</h3>
          <p>Heal ${heal} HP (30% of max). You are at ${r.hp}/${r.maxHp}.</p></button>
        <button class="choice panel" id="rest-upgrade"><h3>Forge</h3>
          <p>Upgrade a card in your deck — stronger numbers, same cost.</p></button>
      </div></div>`;
    this.hint('One choice only. The Warden does not wait.');
    $('#rest-heal').onclick = () => {
      r.hp = Math.min(r.maxHp, r.hp + heal); sfx.heal();
      this.showMap(`You rest and recover ${heal} HP.`);
    };
    $('#rest-upgrade').onclick = () => this.pickDeckCard('Upgrade which card?',
      inst => { inst.up = true; sfx.power(); this.closeOverlay();
        this.showMap(`${cardName(inst)} forged in the campfire.`); },
      inst => !inst.up && !!CARDS[inst.id].up);
  }
  showEvent() {
    const r = this.run;
    const ev = r.rng.pick(EVENTS);
    this.screen = 'event'; this.syncTop();
    $('#stage').innerHTML = `<div class="sheet panel">
      <h2>${ev.title.toUpperCase()}</h2><p>${ev.body}</p>
      <div class="choicegrid">${ev.choices.map((ch, i) =>
        `<button class="choice panel" data-choice="${i}"><h3>${ch.label}</h3><p>${ch.detail}</p></button>`).join('')}
      </div></div>`;
    this.hint('Mystery rooms: fortune favors the bold, usually.');
    document.querySelectorAll('[data-choice]').forEach(el =>
      el.addEventListener('click', () => {
        const msg = this.applyEvent(ev.choices[Number(el.dataset.choice)].apply);
        if (r.hp <= 0) { sfx.lose(); return this.showEnd(false); }
        this.showMap(msg);
      }));
  }
  applyEvent(a) {
    const r = this.run, msgs = [];
    if (a.heal) { r.hp = Math.min(r.maxHp, r.hp + a.heal); msgs.push(`Healed ${a.heal} HP.`); sfx.heal(); }
    if (a.hurt) { r.hp -= a.hurt; msgs.push(`Lost ${a.hurt} HP.`); sfx.hurt(); }
    if (a.gold) { r.gold = Math.max(0, r.gold + a.gold); msgs.push(`${a.gold > 0 ? 'Gained' : 'Spent'} ${Math.abs(a.gold)} gold.`); sfx.coin(); }
    if (a.gamble) {
      if (r.gold < a.gamble) return 'You cannot cover the bet. The gambler shrugs.';
      r.gold -= a.gamble;
      if (r.rng.chance(0.5)) { r.gold += a.gamble * 2 + 10; msgs.push('The cups were kind: you win!'); sfx.coin(); }
      else msgs.push('Ash. The bet is gone.');
    }
    if (a.upgradeRandom) {
      const pool = r.deck.filter(x => !x.up && CARDS[x.id].up);
      if (pool.length) { const c = r.rng.pick(pool); c.up = true; msgs.push(`${cardName(c)} reforged.`); }
    }
    if (a.rareCard) {
      const rares = Object.keys(CARDS).filter(id => CARDS[id].rarity === 'rare');
      const inst = cardInstance(r.rng.pick(rares));
      r.deck.push(inst); msgs.push(`Learned ${cardName(inst)}.`);
    }
    if (a.relic) {
      const id = rollRelic(r);
      if (id) { gainRelic(r, id); msgs.push(`Gained the ${RELICS[id].name}.`); }
    }
    this.syncTop();
    return msgs.join(' ') || 'You walk on.';
  }

  // ---------- end / overlays / keys ----------
  showEnd(won) {
    const r = this.run;
    this.screen = 'end'; r.over = won ? 'won' : 'lost'; this.syncTop();
    $('#stage').innerHTML = `<div class="screen">
      ${spireArt()}
      <h1 class="title" style="font-size:54px">${won ? 'THE SPIRE FALLS SILENT' : 'THE EMBERS CLAIM YOU'}</h1>
      <p class="subtitle">${won
        ? 'The Ashen Warden crumbles. Dawn breaks over a cooling spire.'
        : `You fell on floor ${r.floor + 1} of ${FLOORS}. The spire keeps your deck.`}</p>
      <div class="howto"><div class="panel" style="text-align:center">
        Floors climbed <b>${r.floor + 1}</b> · Battles won <b>${r.battlesWon}</b> ·
        Cards played <b>${r.cardsPlayed}</b> · Deck <b>${r.deck.length} cards</b> ·
        Relics <b>${r.relics.length}</b> · Seed <b>${r.seed}</b></div></div>
      <div class="rowbtns" style="display:flex;gap:14px">
        <button class="bigbtn" id="btn-again">Climb again (same seed)</button>
        <button class="ghostbtn" id="btn-title">Title screen</button>
      </div></div>`;
    this.hint(won ? 'Victory! Try a new seed — every spire is different.' : 'Every run teaches the deck. Climb again.');
    $('#btn-again').onclick = () => this.startRun(r.seed);
    $('#btn-title').onclick = () => this.showTitle(r.seed);
  }
  openOverlay(html) { const o = $('#overlay'); o.innerHTML = html; o.hidden = false; }
  closeOverlay() { $('#overlay').hidden = true; $('#overlay').innerHTML = ''; }
  showDeck() {
    if (!this.run) return this.showHelp();
    const sorted = this.run.deck.slice().sort((a, b) =>
      cardDef(a).cost - cardDef(b).cost || cardName(a).localeCompare(cardName(b)));
    this.openOverlay(`<div class="modal panel"><h2>YOUR DECK — ${sorted.length} CARDS</h2>
      <div class="deckgrid">${sorted.map(inst => this.cardHtml(inst)).join('')}</div>
      <div class="rowbtns" style="display:flex;justify-content:center;margin-top:18px">
      <button class="bigbtn" onclick="document.querySelector('#overlay').hidden=true">Close</button></div></div>`);
  }
  pickDeckCard(title, onPick, filter = () => true) {
    const pool = this.run.deck.filter(filter);
    this.openOverlay(`<div class="modal panel"><h2>${title}</h2>
      <div class="deckgrid">${pool.map(inst => this.cardHtml(inst, 'playable')).join('') || '<p>No eligible cards.</p>'}</div>
      <div class="rowbtns" style="display:flex;justify-content:center;margin-top:18px">
      <button class="ghostbtn" id="pick-cancel">Cancel</button></div></div>`);
    document.querySelectorAll('.deckgrid .card').forEach((el, i) =>
      el.addEventListener('click', () => onPick(pool[i])));
    $('#pick-cancel').onclick = () => this.closeOverlay();
  }
  showMapOverlay() {
    this.openOverlay(`<div class="modal panel"><h2>THE CINDER SPIRE</h2>${this.mapSvg(false)}
      <div class="rowbtns" style="display:flex;justify-content:center">
      <button class="bigbtn" onclick="document.querySelector('#overlay').hidden=true">Close</button></div></div>`);
  }
  showHelp() {
    this.openOverlay(`<div class="modal panel"><h2>HOW TO PLAY EMBERDECK</h2>
      <div style="font-size:16.5px;line-height:1.65;max-width:760px;margin:0 auto">
      <p><b>Goal:</b> climb 13 floors and defeat The Ashen Warden. If your HP hits 0, the run ends.</p>
      <p><b>Combat:</b> draw 5 cards, gain 3 Energy each turn. Click a card, then its target.
      <b>Block</b> absorbs damage and expires at your next turn. The badge above an enemy is its
      <b>intent</b> — exactly what it will do after you end your turn.</p>
      <p><b>Status:</b> <span style="color:var(--venom)">Poison</span> ticks down each enemy turn;
      <span style="color:#ff9d9d">Vulnerable</span> takes +50% attack damage;
      <b>Weak</b> deals 25% less; <b>Strength</b> adds damage to every hit;
      <b>Dexterity</b> adds Block to every guard.</p>
      <p><b>Deckbuilding:</b> after each battle draft 1 of 3 cards (or skip). Elites drop relics.
      Shops sell cards, relics, healing and card removal. Campfires heal 30% or upgrade a card.
      HP carries between fights, so route choice on the map is half the game.</p>
      <p><b>Keys:</b> 1–9 play cards, Enter ends turn, D deck, M map, Esc cancel.</p></div>
      <div class="rowbtns" style="display:flex;justify-content:center;margin-top:16px">
      <button class="bigbtn" onclick="document.querySelector('#overlay').hidden=true">Close</button></div></div>`);
  }
  onKey(e) {
    if (e.key === 'Escape') { this.closeOverlay(); this.selected = -1;
      if (this.screen === 'combat') this.renderCombat(); return; }
    if (!$('#overlay').hidden) return;
    const k = e.key.toLowerCase();
    if (k === 'd') return this.showDeck();
    if (k === 'm' && this.run) return this.showMapOverlay();
    if (k === '?') return this.showHelp();
    if (this.screen === 'title' && e.key === 'Enter') { $('#btn-start')?.click(); return; }
    if (this.screen !== 'combat' || !this.combat) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.doEndTurn(); }
    const n = Number(e.key);
    if (n >= 1 && n <= 9 && this.combat.hand[n - 1]) this.clickCard(n - 1);
  }
}

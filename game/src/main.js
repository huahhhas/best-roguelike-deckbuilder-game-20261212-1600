// Emberdeck boot: ember particle backdrop, then the title screen.
// ?shot=cover|map|shop|boss&seed=... stages a real mid-run state for screenshots.
import { Emberdeck } from './ui.js';
import { cardInstance, startCombat, beginTurn, nodeById } from './engine.js';

function emberBackdrop() {
  const canvas = document.getElementById('embers');
  const ctx = canvas.getContext('2d');
  let w, h, sparks = [];
  const resize = () => {
    w = canvas.width = innerWidth; h = canvas.height = innerHeight;
    sparks = Array.from({ length: 70 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: 0.8 + Math.random() * 2.2, vy: 0.25 + Math.random() * 0.8,
      vx: (Math.random() - 0.5) * 0.3, a: 0.25 + Math.random() * 0.6,
    }));
  };
  resize(); addEventListener('resize', resize);
  (function frame() {
    ctx.clearRect(0, 0, w, h);
    for (const s of sparks) {
      s.y -= s.vy; s.x += s.vx + Math.sin(s.y / 40) * 0.2;
      if (s.y < -6) { s.y = h + 6; s.x = Math.random() * w; }
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7);
      ctx.fillStyle = `rgba(255,${140 + Math.floor(s.a * 80)},60,${s.a})`;
      ctx.fill();
    }
    requestAnimationFrame(frame);
  })();
}

const game = new Emberdeck();
emberBackdrop();
const params = new URLSearchParams(location.search);
const seed = params.get('seed') || '';
const shot = params.get('shot');

// Stage a believable mid-run: some floors climbed, relics claimed, deck drafted.
function stageRun(floor) {
  game.startRun(seed || 'ember');
  const r = game.run;
  r.relics = ['lantern', 'whetstone', 'vial'];
  r.gold = 187; r.hp = 54;
  r.deck.push(cardInstance('pyre'), cardInstance('venom'), cardInstance('bulwark'),
    cardInstance('flurry'), cardInstance('warcry'));
  r.deck[0].up = true; r.deck[10].up = true;
  let node = r.map[0][1];
  for (let i = 0; i <= floor; i++) {
    node.done = true; r.nodeId = node.id; r.floor = node.row;
    if (i < floor) node = nodeById(r, node.next[0]);
  }
  return node;
}
function stageCombat(node, handIds, tweak) {
  const r = game.run;
  game.combat = startCombat(r, node);
  beginTurn(r, game.combat);
  const c = game.combat;
  c.hand = handIds.map(id => cardInstance(id));
  c.hand[1].up = true;
  c.turn = 3; c.energy = 3; c.block = 9; c.strength = 2;
  tweak(c);
  game.screen = 'combat'; game.selected = -1;
  game.renderCombat('');
}

if (shot === 'cover') {
  const node = stageRun(6);
  node.type = 'battle';
  stageCombat(node, ['brand', 'pyre', 'guard', 'venom', 'flurry'], c => {
    c.foes = c.foes.slice(0, 2);
    while (c.foes.length < 2) c.foes.push({ ...c.foes[0] });
    c.foes[0].name = 'Charred Knight'; c.foes[0].art = 'knight';
    c.foes[0].hp = 41; c.foes[0].maxHp = 64; c.foes[0].vuln = 2; c.foes[0].poison = 4;
    c.foes[0].intent = { kind: 'attack', dmg: 14 };
    c.foes[1].name = 'Soot Acolyte'; c.foes[1].art = 'acolyte';
    c.foes[1].hp = 28; c.foes[1].maxHp = 38; c.foes[1].block = 9;
    c.foes[1].intent = { kind: 'debuff', vuln: 1, label: 'Hex' };
    c.log.push('Played <b>Cinder Strike+</b>. The Knight reels, Vulnerable.');
  });
} else if (shot === 'map') {
  stageRun(5);
  game.showMap('Floor 6 cleared. Two roads up: an elite for a relic, or the merchant.');
} else if (shot === 'shop') {
  const node = stageRun(7);
  node.type = 'shop';
  game.showShop();
} else if (shot === 'boss') {
  const node = stageRun(11);
  const boss = nodeById(game.run, 'boss');
  boss.done = true; game.run.nodeId = 'boss'; game.run.floor = 12;
  game.run.hp = 47; game.run.relics.push('heart', 'fang');
  stageCombat(boss, ['execution', 'aegis', 'adrenaline', 'catalyst', 'guard'], c => {
    c.foes[0].hp = 118; c.foes[0].poison = 9; c.foes[0].vuln = 1; c.foes[0].strength = 3;
    c.foes[0].intent = { kind: 'multi', dmg: 6, hits: 3 };
    c.block = 14; c.thorns = 2;
    c.log.push('The Warden raises its blade three times over. Block, or burn it down?');
  });
} else {
  game.showTitle(seed);
}

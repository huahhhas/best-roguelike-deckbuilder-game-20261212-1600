// Emberdeck content tables: cards, enemies, relics and events.
// Card effect fields are read by combat.js: dmg (per hit), hits, block, draw,
// energy, poison, weak, vuln, strength, dex, heal, exhaust, all (hits every foe),
// selfDmg, thorns, ritual (strength each turn), retainBlock, doublePoison.
export const CARDS = {
  strike:      { name:'Cinder Strike', cost:1, type:'attack', rarity:'starter', art:'sword',  dmg:6,  up:{dmg:9},        text:'Deal {dmg} damage.' },
  guard:       { name:'Ash Guard',     cost:1, type:'skill',  rarity:'starter', art:'shield', block:5, up:{block:8},    text:'Gain {block} Block.' },
  brand:       { name:'Ember Brand',   cost:2, type:'attack', rarity:'starter', art:'brand',  dmg:8, vuln:2, up:{dmg:10,vuln:3}, text:'Deal {dmg} damage. Apply {vuln} Vulnerable.' },
  twin:        { name:'Twin Sparks',   cost:1, type:'attack', rarity:'common',  art:'sparks', dmg:4, hits:2, up:{dmg:5}, text:'Deal {dmg} damage twice.' },
  sweep:       { name:'Hearth Sweep',  cost:1, type:'attack', rarity:'common',  art:'sweep',  dmg:5, all:true, up:{dmg:7}, text:'Deal {dmg} damage to ALL enemies.' },
  venom:       { name:'Coal Venom',    cost:1, type:'skill',  rarity:'common',  art:'venom',  poison:5, up:{poison:8}, text:'Apply {poison} Poison.' },
  shroud:      { name:'Smoke Shroud',  cost:1, type:'skill',  rarity:'common',  art:'smoke',  block:7, weak:1, up:{block:10}, text:'Gain {block} Block. Apply 1 Weak.' },
  stoke:       { name:'Stoke',         cost:0, type:'skill',  rarity:'common',  art:'stoke',  energy:1, exhaust:true, up:{energy:2}, text:'Gain {energy} Energy. Exhaust.' },
  kindle:      { name:'Kindle',        cost:1, type:'skill',  rarity:'common',  art:'kindle', draw:2, up:{draw:3}, text:'Draw {draw} cards.' },
  cleave:      { name:'Slag Cleaver',  cost:2, type:'attack', rarity:'common',  art:'cleaver',dmg:13, up:{dmg:17}, text:'Deal {dmg} damage.' },
  brace:       { name:'Iron Brace',    cost:2, type:'skill',  rarity:'common',  art:'brace',  block:13, up:{block:17}, text:'Gain {block} Block.' },
  jab:         { name:'Soot Jab',      cost:0, type:'attack', rarity:'common',  art:'jab',    dmg:3, up:{dmg:5}, text:'Deal {dmg} damage.' },
  sunder:      { name:'Sunder',        cost:1, type:'attack', rarity:'uncommon',art:'sunder', dmg:7, weak:2, up:{dmg:9,weak:3}, text:'Deal {dmg} damage. Apply {weak} Weak.' },
  flurry:      { name:'Ash Flurry',    cost:1, type:'attack', rarity:'uncommon',art:'flurry', dmg:2, hits:4, up:{dmg:3}, text:'Deal {dmg} damage 4 times.' },
  pyre:        { name:'Pyre Wave',     cost:2, type:'attack', rarity:'uncommon',art:'pyre',   dmg:10, all:true, up:{dmg:14}, text:'Deal {dmg} damage to ALL enemies.' },
  bulwark:     { name:'Bulwark',       cost:1, type:'skill',  rarity:'uncommon',art:'bulwark',block:8, draw:1, up:{block:11,draw:2}, text:'Gain {block} Block. Draw {draw}.' },
  siphon:      { name:'Ember Siphon',  cost:1, type:'attack', rarity:'uncommon',art:'siphon', dmg:6, heal:3, up:{dmg:8,heal:5}, text:'Deal {dmg} damage. Heal {heal}.' },
  catalyst:    { name:'Catalyst',      cost:1, type:'skill',  rarity:'uncommon',art:'catalyst',doublePoison:true, exhaust:true, up:{cost:0}, text:'Double an enemy\u2019s Poison. Exhaust.' },
  reckless:    { name:'Reckless Blaze',cost:0, type:'attack', rarity:'uncommon',art:'blaze',  dmg:11, selfDmg:3, up:{dmg:15}, text:'Deal {dmg} damage. Lose 3 HP.' },
  warcry:      { name:'War Cry',       cost:1, type:'skill',  rarity:'uncommon',art:'warcry', strength:2, up:{strength:3}, text:'Gain {strength} Strength.' },
  footwork:    { name:'Cinder Steps',  cost:1, type:'skill',  rarity:'uncommon',art:'steps',  dex:2, up:{dex:3}, text:'Gain {dex} Dexterity.' },
  barrage:     { name:'Meteor Barrage',cost:3, type:'attack', rarity:'rare',    art:'meteor', dmg:9, hits:3, up:{dmg:12}, text:'Deal {dmg} damage 3 times.' },
  immolate:    { name:'Immolate',      cost:2, type:'attack', rarity:'rare',    art:'immolate',dmg:16, all:true, selfDmg:4, up:{dmg:21}, text:'Deal {dmg} to ALL enemies. Lose 4 HP.' },
  aegis:       { name:'Aegis of Ash',  cost:2, type:'power',  rarity:'rare',    art:'aegis',  retainBlock:true, block:6, up:{block:10}, text:'Gain {block} Block. Your Block no longer expires.' },
  furnace:     { name:'Living Furnace',cost:2, type:'power',  rarity:'rare',    art:'furnace',ritual:1, up:{ritual:2}, text:'At the start of your turn, gain {ritual} Strength.' },
  thornmail:   { name:'Thornmail',     cost:1, type:'power',  rarity:'rare',    art:'thorns', thorns:3, up:{thorns:5}, text:'Whenever attacked, deal {thorns} back.' },
  secondwind:  { name:'Second Wind',   cost:1, type:'skill',  rarity:'rare',    art:'wind',   heal:8, draw:2, exhaust:true, up:{heal:12}, text:'Heal {heal}. Draw 2. Exhaust.' },
  execution:   { name:'Executioner',   cost:2, type:'attack', rarity:'rare',    art:'axe',    dmg:14, vuln:2, up:{dmg:18,vuln:3}, text:'Deal {dmg} damage. Apply {vuln} Vulnerable.' },
  adrenaline:  { name:'Adrenaline',    cost:0, type:'skill',  rarity:'rare',    art:'rush',   energy:1, draw:2, exhaust:true, up:{draw:3}, text:'Gain 1 Energy. Draw {draw}. Exhaust.' },
};
export const STARTER_DECK = ['strike','strike','strike','strike','strike','guard','guard','guard','guard','brand'];
export const REWARD_POOL = Object.keys(CARDS).filter(id => CARDS[id].rarity !== 'starter');

// Enemy moves: {kind:'attack'|'multi'|'defend'|'buff'|'debuff', dmg, hits, block,
// strength, weak, vuln, poison, label}. Intents are shown before they land.
export const ENEMIES = {
  imp:    { name:'Cinder Imp',   hp:[26,32], art:'imp',    moves:[
    {kind:'attack', dmg:6}, {kind:'attack', dmg:8}, {kind:'debuff', weak:1, label:'Soot Toss'} ] },
  hound:  { name:'Ash Hound',    hp:[30,38], art:'hound',  moves:[
    {kind:'attack', dmg:7}, {kind:'multi', dmg:3, hits:2}, {kind:'buff', strength:2, label:'Snarl'} ] },
  acolyte:{ name:'Soot Acolyte', hp:[34,42], art:'acolyte',moves:[
    {kind:'attack', dmg:8}, {kind:'defend', block:9}, {kind:'debuff', vuln:1, label:'Hex'} ] },
  brute:  { name:'Slag Brute',   hp:[52,62], art:'brute',  moves:[
    {kind:'attack', dmg:12}, {kind:'attack', dmg:9}, {kind:'buff', strength:3, label:'Flex'} ] },
  serpent:{ name:'Magma Serpent',hp:[40,48], art:'serpent',moves:[
    {kind:'attack', dmg:9}, {kind:'debuff', poison:3, label:'Venom Spit'}, {kind:'multi', dmg:4, hits:2} ] },
  knight: { name:'Charred Knight',hp:[58,68],art:'knight', moves:[
    {kind:'attack', dmg:11}, {kind:'defend', block:12}, {kind:'attack', dmg:14} ] },
  wraith: { name:'Smoke Wraith', hp:[36,44], art:'wraith', moves:[
    {kind:'multi', dmg:3, hits:3}, {kind:'debuff', weak:2, label:'Chill'}, {kind:'attack', dmg:10} ] },
  golem:  { name:'Furnace Golem',hp:[95,110],art:'golem',  elite:true, moves:[
    {kind:'attack', dmg:15}, {kind:'defend', block:14}, {kind:'buff', strength:3, label:'Overheat'}, {kind:'multi', dmg:6, hits:2} ] },
  inquisitor:{ name:'Ash Inquisitor', hp:[85,95], art:'inquisitor', elite:true, moves:[
    {kind:'attack', dmg:13}, {kind:'debuff', vuln:2, label:'Judgement'}, {kind:'multi', dmg:5, hits:3}, {kind:'defend', block:12} ] },
  warden: { name:'The Ashen Warden', hp:[150,150], art:'warden', boss:true, moves:[
    {kind:'attack', dmg:16}, {kind:'multi', dmg:6, hits:3}, {kind:'debuff', weak:2, label:'Ashfall'},
    {kind:'buff', strength:3, label:'Kindle the Crown'}, {kind:'attack', dmg:22}, {kind:'defend', block:18} ] },
};
// Encounter tables by depth: [enemy ids] groups the map can roll.
export const ENCOUNTERS = {
  early: [['imp'], ['imp','imp'], ['hound'], ['acolyte']],
  mid:   [['hound','imp'], ['brute'], ['serpent'], ['knight'], ['wraith','imp'], ['acolyte','hound']],
  late:  [['knight','acolyte'], ['brute','wraith'], ['serpent','serpent'], ['knight','hound'], ['brute','imp']],
  elite: [['golem'], ['inquisitor']],
  boss:  [['warden']],
};

export const RELICS = {
  lantern:  { name:'Ember Lantern', art:'lantern', text:'Start each combat with 1 extra Energy on turn 1.' },
  whetstone:{ name:'Whetstone',     art:'stone',   text:'Start each combat with 1 Strength.' },
  plate:    { name:'Basalt Plate',  art:'plate',   text:'Start each combat with 8 Block.' },
  vial:     { name:'Venom Vial',    art:'vial',    text:'Enemies start combat with 3 Poison.' },
  purse:    { name:'Fat Purse',     art:'purse',   text:'Gain 25% more gold from battles.' },
  boots:    { name:'Swift Boots',   art:'boots',   text:'Draw 1 extra card on turn 1 of each combat.' },
  heart:    { name:'Cinder Heart',  art:'heart',   text:'Heal 4 HP after every battle. Max HP +8.' },
  idol:     { name:'Golden Idol',   art:'idol',    text:'Card rewards offer 4 choices instead of 3.' },
  fang:     { name:'Thorn Fang',    art:'fang',    text:'Start each combat with 2 Thorns.' },
  crown:    { name:'Paper Crown',   art:'crown',   text:'Gain 1 extra Energy every turn. Max HP -10.' },
};

export const EVENTS = [
  { id:'shrine', title:'Shrine of Cinders',
    body:'A cracked shrine still smoulders. An offering bowl holds a few coins left by climbers who never came down.',
    choices:[
      { label:'Pray', detail:'Heal 12 HP.', apply:{heal:12} },
      { label:'Take the coins', detail:'Gain 45 gold. Lose 5 HP to the shrine\u2019s bite.', apply:{gold:45, hurt:5} },
      { label:'Leave', detail:'Walk on.', apply:{} } ] },
  { id:'forge', title:'Abandoned Forge',
    body:'The bellows wheeze on their own. One good strike of the hammer is left in this place.',
    choices:[
      { label:'Reforge a card', detail:'Upgrade a random card in your deck.', apply:{upgradeRandom:true} },
      { label:'Melt scrap', detail:'Gain 35 gold.', apply:{gold:35} },
      { label:'Leave', detail:'Walk on.', apply:{} } ] },
  { id:'gambler', title:'The Soot Gambler',
    body:'A figure of packed ash shuffles three cups. "Double or ash, climber. Your call."',
    choices:[
      { label:'Bet 40 gold', detail:'50%: gain 90 gold. Otherwise lose the bet.', apply:{gamble:40} },
      { label:'Refuse', detail:'Walk on.', apply:{} } ] },
  { id:'library', title:'Burned Library',
    body:'Most pages are ash, but a few vellum leaves survived, warm to the touch.',
    choices:[
      { label:'Study the leaves', detail:'Add a random rare card to your deck.', apply:{rareCard:true} },
      { label:'Rest among the shelves', detail:'Heal 8 HP.', apply:{heal:8} },
      { label:'Leave', detail:'Walk on.', apply:{} } ] },
  { id:'wound', title:'A Wounded Climber',
    body:'She presses a relic into your hand. "Take it. Just\u2026 don\u2019t stop climbing." Her pack still has supplies.',
    choices:[
      { label:'Accept the relic', detail:'Gain a random relic.', apply:{relic:true} },
      { label:'Share your supplies', detail:'Lose 30 gold, heal 15 HP, gain a random relic.', apply:{gold:-30, heal:15, relic:true} },
      { label:'Leave', detail:'Walk on.', apply:{} } ] },
];

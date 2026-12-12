// Original SVG art: card/relic icons and the cast of the Cinder Spire.
// Everything is drawn from shapes at runtime; no image files, no network.
const I = {
  sword:'<path d="M14 50 L46 14 l6-6 -2 10 L20 52 z" fill="#dfe6ee"/><path d="M10 44 l10 10 M8 58 l8-8" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>',
  shield:'<path d="M32 6 l20 7 v16 c0 14-9 23-20 29 C21 52 12 43 12 29 V13 z" fill="#5b87a8" stroke="#d6f0fa" stroke-width="3"/><path d="M32 14 v34" stroke="#d6f0fa" stroke-width="3"/>',
  brand:'<circle cx="32" cy="30" r="15" fill="#ff7a2f"/><path d="M32 8 q8 12 0 22 q-8-10 0-22" fill="#ffb347"/><path d="M18 52 h28" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>',
  sparks:'<path d="M14 46 L30 16 M30 52 L46 18" stroke="#ffb347" stroke-width="6" stroke-linecap="round"/><circle cx="48" cy="14" r="5" fill="#ffe9a8"/><circle cx="12" cy="52" r="4" fill="#ffe9a8"/>',
  sweep:'<path d="M8 44 a28 28 0 0 1 48 0" fill="none" stroke="#ff7a2f" stroke-width="7" stroke-linecap="round"/><path d="M14 54 h36" stroke="#c9b48f" stroke-width="5" stroke-linecap="round"/>',
  venom:'<path d="M26 8 h12 v10 l7 12 v24 a6 6 0 0 1-6 6 H25 a6 6 0 0 1-6-6 V30 l7-12z" fill="#3f6124" stroke="#7bc950" stroke-width="3"/><circle cx="30" cy="44" r="4" fill="#b7e39a"/><circle cx="38" cy="52" r="3" fill="#b7e39a"/>',
  smoke:'<path d="M14 48 q-8-14 6-18 q-2-14 12-14 q14 0 13 13 q13 3 7 15 q-4 8-14 6 H22 q-6 0-8-2z" fill="#8d99ae"/>',
  stoke:'<path d="M32 6 q14 18 6 30 q-4 6-10 4 q-8-3-6-14 q1-8 6-12 q0 7 5 9 q-2-9-1-17z" fill="#ff7a2f"/><path d="M32 34 q7 8 2 15 q-4 5-9 1 q-5-5 0-11 q3-3 7-5z" fill="#ffb347"/>',
  kindle:'<rect x="14" y="16" width="26" height="38" rx="4" fill="#f3e6cf" transform="rotate(-9 27 35)"/><rect x="26" y="12" width="26" height="38" rx="4" fill="#ffb347" transform="rotate(8 39 31)"/>',
  cleaver:'<path d="M14 10 h30 v26 H26 l-12 10z" fill="#dfe6ee"/><rect x="12" y="42" width="9" height="18" rx="4" fill="#8a5a2b"/>',
  brace:'<path d="M12 14 h40 v12 H12z M12 38 h40 v12 H12z" fill="#5b87a8"/><path d="M20 26 v12 M44 26 v12" stroke="#d6f0fa" stroke-width="5"/>',
  jab:'<path d="M10 54 L44 20 l10-8 -4 12 L22 56z" fill="#c9b48f"/><circle cx="14" cy="52" r="6" fill="#57432f"/>',
  sunder:'<path d="M32 6 L38 26 L54 20 L42 34 L56 44 L38 44 L40 60 L30 46 L16 56 L24 40 L8 36 L24 30 L14 16 L30 24z" fill="#e5484d"/>',
  flurry:'<path d="M8 18 q24-8 44 2 M6 34 q26-8 48 0 M10 50 q22-7 40 1" stroke="#ffb347" stroke-width="6" fill="none" stroke-linecap="round"/>',
  pyre:'<path d="M10 56 q2-24 14-34 q-2 12 6 16 q0-18 12-28 q-1 14 7 20 q8 7 5 26z" fill="#ff7a2f"/><path d="M20 56 q1-14 10-20 q0 8 5 10 q3-8 8-10 q6 8 3 20z" fill="#ffb347"/>',
  bulwark:'<path d="M8 56 V30 l12-8 12 8 12-8 12 8 v26z" fill="#5b87a8"/><path d="M8 42 h48" stroke="#d6f0fa" stroke-width="4"/>',
  siphon:'<circle cx="26" cy="38" r="15" fill="#e5484d"/><path d="M36 28 q14-14 20-22 M44 34 q10-4 14-12" stroke="#ffb347" stroke-width="5" fill="none" stroke-linecap="round"/>',
  catalyst:'<circle cx="24" cy="42" r="13" fill="#7bc950"/><circle cx="44" cy="26" r="9" fill="#b7e39a"/><path d="M14 14 l8 8 M50 48 l6 6" stroke="#f3e6cf" stroke-width="4" stroke-linecap="round"/>',
  blaze:'<path d="M32 4 q18 22 8 38 q-5 8-14 5 q-11-4-8-18 q2-9 8-14 q0 8 6 11 q-3-12 0-22z" fill="#e5484d"/><circle cx="32" cy="52" r="7" fill="#ffb347"/>',
  warcry:'<path d="M10 26 h18 l24-14 v40 L28 38 H10z" fill="#f5c542"/><path d="M18 38 v14" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>',
  steps:'<ellipse cx="22" cy="22" rx="9" ry="13" fill="#6ec3df" transform="rotate(-18 22 22)"/><ellipse cx="44" cy="44" rx="9" ry="13" fill="#a8dcf2" transform="rotate(-18 44 44)"/>',
  meteor:'<circle cx="24" cy="42" r="14" fill="#57432f"/><path d="M32 32 L56 8 M24 28 L44 6 M38 40 L58 22" stroke="#ff7a2f" stroke-width="6" stroke-linecap="round"/>',
  immolate:'<circle cx="32" cy="34" r="17" fill="#ff7a2f"/><path d="M32 6 v10 M32 52 v10 M6 34 h10 M48 34 h10 M14 16 l7 7 M43 45 l7 7 M50 16 l-7 7 M21 45 l-7 7" stroke="#ffb347" stroke-width="6" stroke-linecap="round"/>',
  aegis:'<path d="M32 4 l22 8 v18 c0 15-10 25-22 31 C20 55 10 45 10 30 V12z" fill="#7d4fa6" stroke="#e6d6ff" stroke-width="3"/><path d="M32 16 q8 10 0 20 q-8-10 0-20" fill="#ffb347"/>',
  furnace:'<rect x="14" y="14" width="36" height="42" rx="6" fill="#57432f"/><rect x="22" y="30" width="20" height="18" rx="4" fill="#ff7a2f"/><path d="M26 14 V6 h12 v8" stroke="#c9b48f" stroke-width="5" fill="none"/>',
  thorns:'<path d="M32 58 V20 M32 34 L16 22 M32 28 L48 16 M32 44 L18 38 M32 40 L46 34" stroke="#7bc950" stroke-width="6" stroke-linecap="round"/>',
  wind:'<path d="M8 24 q26-12 40 0 q8 7-2 12 q-8 4-12-3 M6 42 q22-10 36-1" stroke="#a8dcf2" stroke-width="6" fill="none" stroke-linecap="round"/>',
  axe:'<path d="M36 8 q20 8 18 28 q-12-4-20-2z" fill="#dfe6ee"/><path d="M34 10 L18 58" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/>',
  rush:'<path d="M36 4 L14 38 h14 L24 60 L50 24 H34z" fill="#f5c542"/>',
  lantern:'<rect x="20" y="16" width="24" height="34" rx="6" fill="#3a2a1a" stroke="#f5c542" stroke-width="3"/><circle cx="32" cy="33" r="8" fill="#ffb347"/><path d="M26 16 q6-10 12 0" stroke="#f5c542" stroke-width="4" fill="none"/>',
  stone:'<path d="M12 46 L26 18 h22 l6 28z" fill="#8d99ae"/><path d="M20 46 L32 24" stroke="#dfe6ee" stroke-width="4"/>',
  plate:'<path d="M14 12 h36 l-4 34 a10 10 0 0 1-10 8 h-8 a10 10 0 0 1-10-8z" fill="#5b87a8"/><circle cx="32" cy="32" r="7" fill="#ffb347"/>',
  vial:'<path d="M27 8 h10 v12 l6 10 v24 a6 6 0 0 1-6 6 h-10 a6 6 0 0 1-6-6 V30 l6-10z" fill="#3f6124" stroke="#7bc950" stroke-width="3"/><path d="M21 40 h22" stroke="#b7e39a" stroke-width="4"/>',
  purse:'<path d="M22 22 q-10 10-6 24 q3 12 16 12 q13 0 16-12 q4-14-6-24z" fill="#8a5a2b"/><path d="M22 22 q10-8 20 0" stroke="#f5c542" stroke-width="5" fill="none"/><circle cx="32" cy="40" r="6" fill="#f5c542"/>',
  boots:'<path d="M16 10 h14 v26 l16 8 v10 H16z M40 10 h10 v20" fill="#6ec3df"/>',
  heart:'<path d="M32 56 C10 40 8 24 18 15 q8-7 14 2 q6-9 14-2 q10 9-14 41z" fill="#e5484d"/><path d="M32 24 q6 8 0 16 q-6-8 0-16" fill="#ffb347"/>',
  idol:'<circle cx="32" cy="20" r="12" fill="#f5c542"/><rect x="20" y="32" width="24" height="24" rx="5" fill="#d9a92e"/><circle cx="27" cy="19" r="2.6" fill="#57432f"/><circle cx="37" cy="19" r="2.6" fill="#57432f"/>',
  fang:'<path d="M20 8 q16 4 14 26 q-1 16-12 24 q2-24-2-50z" fill="#f3e6cf"/><path d="M44 14 q8 10 2 24" stroke="#7bc950" stroke-width="5" fill="none"/>',
  crown:'<path d="M10 48 L14 20 l12 12 L32 14 l6 18 12-12 4 28z" fill="#f5c542"/><circle cx="32" cy="40" r="4" fill="#e5484d"/>',
  attack:'<path d="M14 50 L46 14 l6-6 -2 10 L20 52z" fill="#ffd9da"/><path d="M10 44 l10 10" stroke="#ffd9da" stroke-width="6" stroke-linecap="round"/>',
  multi:'<path d="M12 52 L34 18 M26 54 L48 20" stroke="#ffd9da" stroke-width="6" stroke-linecap="round"/>',
  defendI:'<path d="M32 6 l20 7 v16 c0 14-9 23-20 29 C21 52 12 43 12 29 V13z" fill="#d6f0fa"/>',
  buffI:'<path d="M32 8 l16 20 H38 v28 H26 V28 H16z" fill="#e6d6ff"/>',
  debuffI:'<path d="M32 56 L16 36 h10 V8 h12 v28 h10z" fill="#ffd9da"/>',
};
export function icon(name) {
  return `<svg viewBox="0 0 64 64" aria-hidden="true">${I[name] || I.sword}</svg>`;
}

// ---- figures: layered-shape characters, one palette per creature ----
function eyes(x1, x2, y, r, fill) {
  return `<circle cx="${x1}" cy="${y}" r="${r}" fill="${fill}"/><circle cx="${x2}" cy="${y}" r="${r}" fill="${fill}"/>`;
}
const FIGURES = {
  hero: `<path d="M60 210 L74 96 q26-22 52 0 l14 114z" fill="#7a3c10"/>
    <path d="M74 96 q26-22 52 0 l4 34 q-30 14-60 0z" fill="#a3521a"/>
    <circle cx="100" cy="66" r="30" fill="#e8b98a"/>
    <path d="M68 62 a32 32 0 0 1 64 0 l-4-26 a34 20 0 0 0-56 0z" fill="#3a2a1a"/>
    <path d="M70 40 q30-26 60 0 l-6 10 q-24-16-48 0z" fill="#ff7a2f"/>
    ${eyes(89, 111, 66, 3.4, '#2a1a0e')}
    <path d="M90 82 q10 6 20 0" stroke="#8a5a3b" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M136 110 L176 58 l7-5 -3 12 -34 54z" fill="#dfe6ee"/>
    <path d="M128 118 l14 12" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/>
    <circle cx="58" cy="128" r="17" fill="#ff7a2f" opacity=".9"/>
    <path d="M58 112 q9 12 0 24 q-9-12 0-24" fill="#ffb347"/>`,
  imp: `<path d="M58 196 q-6-58 42-70 q48 12 42 70z" fill="#b03a2e"/>
    <circle cx="100" cy="96" r="42" fill="#c94a3a"/>
    <path d="M64 70 L44 30 l34 18z M136 70 L156 30 l-34 18z" fill="#7a241c"/>
    ${eyes(84, 116, 92, 6, '#ffe9a8')}
    <path d="M78 118 q22 14 44 0 l-8 12 h-28z" fill="#5e1a12"/>
    <path d="M86 122 l5 10 5-10 M106 122 l5 10 5-10" fill="#f3e6cf"/>
    <path d="M52 150 q-26 6-30 34 M148 150 q26 6 30 34" stroke="#b03a2e" stroke-width="13" fill="none" stroke-linecap="round"/>`,
  hound: `<path d="M34 150 q0-52 62-56 q58 2 70 44 l14 30 q-70 26-146-2z" fill="#4a4038"/>
    <circle cx="152" cy="104" r="34" fill="#574a3e"/>
    <path d="M132 78 L118 40 l30 22z M168 76 l10-38 16 32z" fill="#33291f"/>
    <path d="M168 118 q26 4 24 18 q-14 12-34 4z" fill="#33291f"/>
    ${eyes(142, 166, 100, 5, '#ffb347')}
    <path d="M170 132 l4 12 6-10 M186 130 l3 11 6-9" fill="#f3e6cf"/>
    <path d="M52 168 v34 M140 172 v30" stroke="#4a4038" stroke-width="15" stroke-linecap="round"/>
    <path d="M36 128 q-26-14-24-44" stroke="#574a3e" stroke-width="11" fill="none" stroke-linecap="round"/>`,
  acolyte: `<path d="M56 204 L72 84 q28-20 56 0 l16 120z" fill="#3d3350"/>
    <path d="M72 84 q28-20 56 0 l2 30 q-30 12-60 0z" fill="#54477a"/>
    <circle cx="100" cy="60" r="27" fill="#cbb7e8"/>
    <path d="M70 56 a30 30 0 0 1 60 0 l-8-34 a26 16 0 0 0-44 0z" fill="#2c2340"/>
    ${eyes(90, 110, 60, 3.6, '#2c2340')}
    <path d="M92 76 q8 4 16 0" stroke="#7d6ba8" stroke-width="3" fill="none"/>
    <path d="M140 196 V70" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/>
    <circle cx="140" cy="56" r="15" fill="#b388ff"/><circle cx="140" cy="56" r="7" fill="#e6d6ff"/>`,
  brute: `<path d="M40 204 L52 92 q48-34 96 0 l12 112z" fill="#6b4a2f"/>
    <circle cx="100" cy="66" r="34" fill="#8a6238"/>
    <path d="M64 52 q36-30 72 0 l-4 14 q-32-18-64 0z" fill="#4a3421"/>
    ${eyes(86, 114, 68, 4.6, '#ffb347')}
    <path d="M82 90 h36 M88 90 v10 M100 90 v12 M112 90 v10" stroke="#f3e6cf" stroke-width="4"/>
    <path d="M48 116 q-34 22-26 66 M152 116 q34 22 26 66" stroke="#6b4a2f" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="M70 140 h60" stroke="#3a2a1a" stroke-width="10"/>`,
  serpent: `<path d="M30 204 q60-16 52-58 q-6-34 34-44 q44-10 50 26 q4 30-28 40" fill="none" stroke="#2e6b4f" stroke-width="30" stroke-linecap="round"/>
    <circle cx="150" cy="82" r="30" fill="#37936a"/>
    <path d="M126 62 q24-22 48 0 l-6 10 q-18-12-36 0z" fill="#ff7a2f"/>
    ${eyes(140, 164, 80, 5, '#ffe9a8')}
    <path d="M168 98 q20 2 26 12 M194 110 l10-6 M194 110 l12 4" stroke="#e5484d" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M60 176 q14 10 30 4 M96 132 q14 8 28 2" stroke="#ffb347" stroke-width="6" fill="none"/>`,
  knight: `<path d="M54 204 L66 92 q34-24 68 0 l12 112z" fill="#3c4450"/>
    <path d="M66 92 q34-24 68 0 l3 34 q-37 14-74 0z" fill="#525d6b"/>
    <rect x="72" y="30" width="56" height="58" rx="14" fill="#6b7684"/>
    <path d="M78 56 h44 M100 34 v44" stroke="#14181e" stroke-width="7"/>
    <path d="M100 30 q-4-24 14-30 q2 16-6 30z" fill="#e5484d"/>
    <circle cx="100" cy="130" r="13" fill="#ff7a2f"/>
    <path d="M140 108 L182 52 l7-4 -3 11 -36 58z" fill="#dfe6ee"/>
    <path d="M44 118 q-16 34-6 66 l30 8 q6-40-6-70z" fill="#525d6b" stroke="#8d99ae" stroke-width="3"/>`,
  wraith: `<path d="M56 196 q-8-84 44-118 q52 34 44 118 l-16-14 -14 16 -14-16 -14 16 -14-16z" fill="#9db4c8" opacity=".92"/>
    <circle cx="100" cy="84" r="34" fill="#c3d5e4"/>
    ${eyes(86, 114, 84, 6, '#17384d')}
    <ellipse cx="100" cy="110" rx="9" ry="14" fill="#17384d"/>
    <path d="M58 130 q-28 10-34 38 M142 130 q28 10 34 38" stroke="#9db4c8" stroke-width="12" fill="none" stroke-linecap="round"/>`,
  golem: `<path d="M36 204 L48 84 h104 l12 120z" fill="#57432f"/>
    <rect x="64" y="26" width="72" height="58" rx="10" fill="#6b5138"/>
    ${eyes(84, 116, 54, 6, '#ffb347')}
    <path d="M76 72 h48" stroke="#2a1f15" stroke-width="7"/>
    <rect x="74" y="110" width="52" height="52" rx="8" fill="#241a12"/>
    <path d="M100 122 q16 18 0 34 q-16-16 0-34" fill="#ff7a2f"/>
    <path d="M48 96 q-30 40-20 92 M152 96 q30 40 20 92" stroke="#57432f" stroke-width="24" fill="none" stroke-linecap="round"/>
    <path d="M60 84 l14 18 M140 84 l-14 18" stroke="#ffb347" stroke-width="5"/>`,
  inquisitor: `<path d="M52 204 L68 78 q32-22 64 0 l16 126z" fill="#5e1a2e"/>
    <path d="M68 78 q32-22 64 0 l2 34 q-34 14-68 0z" fill="#7d2440"/>
    <circle cx="100" cy="54" r="28" fill="#e8c9a8"/>
    <path d="M70 48 a30 30 0 0 1 60 0 l4-30 h-68z" fill="#f3e6cf"/>
    ${eyes(90, 110, 56, 3.6, '#5e1a2e')}
    <path d="M90 74 h20" stroke="#8a5a3b" stroke-width="3"/>
    <path d="M142 190 V64 M128 84 h28" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/>
    <circle cx="100" cy="132" r="12" fill="#f5c542"/>`,
  warden: `<path d="M44 210 L58 84 q42-30 84 0 l14 126z" fill="#2a2019"/>
    <path d="M58 84 q42-30 84 0 l4 40 q-46 18-92 0z" fill="#453322"/>
    <circle cx="100" cy="58" r="32" fill="#d8c3a0"/>
    <path d="M64 44 L74 10 l16 20 L100 4 l10 26 16-20 10 34 q-36-14-72 0z" fill="#f5c542"/>
    ${eyes(87, 113, 60, 4.4, '#e5484d')}
    <path d="M86 82 q14 8 28 0" stroke="#7a5c38" stroke-width="4" fill="none"/>
    <path d="M100 118 q20 24 0 46 q-20-22 0-46" fill="#ff7a2f"/>
    <path d="M146 110 L190 44 l8-4 -4 13 -38 66z" fill="#dfe6ee"/>
    <path d="M52 120 q-26 30-18 72" stroke="#453322" stroke-width="18" fill="none" stroke-linecap="round"/>`,
};
export function figure(name) {
  return `<svg viewBox="0 0 200 220" aria-hidden="true">${FIGURES[name] || FIGURES.imp}</svg>`;
}
export function spireArt() {
  return `<svg viewBox="0 0 520 190" class="title-spire" aria-hidden="true">
    <path d="M210 190 L238 60 h44 l28 130z" fill="#2c2015"/>
    <path d="M232 60 L260 8 L288 60z" fill="#453322"/>
    <circle cx="260" cy="34" r="9" fill="#ffb347"/>
    ${[86, 116, 146].map(y => `<rect x="248" y="${y}" width="24" height="16" rx="7" fill="#ff9a3d"/>`).join('')}
    <path d="M120 190 L160 110 h34 l26 80z M300 190 L326 110 h34 l40 80z" fill="#241a12"/>
    <path d="M60 190 q200-26 400 0 l0 0 h-400z" fill="#1a130e"/>
    <circle cx="150" cy="70" r="4" fill="#ffb347"/><circle cx="380" cy="52" r="3" fill="#ffb347"/>
    <circle cx="420" cy="96" r="4" fill="#ff7a2f"/><circle cx="96" cy="110" r="3" fill="#ff7a2f"/>
  </svg>`;
}

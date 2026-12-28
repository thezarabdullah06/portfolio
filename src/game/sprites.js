// Crisp hand-crafted pixel-art sprites rendered to offscreen canvases (zero external image downloads).

function makeSprite(rows, palette) {
  const h = rows.length;
  const w = rows[0].length;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  for (let y = 0; y < h; y++) {
    const row = rows[y];
    for (let x = 0; x < w; x++) {
      const ch = row[x];
      const col = palette[ch];
      if (!col) continue;
      ctx.fillStyle = col;
      ctx.fillRect(x, y, 1, 1);
    }
  }
  return c;
}

// THEZAR — Original crisp 14x16 pixel mascot (Navy Unpak/KSPM cap & jacket, terracotta scarf/accents, warm skin)
const CHAR_PAL = {
  '.': null,
  k: '#171923', // dark outline / hair / boots
  b: '#1d4e89', // cobalt cap & jacket
  l: '#3b82c4', // cap/jacket highlight
  t: '#c84b31', // terracotta scarf/accent
  g: '#f5c242', // brass button / visor badge
  s: '#f4c7a1', // skin
  w: '#ffffff', // shirt / eyes highlight
  p: '#2f3542', // dark trousers
  d: '#5a3a22', // shoes
};

export function buildSprites() {
  const playerIdle = makeSprite([
    '....bbbbbb....',
    '...bbllbbbg...',
    '...bbkkkkbbk..',
    '...ksswskswk..',
    '...kssssssk...',
    '....kssskk....',
    '...tttttttk...',
    '..bbwbbbbwbb..',
    '..bbwbgbbwbb..',
    '..ssbbbbbbss..',
    '...kppppppk...',
    '...kpp..ppk...',
    '...kpp..ppk...',
    '..kddd..dddk..',
    '..kkkk..kkkk..',
    '..............',
  ], CHAR_PAL);

  const playerWalk1 = makeSprite([
    '....bbbbbb....',
    '...bbllbbbg...',
    '...bbkkkkbbk..',
    '...ksswskswk..',
    '...kssssssk...',
    '....kssskk....',
    '...tttttttk...',
    '..bbwbbbbwbb..',
    '.ssbwbgbbwbss.',
    '...bbbbbbbb...',
    '...kppppppk...',
    '..kppk..kppk..',
    '.kppk....kppk.',
    '.kddk....kddk.',
    '.kkkk....kkkk.',
    '..............',
  ], CHAR_PAL);

  const playerWalk2 = makeSprite([
    '....bbbbbb....',
    '...bbllbbbg...',
    '...bbkkkkbbk..',
    '...ksswskswk..',
    '...kssssssk...',
    '....kssskk....',
    '...tttttttk...',
    '..bbwbbbbwbb..',
    '..sswbgbbwss..',
    '...kbbbbbbk...',
    '....kppppk....',
    '....kppppk....',
    '...kpp..ppk...',
    '...kdd..ddk...',
    '...kkk..kkk...',
    '..............',
  ], CHAR_PAL);

  const playerJump = makeSprite([
    '....bbbbbb.ss.',
    '...bbllbbbgss.',
    '...bbkkkkbbkb.',
    '...ksswskswkb.',
    '...ksssssskb..',
    '....kssskk....',
    '..ttttttttk...',
    '.ssbwbbbbwb...',
    '...bbbbbbbb...',
    '...kppppppk...',
    '..kppk..kppk..',
    '..kddk...kddk.',
    '..kkkk...kkkk.',
    '..............',
    '..............',
    '..............',
  ], CHAR_PAL);

  // Classic 16x16 Mystery '?' Block (animated shimmer via bright/gold frames)
  const BLOCK_PAL = {
    k: '#3d240b',
    y: '#f7b928',
    l: '#ffe478',
    d: '#c97c10',
    w: '#fff9df',
  };
  const qBlock = makeSprite([
    'kkkkkkkkkkkkkkkk',
    'klllllllllllllkk',
    'kllyyyyyyyyyyydk',
    'klydyyyyyyyyydyk',
    'klyyywwwwwwyyydk',
    'klyywwkkkkwwyydk',
    'klyywwk..kwwyydk',
    'klyyykk.kwwkyydk',
    'klyyyyykwwkkyydk',
    'klyyyyywwkkyyydk',
    'klyyyyykkkyyyydk',
    'klyyyyywwyyyyydk',
    'klydyyykkkyyydyk',
    'kldyyyyyyyyyyddk',
    'kkdddddddddddddk',
    'kkkkkkkkkkkkkkkk',
  ], BLOCK_PAL);

  const qBlockUsed = makeSprite([
    'kkkkkkkkkkkkkkkk',
    'kbbbbbbbbbbbbbbk',
    'kbddddddddddddbk',
    'kbdldddddddlddbk',
    'kbddddddddddddbk',
    'kbddddddddddddbk',
    'kbddddddddddddbk',
    'kbddddddddddddbk',
    'kbddddddddddddbk',
    'kbddddddddddddbk',
    'kbddddddddddddbk',
    'kbddddddddddddbk',
    'kbdldddddddlddbk',
    'kbddddddddddddbk',
    'kbbbbbbbbbbbbbbk',
    'kkkkkkkkkkkkkkkk',
  ], { k: '#1e1b18', b: '#8e8476', d: '#6f6659', l: '#4a433b' });

  // Warm terracotta pixel brick (16x16)
  const brick = makeSprite([
    'kkkkkkkkkkkkkkkk',
    'ktttttttkttttttk',
    'kttlllttkttllltt',
    'ktttttttkttttttk',
    'kdddddddkddddddk',
    'kkkkkkkkkkkkkkkk',
    'ktttktttttttkttk',
    'klltkttlllttkllt',
    'ktttktttttttkttk',
    'kdddkdddddddkddk',
    'kkkkkkkkkkkkkkkk',
    'ktttttttkttttttk',
    'kttlllttkttllltt',
    'ktttttttkttttttk',
    'kdddddddkddddddk',
    'kkkkkkkkkkkkkkkk',
  ], { k: '#3a1a12', t: '#c84b31', l: '#e47255', d: '#8d2f1c' });

  // Trophy cup (14x14) for Penghargaan zone
  const trophy = makeSprite([
    '..kkkkkkkkkk..',
    'kkkyyyyyyyykkk',
    'kykylyyyylykyk',
    'kykyyyyyyyykyk',
    '.kkyywwwwyykk.',
    '..kkyyyyyykk..',
    '...kkyyyykk...',
    '....kkyykk....',
    '.....kddk.....',
    '....kkddkk....',
    '...kkyyyykk...',
    '..kbbbbbbbbk..',
    '..kbbbbbbbbk..',
    '..kkkkkkkkkk..',
  ], { k: '#2d2010', y: '#f5be35', l: '#fff19a', w: '#ffffff', d: '#c98212', b: '#1d4e89' });

  // Power-up Star (14x14) for Keahlian zone
  const star = makeSprite([
    '......kk......',
    '.....kyyk.....',
    '.....kyyk.....',
    '....klyylk....',
    'kkkkklyylkkkkk',
    'klyyyyyyyyyylk',
    '.klyykwwkyylk.',
    '..kyykwwkyyk..',
    '..kyyyyyyyyk..',
    '.klyyykkyyylk.',
    '.kyyyk..kyyyk.',
    'klyyk....kyylk',
    'kkkk......kkkk',
    '..............',
  ], { k: '#362308', y: '#ffd034', l: '#fff3a1', w: '#171923' });

  // Small cobalt/gold project chest (16x14)
  const chest = makeSprite([
    '..kkkkkkkkkkkk..',
    '.kbbbbbbbbbbbbk.',
    'kbllllllllllllbk',
    'kblyyybbbbbyyybk',
    'kkkkkkkkkkkkkkkk',
    'kdddddywwydddddk',
    'kdddddykkydddddk',
    'kdddddggggdddddk',
    'kddddddddddddddk',
    'kdbbbbbbbbbbbbdk',
    'kddddddddddddddk',
    'kddddddddddddddk',
    'kkkkkkkkkkkkkkkk',
    '................',
  ], { k: '#161b26', b: '#1d4e89', l: '#3c78be', d: '#143863', y: '#f5be35', g: '#c98212', w: '#fff5b8' });

  return {
    playerIdle,
    playerWalk1,
    playerWalk2,
    playerJump,
    qBlock,
    qBlockUsed,
    brick,
    trophy,
    star,
    chest,
  };
}

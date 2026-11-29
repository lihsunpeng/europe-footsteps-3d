/* 石板路上的足跡 3D：會動應用／色彩計劃／心智圖 資料（extras kit v1） */
window.XCFG = {
  base: 'extras/',
  projectZh: '石板路上的足跡 3D',
  projectEn: 'Footprints on Cobblestones 3D',
  motion: {
    W: 1400, H: 865,
    bg: 'motion/bg.webp',
    alt: '阿爾貝羅貝洛石板街：掛在空中的紅色愛心輕輕擺動，粉紅足跡沿著石板路往前走',
    subtitleEn: 'Cinemagraph from our own Alberobello photo',
    intro: '用本站第 6 站阿爾貝羅貝洛的照片，學 Threads 範例的「靜態插畫局部會動」做法：街道與房子不動，只讓掛在空中的愛心像被風吹一樣擺動，再加上一步一步往前走的粉紅足跡、閃爍的小燈泡和飄落的花瓣。上方畫面占 61.8%、下方文字帶 38.2%，是黃金比例。',
    introEn: 'Street stays still; only the hanging hearts sway, footprints walk the cobblestones, bulbs twinkle and petals drift. Image 61.8% / text band 38.2% (golden ratio).',
    layers: [
      { file: 'motion/heart0.webp', x: 98,  y: 211, w: 153, h: 137, pivotX: 50.7, a: 5,   d: 3.4, dl: 0 },
      { file: 'motion/heart1.webp', x: 440, y: 256, w: 153, h: 144, pivotX: 51,   a: 4,   d: 4.1, dl: -1.2 },
      { file: 'motion/heart2.webp', x: 784, y: 215, w: 156, h: 144, pivotX: 50,   a: 4.5, d: 3.7, dl: -0.6 },
      { file: 'motion/heart3.webp', x: 1129,y: 94,  w: 155, h: 144, pivotX: 52.3, a: 3.5, d: 4.4, dl: -2.0 },
      { file: 'motion/heart4.webp', x: 1096,y: 348, w: 106, h: 102, pivotX: 50.9, a: 6,   d: 3.0, dl: -0.9 },
      { file: 'motion/heart5.webp', x: 309, y: 380, w: 92,  h: 93,  pivotX: 48.9, a: 6,   d: 3.2, dl: -1.6 }
    ],
    glows: [ { x: 241, y: 150, d: 2.2 }, { x: 632, y: 153, d: 2.8, dl: -0.7 }, { x: 1012, y: 130, d: 2.5, dl: -1.4 }, { x: 938, y: 44, d: 3.1, dl: -0.3 } ],
    steps: [
      { x: 688, y: 846, s: 1.0,  r: -4, dl: 0 },
      { x: 728, y: 812, s: 0.92, r: 4,  dl: 0.6 },
      { x: 700, y: 780, s: 0.84, r: -4, dl: 1.2 },
      { x: 736, y: 752, s: 0.76, r: 4,  dl: 1.8 },
      { x: 712, y: 727, s: 0.68, r: -4, dl: 2.4 },
      { x: 742, y: 705, s: 0.6,  r: 4,  dl: 3.0 }
    ],
    petals: 6,
    titleZh: '石板路上的足跡 3D',
    sub: '希臘｜土耳其｜義大利｜波蘭　25 站',
    cta: '走進石板路 Walk in',
    ctaAction: function(){ var b = document.querySelector('#views [data-v="street"]'); if (b) b.click(); },
    howRef: [
      '整支影片 10 秒、1:1 方形，是一張插畫做成「循環動態圖」（cinemagraph），不是重畫動畫。',
      '分層：前景的葉子、小花各自是一層，主角的臉與眼睛完全不動，視線一直停在主角上。',
      '動作很小、很慢：葉子左右擺動、小花輕輕晃，像被風吹；首尾相接，可以無限循環。',
      '畫面上方約 6 成是會動的插畫，下方約 4 成是黑底文字帶（接近 61.8 : 38.2 黃金比例）；標題、副標、「立即報名 >」都不動。',
      '左側一條白色直線帶出標題，行動按鈕放在右下角，也就是視線最後停留的位置。'
    ],
    howOurs: [
      '素材：直接用本站第 6 站的現成照片（阿爾貝羅貝洛蘑菇屋街道），裁成 1.618 : 1 放在上方 61.8%。',
      '分層：用色彩遮罩把 6 顆紅色愛心各自切成一層，原位置用 LaMa 補圖補成乾淨的街景，愛心才能擺動又不留下殘影。',
      '動作：愛心以「吊掛點」為軸各自擺 3.5–6 度、3–4.4 秒，彼此錯開；足跡沿石板路由近到遠一步步出現、越遠越小；路燈與燈泡閃爍；粉色花瓣飄落。',
      '不動的部分：街道、房子、天空，以及下方文字帶（標題、站數、行動按鈕），符合「主體不動、局部會動」。',
      '色彩用本專案定版粉暖色票（足跡 #F894BB／#ED6578、花瓣 #F894BB／#F6925A）；按鈕「走進石板路」會直接帶你進入石板路模式。'
    ],
    uses: [
      '錄成 10 秒循環影片，當 Threads／IG 貼文或限動的開場。',
      '演講投影片封面、活動海報的數位版（同一張圖，掃描 QR 進入網站）。',
      '平台首頁卡片的動態縮圖。'
    ]
  },
  color: {
    ink: '#6b2a3a', bg: '#fff6f3',
    intro: '本專案的色彩計劃 = 平台定版的日系 Q 版粉暖色票（介面）＋ 依朗克洛「色彩地理學」從本站照片取樣的四國地方色（只用在國家標籤、路線與照片框）。介面一律粉暖，地方色只占一成，讓 25 站看起來是同一個作品。',
    core: [
      { hex: '#F894BB', zh: '櫻花粉', en: 'Sakura Pink', role: '主色：框線、標籤' },
      { hex: '#ED6578', zh: '珊瑚粉', en: 'Coral', role: '主色：按鈕、標題' },
      { hex: '#EA3C3C', zh: '莓果紅', en: 'Berry Red', role: '強調：站名、目前位置' },
      { hex: '#F6925A', zh: '杏橘', en: 'Apricot', role: '點綴：導覽、日期' },
      { hex: '#FFF6F3', zh: '奶油白', en: 'Cream', role: '底色' },
      { hex: '#6B2A3A', zh: '可可棕', en: 'Cocoa', role: '文字' }
    ],
    ratio: [ { hex: '#FFF6F3', label: '底色 Base', pct: 60 }, { hex: '#F894BB', label: '粉色 Pinks', pct: 30 }, { hex: '#F6925A', label: '點綴 Accent', pct: 10 } ],
    ratioNote: '60-30-10 rule: 60% cream base, 30% pinks for frames and buttons, 10% red/apricot/local accents.',
    accentTitle: '四國地方色（從本站照片 K-means 取樣）Local accents sampled from our photos',
    accentNote: '方法：每國取各站照片縮圖，用 K-means 分成 10 群，挑出最能代表當地的 4 色（牆、石、屋頂、天空或海）。',
    accents: [
      { zh: '希臘 8 站', en: 'Greece', colors: [ { hex: '#DCD9D4', zh: '大理石白' }, { hex: '#D3BA9B', zh: '石灰岩' }, { hex: '#C58758', zh: '陶土' }, { hex: '#59729C', zh: '愛琴海藍' } ] },
      { zh: '土耳其 3 站', en: 'Türkiye', colors: [ { hex: '#DBDEE1', zh: '白牆' }, { hex: '#CFBDA9', zh: '砂岩' }, { hex: '#CF9259', zh: '香料銅' }, { hex: '#5D6D9F', zh: '伊茲尼克藍' } ] },
      { zh: '義大利 1 站', en: 'Italy', colors: [ { hex: '#DDDAD7', zh: '蘑菇屋白' }, { hex: '#CDC0B4', zh: '石板' }, { hex: '#74655A', zh: '石灰石屋頂' }, { hex: '#5F84CE', zh: '亞得里亞藍' } ] },
      { zh: '波蘭 13 站', en: 'Poland', colors: [ { hex: '#E4E0D9', zh: '灰泥白' }, { hex: '#DBAA7F', zh: '山牆杏' }, { hex: '#C47553', zh: '磚紅' }, { hex: '#7197D4', zh: '波羅的海藍' } ] }
    ],
    apply: {
      longyearbyen: { how: '「每國一色、同色收邊」：希臘、土耳其、義大利、波蘭各指定一個主色，站點標籤、路線與照片框都用同一色，切換國家一眼就分得出來。', palette: { p1: '#D9A13B', p2: '#B5432F', p3: '#2F6E7A', p4: '#4F7D5C' } },
      burano: { how: '「相鄰不同色」：25 站清單與地圖標籤依序輪替 4 個高彩色，像布拉諾的房子一樣有節奏，長清單不單調。', palette: { p1: '#F2A1B4', p2: '#E4572E', p3: '#3F88C5', p4: '#F3C13A' } },
      tirana: { how: '「大膽色塊當章節」：每個國家的開頭頁加一塊幾何色塊與大字國名，像地拉那的立面一樣用色彩宣告「進入新章節」。', palette: { p1: '#F4D35E', p2: '#7A3E9D', p3: '#E63946', p4: '#F28C28' } },
      favela: { how: '「整條路線做漸層」：25 站依旅行順序從暖到冷排成一條彩虹漸層，地圖上的路線線條一路變色，整體統一又熱鬧。', palette: { p1: '#FFB400', p2: '#FF5A5F', p3: '#7B0099', p4: '#00A699' } },
      lenclos: { how: '「現場取樣」：就是本頁上方的四國地方色——從我們自己拍的照片取樣，再挑代表色；試套用後介面會換成地中海與波蘭的土石色。', palette: { p1: '#DBAA7F', p2: '#C47553', p3: '#59729C', p4: '#C58758' } }
    }
  },
  mind: {
    center: '石板路上的足跡 3D', centerEn: 'Footprints on Cobblestones 3D',
    intro: '依博贊心智圖的格式：中心是作品名稱，六條彩色主枝由粗到細往外長，一條線只寫一個關鍵詞；左右平衡，虛線是跨枝關係。',
    branches: [
      { zh: '旅程', en: 'Journey', color: '#ED6578', kids: ['希臘 8 站', '土耳其 3 站', '義大利 1 站', '波蘭 13 站', '共 25 站'] },
      { zh: '互動', en: 'Interaction', color: '#F6925A', kids: ['3D 地球開場', '歐洲地圖飛行', '石板路漫遊', '自動導覽', '上一站／下一站'] },
      { zh: '內容', en: 'Content', color: '#EA3C3C', kids: ['每站 8–12 張照片', '中英文說明', '講義圖', '旅途合照', '本站專屬連結'] },
      { zh: '設計', en: 'Design', color: '#F894BB', kids: ['Q 版粉暖色票', '圓角卡片按鈕', '黃金比例構圖', '會動的設計應用', '色彩計劃'] },
      { zh: '技術', en: 'Technology', color: '#C47553', kids: ['three.js 3D', 'Natural Earth 地圖', 'WebP 照片', 'GitHub Pages', '?v= 版本號'] },
      { zh: '觀眾', en: 'Audience', color: '#59729C', kids: ['雲科大演講', '創設系師生', '朋友分享連結', '手機與電腦'] }
    ],
    links: [ [1, 2, 2, 0, '走進照片'], [5, 0, 2, 2, '演講講義'] ],
    refUse: {
      buzan: '整張圖的格式：中心作品名、六條彩色主枝、一線一詞。',
      encyclopedie: '先分六大類（旅程、互動、內容、設計、技術、觀眾），再往下展開。',
      porphyry: '「旅程」一枝依同一標準分類：國家 → 站數。',
      darwin: '這張圖是作品的思考草圖，之後每加一站、一個功能就再長一枝。',
      lombardi: '用虛線畫出跨枝關係，例如「石板路漫遊」連到「每站照片」。'
    }
  },
  sopMotion: [
    '每個專案都要有一件「會動的設計作品應用」，做法參考 Threads @designkuntw 範例：主體不動、局部會動、首尾循環（約 10 秒）。',
    '盡量用專案現成素材（照片、截圖、插畫），先分層再做動態；被移走的物件位置要補圖，不留殘影。',
    '動作幅度小（擺動 ≤ 6 度）、速度慢（3–5 秒一次），各層錯開，不要同步。',
    '版面用黃金比例構圖法（/workspace/sop/黃金比例構圖法.md）：畫面 61.8%、文字帶 38.2%，行動按鈕放在視線最後停留的位置。',
    '文字不動；尊重「減少動態」設定；要有暫停鍵。'
  ],
  sopColor: [
    '每個專案都要有「色彩計劃 Color Plan」按鈕，內容包含：定版主色票（色號＋用途）、60-30-10 比例、文字對比檢查。',
    '介面維持平台定版日系 Q 版粉暖色票 #F894BB、#ED6578、#EA3C3C、#F6925A；地方色或主題色只占約一成。',
    '附五個成功的國外色彩計劃（附來源），每個都要寫出「套用到本專案」怎麼做，並可一鍵試套用、一鍵還原。',
    '取色先從專案自己的照片或素材取樣（朗克洛色彩地理學），不憑空挑色。'
  ],
  sopMind: [
    '每個專案都要有「心智圖 Mind Map」：中心作品名、5–6 條彩色主枝、一線一詞、左右平衡（博贊格式）。',
    '分類每一層用同一個標準；跨枝關係用虛線（Lombardi）。',
    '附全世界五個出色心智圖範例（附來源）與「本專案怎麼用」。',
    '手機要能左右拖曳與放大縮小，並附文字版大綱。'
  ]
};

/* 石板路上的足跡 3D：會動應用／色彩計劃／心智圖 資料（extras kit v1） */
window.XCFG = {
  base: 'extras/',
  projectZh: '石板路上的足跡 3D',
  projectEn: 'Footprints on Cobblestones 3D',
  motion: {
    W: 1400, H: 865,
    bg: 'motion/bg.webp',
    alt: '阿爾貝羅貝洛石板街：掛在空中的紅色愛心輕輕擺動，草綠足跡沿著石板路往前走',
    subtitleEn: 'Cinemagraph from our own Alberobello photo',
    intro: '用本站第 6 站阿爾貝羅貝洛的照片，學 Threads 範例的「靜態插畫局部會動」做法：街道與房子不動，只讓掛在空中的愛心像被風吹一樣擺動，再加上一步一步往前走的草綠足跡、閃爍的小燈泡和飄落的草綠與杏橘色花瓣。上方畫面占 61.8%、下方文字帶 38.2%，是黃金比例。',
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
      '動作：愛心以「吊掛點」為軸各自擺 3.5–6 度、3–4.4 秒，彼此錯開；足跡沿石板路由近到遠一步步出現、越遠越小；路燈與燈泡閃爍；草綠與杏橘色花瓣飄落。',
      '不動的部分：街道、房子、天空，以及下方文字帶（標題、站數、行動按鈕），符合「主體不動、局部會動」。',
      '色彩用本專案定版本週色票（足跡 #8FC878／#2F7D3A、花瓣 #8FC878／#E0A85C）；按鈕「走進石板路」會直接帶你進入石板路模式。'
    ],
    uses: [
      '錄成 10 秒循環影片，當 Threads／IG 貼文或限動的開場。',
      '演講投影片封面、活動海報的數位版（同一張圖，掃描 QR 進入網站）。',
      '平台首頁卡片的動態縮圖。'
    ]
  },
  guide: {
    v: 2, three: 'assets/three/build/three.module.js',
    title: '會動的設計作品應用：立勛導覽小人', titleEn: 'Motion Design Application · Li-Hsun the 3D guide',
    alt: '3D Q 版立勛小人在展示走廊裡走到每一站的照片前，停下、把照片放大，再走向下一站',
    intro: '依台北島 v44 定版的日系 Q 版自然色風格，做一個 3D 立勛小人（灰白捲髮、無框圓眼鏡、笑咪咪、中等身材）。他在淺綠展示走廊裡帶大家看 25 站：走到一件作品前停 1 秒 → 照片打開放大 3 秒 → 關上，再走向下一站，一直循環。服裝依當站國家換成當地傳統服飾的可愛版，帽子則呼應當站地標造型（例如阿爾貝羅貝洛戴蘑菇屋帽）。',
    introEn: 'A chibi 3D Li-Hsun walks the gallery: stop 1 s → photo opens 3 s → closes → next. Outfit follows the country, the hat echoes each station\'s landmark.',
    how: [
      '像本人：依立勛的大頭照做出灰白相間的捲髮、無框圓眼鏡、彎彎笑眼與笑口；體型用「中等身材」比例（頭大身小約 1 : 1.3 的 Q 版）。',
      '風格：沿用台北島 v44 定版日系 Q 版本週色票（#8FC878、#2F7D3A、#1B5E2E、#E0A85C），卡通三階光影（toon shading），圓潤無尖角。',
      '服裝依國家：希臘＝白襯衫＋愛琴海藍背心＋金色腰帶；土耳其＝白襯衫＋深紅金邊背心（yelek）＋條紋腰帶；義大利＝米白襯衫＋橄欖綠背心＋紅領巾；波蘭＝白襯衫＋紅背心＋彩色花點（羅維奇民俗花色）。只取顏色與輪廓做可愛版，不誇張、不搞笑、不刻板化。',
      '帽子呼應地標：每站換一頂當地地標造型的小帽子，換帽時「啵」一下彈出來；宗教建築只取外形輪廓，不放宗教符號。',
      '節奏：走路約 2 秒 → 停 1 秒（舉手指向作品）→ 放大 3 秒 → 關上 0.4 秒；可暫停／繼續、上一件／下一件；系統設定「減少動態」時預設暫停。'
    ],
    outfits: {
      gr: { zh: '希臘：白襯衫＋愛琴海藍背心', shirt: '#FFFFFF', vest: '#3D7FC8', sash: '#F6C46E', pants: '#3A4A6E' },
      tr: { zh: '土耳其：深紅金邊背心＋條紋腰帶', shirt: '#FFFDF6', vest: '#B8323A', sash: '#F6C46E', scarf: null, pants: '#4A4060', dots: ['#F6C46E', '#F6C46E', '#F6C46E', '#F6C46E', '#F6C46E'] },
      it: { zh: '義大利（普利亞）：橄欖綠背心＋紅領巾', shirt: '#FFF6E6', vest: '#7A8A4A', scarf: '#1B5E2E', pants: '#8A5E36' },
      pl: { zh: '波蘭：紅背心＋彩色民俗花點', shirt: '#FFFFFF', vest: '#D93A3A', pants: '#2F2A3A', dots: ['#F6C46E', '#3D8FD8', '#5CC24E', '#8FC878', '#FFFFFF'] }
    },
    works: [
     {
      "img": "photos/01/2026-01-22_19-12-45_t.webp",
      "full": "photos/01/2026-01-22_19-12-45.webp",
      "zh": "01 雅典",
      "en": "Athens · Greece",
      "cap": "夜間打燈的哈德良圖書館科林斯柱廊",
      "region": "gr",
      "hat": "corinthian",
      "hatZh": "科林斯柱帽"
     },
     {
      "img": "photos/02/2026-01-26_12-56-13_t.webp",
      "full": "photos/02/2026-01-26_12-56-13.webp",
      "zh": "02 MSC 郵輪",
      "en": "MSC Cruise · Greece",
      "cap": "甲板上的按摩池與海平線",
      "region": "gr",
      "hat": "cruise",
      "hatZh": "郵輪煙囪帽"
     },
     {
      "img": "photos/03/2026-01-27_08-39-19_t.webp",
      "full": "photos/03/2026-01-27_08-39-19.webp",
      "zh": "03 以弗所",
      "en": "Ephesus · Türkiye",
      "cap": "庫雷特斯大道通往塞爾蘇斯圖書館",
      "region": "tr",
      "hat": "celsus",
      "hatZh": "塞爾蘇斯圖書館帽"
     },
     {
      "img": "photos/04/2026-01-28_09-36-30_t.webp",
      "full": "photos/04/2026-01-28_09-36-30.webp",
      "zh": "04 伊斯坦堡",
      "en": "Istanbul · Türkiye",
      "cap": "彭立勛在藍色清真寺",
      "region": "tr",
      "hat": "domes",
      "hatZh": "圓頂尖塔帽"
     },
     {
      "img": "photos/05/2026-01-30_14-41-01_t.webp",
      "full": "photos/05/2026-01-30_14-41-01.webp",
      "zh": "05 科孚島",
      "en": "Corfu · Greece",
      "cap": "帕萊奧卡斯特里察海岸",
      "region": "gr",
      "hat": "belltower",
      "hatZh": "修道院鐘樓帽"
     },
     {
      "img": "photos/06/2026-01-31_11-41-29_t.webp",
      "full": "photos/06/2026-01-31_11-41-29.webp",
      "zh": "06 阿爾貝羅貝洛",
      "en": "Alberobello · Italy",
      "cap": "從高處看成片的蘑菇屋",
      "region": "it",
      "hat": "trullo",
      "hatZh": "蘑菇屋 trullo 帽"
     },
     {
      "img": "photos/07/2026-02-04_09-38-51_t.webp",
      "full": "photos/07/2026-02-04_09-38-51.webp",
      "zh": "07 雅典衛城",
      "en": "Acropolis · Greece",
      "cap": "帕德嫩神殿側面",
      "region": "gr",
      "hat": "parthenon",
      "hatZh": "帕德嫩神殿帽"
     },
     {
      "img": "photos/08/2026-02-04_13-42-13_t.webp",
      "full": "photos/08/2026-02-04_13-42-13.webp",
      "zh": "08 雅典博物館",
      "en": "Athens Museums · Greece",
      "cap": "女像柱近看",
      "region": "gr",
      "hat": "caryatids",
      "hatZh": "女像柱帽"
     },
     {
      "img": "photos/09/2026-02-10_12-27-53_t.webp",
      "full": "photos/09/2026-02-10_12-27-53.webp",
      "zh": "09 德爾菲",
      "en": "Delphi · Greece",
      "cap": "德爾菲古體育場",
      "region": "gr",
      "hat": "laurel",
      "hatZh": "月桂冠（德爾菲競技）"
     },
     {
      "img": "photos/10/2026-02-12_14-06-06_t.webp",
      "full": "photos/10/2026-02-12_14-06-06.webp",
      "zh": "10 梅特歐拉",
      "en": "Meteora · Greece",
      "cap": "巨岩頂上的魯薩努修道院",
      "region": "gr",
      "hat": "meteora",
      "hatZh": "巨岩修道院帽"
     },
     {
      "img": "photos/11/2026-02-14_17-03-33_t.webp",
      "full": "photos/11/2026-02-14_17-03-33.webp",
      "zh": "11 雅典市集",
      "en": "Athens Markets · Greece",
      "cap": "卡利德羅米烏街市集：番茄攤",
      "region": "gr",
      "hat": "tomato",
      "hatZh": "番茄帽"
     },
     {
      "img": "photos/12/2026-06-12_09-12-03_t.webp",
      "full": "photos/12/2026-06-12_09-12-03.webp",
      "zh": "12 伊斯坦堡",
      "en": "Istanbul · Türkiye",
      "cap": "地下水宮殿的柱林",
      "region": "tr",
      "hat": "cistern",
      "hatZh": "地下水宮殿柱拱冠"
     },
     {
      "img": "photos/13/2026-06-16_11-09-06_t.webp",
      "full": "photos/13/2026-06-16_11-09-06.webp",
      "zh": "13 華沙",
      "en": "Warsaw · Poland",
      "cap": "舊城的彩色房屋",
      "region": "pl",
      "hat": "oldtown",
      "hatZh": "彩色舊城屋冠"
     },
     {
      "img": "photos/14/2026-06-18_13-36-19_t.webp",
      "full": "photos/14/2026-06-18_13-36-19.webp",
      "zh": "14 卡齊米日多爾尼",
      "en": "Kazimierz Dolny · Poland",
      "cap": "市集廣場的拱廊屋",
      "region": "pl",
      "hat": "parapet",
      "hatZh": "文藝復興女兒牆冠"
     },
     {
      "img": "photos/15/2026-06-19_11-39-09_t.webp",
      "full": "photos/15/2026-06-19_11-39-09.webp",
      "zh": "15 托倫",
      "en": "Toruń · Poland",
      "cap": "細部：磚造哥德式階梯山牆與盲龕",
      "region": "pl",
      "hat": "gable",
      "hatZh": "磚造階梯山牆帽＋薑餅心"
     },
     {
      "img": "photos/16/2026-06-20_10-59-29_t.webp",
      "full": "photos/16/2026-06-20_10-59-29.webp",
      "zh": "16 羅茲",
      "en": "Łódź · Poland",
      "cap": "曼努法克圖拉的紅磚工廠",
      "region": "pl",
      "hat": "chimney",
      "hatZh": "紅磚煙囪帽"
     },
     {
      "img": "photos/17/2026-06-21_11-08-16_t.webp",
      "full": "photos/17/2026-06-21_11-08-16.webp",
      "zh": "17 格但斯克團結廣場・柯希基市場",
      "en": "Solidarity Square, Gdańsk · Koszyki Market · Poland",
      "cap": "柯希基市場前庭",
      "region": "pl",
      "hat": "basket",
      "hatZh": "菜籃帽（Koszyki＝籃子）"
     },
     {
      "img": "photos/18/2026-06-22_19-42-37_t.webp",
      "full": "photos/18/2026-06-22_19-42-37.webp",
      "zh": "18 弗羅茨瓦夫",
      "en": "Wrocław · Poland",
      "cap": "紅帽小矮人塑像",
      "region": "pl",
      "hat": "dwarf",
      "hatZh": "小矮人紅帽"
     },
     {
      "img": "photos/19/2026-06-23_16-07-29_t.webp",
      "full": "photos/19/2026-06-23_16-07-29.webp",
      "zh": "19 格但斯克",
      "en": "Gdańsk · Poland",
      "cap": "莫特拉瓦河畔的起重機",
      "region": "pl",
      "hat": "zuraw",
      "hatZh": "木造起重機帽"
     },
     {
      "img": "photos/20/2026-06-24_14-26-40_t.webp",
      "full": "photos/20/2026-06-24_14-26-40.webp",
      "zh": "20 馬爾堡",
      "en": "Malbork · Poland",
      "cap": "馬爾堡城堡全景",
      "region": "pl",
      "hat": "castle",
      "hatZh": "紅磚城堡塔帽"
     },
     {
      "img": "photos/21/2026-06-26_11-10-51_t.webp",
      "full": "photos/21/2026-06-26_11-10-51.webp",
      "zh": "21 索波特・格丁尼亞",
      "en": "Sopot · Gdynia · Poland",
      "cap": "歪房子",
      "region": "pl",
      "hat": "crooked",
      "hatZh": "歪房子帽"
     },
     {
      "img": "photos/22/2026-06-28_12-02-41_t.webp",
      "full": "photos/22/2026-06-28_12-02-41.webp",
      "zh": "22 海爾半島",
      "en": "Hel Peninsula · Poland",
      "cap": "海爾燈塔",
      "region": "pl",
      "hat": "lighthouse",
      "hatZh": "海爾燈塔帽"
     },
     {
      "img": "photos/23/2026-07-03_16-54-38_t.webp",
      "full": "photos/23/2026-07-03_16-54-38.webp",
      "zh": "23 克拉科夫",
      "en": "Kraków · Poland",
      "cap": "波浪形屋頂",
      "region": "pl",
      "hat": "waveroof",
      "hatZh": "波浪屋頂帽"
     },
     {
      "img": "photos/24/2026-07-04_18-03-36_t.webp",
      "full": "photos/24/2026-07-04_18-03-36.webp",
      "zh": "24 維利奇卡",
      "en": "Wieliczka · Poland",
      "cap": "鹽雕浮雕",
      "region": "pl",
      "hat": "miner",
      "hatZh": "礦工帽＋鹽結晶"
     },
     {
      "img": "photos/25/2026-07-08_16-31-45_t.webp",
      "full": "photos/25/2026-07-08_16-31-45.webp",
      "zh": "25 新胡塔・華沙",
      "en": "Nowa Huta · Warsaw · Poland",
      "cap": "俯瞰華沙街道",
      "region": "pl",
      "hat": "palace",
      "hatZh": "文化科學宮尖塔帽"
     }
    ]
  },
  color: {
    ink: '#1F3A1B', bg: '#EEF7E3',
    intro: '本專案的色彩計劃 = 平台定版的日系 Q 版本週色票（介面）＋ 依朗克洛「色彩地理學」從本站照片取樣的四國地方色（只用在國家標籤、路線與照片框）。介面用淺綠自然色票，地方色只占一成，讓 25 站看起來是同一個作品。',
    core: [
      { hex: '#8FC878', zh: '草綠', en: 'Fresh Green', role: '主色：框線、標籤' },
      { hex: '#2F7D3A', zh: '深草綠', en: 'Deep Green', role: '主色：按鈕、標題' },
      { hex: '#1B5E2E', zh: '森林綠', en: 'Forest Green', role: '強調：站名、目前位置' },
      { hex: '#E0A85C', zh: '杏橘', en: 'Apricot', role: '點綴：導覽、日期' },
      { hex: '#EEF7E3', zh: '奶油白', en: 'Cream', role: '底色' },
      { hex: '#1F3A1B', zh: '可可棕', en: 'Cocoa', role: '文字' }
    ],
    ratio: [ { hex: '#EEF7E3', label: '底色 Base', pct: 60 }, { hex: '#8FC878', label: '主色 Greens', pct: 30 }, { hex: '#E0A85C', label: '點綴 Accent', pct: 10 } ],
    ratioNote: '60-30-10 rule: 60% cream base, 30% greens for frames and buttons, 10% apricot/local accents.',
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
      burano: { how: '「相鄰不同色」：25 站清單與地圖標籤依序輪替 4 個高彩色，像布拉諾的房子一樣有節奏，長清單不單調。', palette: { p1: '#8FC878', p2: '#E4572E', p3: '#3F88C5', p4: '#F3C13A' } },
      tirana: { how: '「大膽色塊當章節」：每個國家的開頭頁加一塊幾何色塊與大字國名，像地拉那的立面一樣用色彩宣告「進入新章節」。', palette: { p1: '#F4D35E', p2: '#7A3E9D', p3: '#E63946', p4: '#F28C28' } },
      favela: { how: '「整條路線做漸層」：25 站依旅行順序從暖到冷排成一條彩虹漸層，地圖上的路線線條一路變色，整體統一又熱鬧。', palette: { p1: '#FFB400', p2: '#FF5A5F', p3: '#7B0099', p4: '#00A699' } },
      lenclos: { how: '「現場取樣」：就是本頁上方的四國地方色——從我們自己拍的照片取樣，再挑代表色；試套用後介面會換成地中海與波蘭的土石色。', palette: { p1: '#DBAA7F', p2: '#C47553', p3: '#59729C', p4: '#C58758' } }
    }
  },
  mind: {
    center: '石板路上的足跡 3D', centerEn: 'Footprints on Cobblestones 3D',
    intro: '依博贊心智圖的格式：中心是作品名稱，六條彩色主枝由粗到細往外長，一條線只寫一個關鍵詞；左右平衡，虛線是跨枝關係。每個節點都配上本站自己的照片或畫面截圖（博贊建議「用圖像」），點縮圖可放大。',
    branches: [
      { cap: '旅程：格但斯克莫特拉瓦河畔的起重機', zh: '旅程', en: 'Journey', color: '#2F7D3A', img: 'photos/19/2026-06-23_16-07-29_t.webp', full: 'photos/19/2026-06-23_16-07-29.webp', kids: [
        { t: '希臘 8 站', img: 'photos/07/2026-02-03_14-36-41_t.webp', full: 'photos/07/2026-02-03_14-36-41.webp', cap: '希臘・雅典衛城（第 7 站）' },
        { t: '土耳其 3 站', img: 'photos/04/2026-01-28_09-11-45_t.webp', full: 'photos/04/2026-01-28_09-11-45.webp', cap: '土耳其・伊斯坦堡（第 4 站）' },
        { t: '義大利 1 站', img: 'photos/06/2026-01-31_11-39-22_t.webp', full: 'photos/06/2026-01-31_11-39-22.webp', cap: '義大利・阿爾貝羅貝洛（第 6 站）' },
        { t: '波蘭 13 站', img: 'photos/13/2026-06-15_11-18-46_t.webp', full: 'photos/13/2026-06-15_11-18-46.webp', cap: '波蘭・華沙（第 13 站）' },
        { t: '共 25 站', img: 'extras/mm/europe_t.webp', full: 'extras/mm/europe.webp', cap: '歐洲地圖：25 站路線' }
      ] },
      { cap: '互動：3D 地球開場', zh: '互動', en: 'Interaction', color: '#E0A85C', img: 'extras/mm/globe_t.webp', full: 'extras/mm/globe.webp', kids: [
        { t: '3D 地球開場', img: 'extras/mm/globe_t.webp', full: 'extras/mm/globe.webp' },
        { t: '歐洲地圖飛行', img: 'extras/mm/fly_t.webp', full: 'extras/mm/fly.webp' },
        { t: '石板路漫遊', img: 'extras/mm/street_t.webp', full: 'extras/mm/street.webp' },
        { t: '自動導覽', img: 'extras/mm/tour_t.webp', full: 'extras/mm/tour.webp' },
        { t: '上一站／下一站', img: 'extras/mm/next_t.webp', full: 'extras/mm/next.webp' }
      ] },
      { cap: '內容：雅典的希臘回紋鐵窗', zh: '內容', en: 'Content', color: '#1B5E2E', img: 'photos/01/2026-01-22_13-04-34_t.webp', full: 'photos/01/2026-01-22_13-04-34.webp', kids: [
        { t: '每站 8–12 張照片', img: 'extras/mm/photos_t.webp', full: 'extras/mm/photos.webp' },
        { t: '中英文說明', img: 'extras/mm/caption_t.webp', full: 'extras/mm/caption.webp' },
        { t: '講義圖', img: 'photos/01/00_01_art_classical-orders_t.webp', full: 'photos/01/00_01_art_classical-orders.webp', cap: '講義圖：古典柱式' },
        { t: '旅途合照', img: 'photos/22/2026-06-28_11-14-19_t.webp', full: 'photos/22/2026-06-28_11-14-19.webp', cap: '旅途照片：波蘭海爾半島' },
        { t: '本站專屬連結', img: 'extras/mm/link_t.webp', full: 'extras/mm/link.webp' }
      ] },
      { cap: '設計：會動應用（阿爾貝羅貝洛）', zh: '設計', en: 'Design', color: '#8FC878', img: 'extras/mm/motion_t.webp', full: 'extras/mm/motion.webp', kids: [
        { t: 'Q 版本週色票', img: 'extras/mm/colortop_t.webp', full: 'extras/mm/colortop.webp' },
        { t: '圓角卡片按鈕', img: 'extras/mm/home_t.webp', full: 'extras/mm/home.webp' },
        { t: '黃金比例構圖', img: 'extras/mm/motiontop_t.webp', full: 'extras/mm/motiontop.webp' },
        { t: '會動的設計應用', img: 'extras/mm/motion_t.webp', full: 'extras/mm/motion.webp', cap: '會動應用：阿爾貝羅貝洛愛心擺動' },
        { t: '色彩計劃', img: 'extras/mm/tryon_t.webp', full: 'extras/mm/tryon.webp', cap: '色彩計劃：試套用布拉諾配色' }
      ] },
      { cap: '技術：three.js 3D 雅典場景', zh: '技術', en: 'Technology', color: '#C47553', img: 'extras/mm/athens_t.webp', full: 'extras/mm/athens.webp', kids: [
        { t: 'three.js 3D', img: 'extras/mm/athens_t.webp', full: 'extras/mm/athens.webp' },
        { t: 'Natural Earth 地圖', img: 'extras/mm/map_t.webp', full: 'extras/mm/map.webp', cap: 'Natural Earth 歐洲底圖' },
        { t: 'WebP 照片', img: 'extras/mm/lb_t.webp', full: 'extras/mm/lb.webp', cap: '照片放大（WebP）' },
        { t: 'GitHub Pages', img: 'extras/mm/home_t.webp', full: 'extras/mm/home.webp', cap: 'GitHub Pages 線上網站' },
        { t: '?v= 版本號', img: 'extras/mm/copied_t.webp', full: 'extras/mm/copied.webp', cap: '複製本站連結（含版本號）' }
      ] },
      { cap: '觀眾：手機版畫面一覽', zh: '觀眾', en: 'Audience', color: '#59729C', img: 'extras/mm/sheet_t.webp', full: 'extras/mm/sheet.webp', kids: [
        { t: '雲科大演講', img: 'photos/01/00_02_art_greek-vase-styles_t.webp', full: 'photos/01/00_02_art_greek-vase-styles.webp', cap: '雲科大演講講義：希臘陶瓶風格' },
        { t: '創設系師生', img: 'photos/09/00_01_art_daphni-octagon-dome_t.webp', full: 'photos/09/00_01_art_daphni-octagon-dome.webp', cap: '給創設系師生的講義圖：達芙妮修道院' },
        { t: '朋友分享連結', img: 'extras/mm/copied_t.webp', full: 'extras/mm/copied.webp' },
        { t: '手機與電腦', img: 'extras/mm/sheet_t.webp', full: 'extras/mm/sheet.webp', cap: '手機版畫面一覽' }
      ] }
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
    '（v1.3 新規）主要的會動應用改為「立勛導覽小人」：依台北島 v44 日系 Q 版自然色風格做 3D 立勛小人（參考本人大頭照：灰白捲髮、圓眼鏡、笑臉；體型用中性說法如「中等身材」），在展示走廊依序帶看每件作品：走到作品前停 1 秒 → 作品照片放大 3 秒 → 關上走向下一件，循環；要有暫停／繼續、上一件／下一件。',
    '小人服裝依作品所在地區換成當地典型服飾的可愛版（尊重文化、只取色彩與輪廓、不刻板化）；帽子或配件要呼應當站地標造型（例：阿爾貝羅貝洛＝灰白圓錐石頂＋頂端小尖飾的蘑菇屋帽）；宗教建築只取外形、不放宗教符號。',
    '原本的 Threads 式局部動態（愛心擺動）保留為次要版本，放在導覽小人下方。',
    '每個專案都要有一件「會動的設計作品應用」，做法參考 Threads @designkuntw 範例：主體不動、局部會動、首尾循環（約 10 秒）。',
    '盡量用專案現成素材（照片、截圖、插畫），先分層再做動態；被移走的物件位置要補圖，不留殘影。',
    '動作幅度小（擺動 ≤ 6 度）、速度慢（3–5 秒一次），各層錯開，不要同步。',
    '版面用黃金比例構圖法（/workspace/sop/黃金比例構圖法.md）：畫面 61.8%、文字帶 38.2%，行動按鈕放在視線最後停留的位置。',
    '文字不動；尊重「減少動態」設定；要有暫停鍵。'
  ],
  sopColor: [
    '每個專案都要有「色彩計劃 Color Plan」按鈕，內容包含：定版主色票（色號＋用途）、60-30-10 比例、文字對比檢查。',
    '介面維持平台定版日系 Q 版本週色票 #8FC878、#2F7D3A、#1B5E2E、#E0A85C；地方色或主題色只占約一成。',
    '附五個成功的國外色彩計劃（附來源），每個都要寫出「套用到本專案」怎麼做，並可一鍵試套用、一鍵還原。',
    '取色先從專案自己的照片或素材取樣（朗克洛色彩地理學），不憑空挑色。'
  ],
  sopMind: [
    '每個專案都要有「心智圖 Mind Map」：中心作品名、5–6 條彩色主枝、一線一詞、左右平衡（博贊格式）。',
    '分類每一層用同一個標準；跨枝關係用虛線（Lombardi）。',
    '附全世界五個出色心智圖範例（附來源）與「本專案怎麼用」。',
    '手機要能左右拖曳與放大縮小，並附文字版大綱。',
    '每個分支節點（主枝與細枝）都要配本專案的照片縮圖（用現成照片或畫面截圖），點縮圖要能放大（lightbox，有 ✕ 關閉、點空白處關閉、Esc 關閉；手機縮圖點擊範圍 ≥ 44px）；文字版大綱也附同一組縮圖。'
  ]
};

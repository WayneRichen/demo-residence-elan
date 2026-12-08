export const architect = {
  name: '林境',
  en: 'Lin Jing',
  title: '主持建築師｜境研建築事務所',
  quote: '建築不該只是被看見，而是讓人在其中，重新看見城市。',
  bio: [
    '林境畢業於荷蘭台夫特理工大學建築系，曾任職於鹿特丹與哥本哈根的建築事務所十餘年，參與北歐多座集合住宅與文化設施設計。2016 年返台成立境研建築事務所，專注於高密度城市中的居住品質。',
    '他相信好的住宅應該經得起時間——不追逐流行的立面語彙，而是從光線、比例與材料出發，讓建築隨著歲月愈顯沉穩。',
  ],
  credentials: [
    { year: '2024', text: '亞洲城市住宅設計獎｜首獎' },
    { year: '2022', text: '台北都市景觀評選｜優良建築' },
    { year: '2019', text: '國際集合住宅競圖｜評審團特別獎' },
  ],
}

export const principles = [
  {
    no: '01',
    title: '比例，先於風格',
    en: 'Proportion over Style',
    text: '立面以 1：1.618 黃金比例分割，橫向樓板與垂直格柵交織出穩定的韻律，讓 21 層的量體在街廓中顯得輕盈而不張揚。',
  },
  {
    no: '02',
    title: '把綠意還給街道',
    en: 'Return Green to the Street',
    text: '建築量體自基地退縮 8 米，留下近 260 坪的林蔭前庭，種植台灣櫸木與光蠟樹，與仁愛路的綠帶連成一線。',
  },
  {
    no: '03',
    title: '時間是最好的材料',
    en: 'Time as Material',
    text: '選用會隨歲月產生溫潤質感的石材、青銅與實木，讓建築不是在完工時最美，而是在十年後更有味道。',
  },
]

export const exteriorFeatures = [
  {
    img: 'arch-facade',
    no: 'F—01',
    title: '垂直鋁格柵立面',
    en: 'Vertical Fin Facade',
    text: '香檳色氟碳烤漆鋁格柵以 60 公分間距垂直排列，隨日照角度在立面上投下細緻的光影，同時降低西曬，兼顧隱私與通透。',
    spec: ['格柵深度 45 cm', '氟碳烤漆 20 年保固', '西向日射遮蔽 38%'],
  },
  {
    img: 'arch-glass',
    no: 'F—02',
    title: '雙層 Low-E 玻璃帷幕',
    en: 'Double Low-E Curtain Wall',
    text: '大面落地窗採雙層 Low-E 複層玻璃，在引入充足自然光的同時阻隔熱能與噪音，讓室內四季保持穩定舒適。',
    spec: ['隔音等級 STC 38', '熱傳透率 U 值 1.8', '可見光穿透率 62%'],
  },
  {
    img: 'arch-white',
    no: 'F—03',
    title: '頂層空中花園',
    en: 'Sky Garden',
    text: '21 樓屋頂規劃住戶專屬空中花園與觀景平台，可遠眺大安森林公園與台北 101，是只屬於住戶的城市天際線。',
    spec: ['綠化面積 180 坪', '自動滴灌系統', '360° 城市景觀'],
  },
]

export const amenities = [
  {
    img: 'amen-lobby',
    floor: '1F',
    title: '挑高迎賓大廳',
    en: 'Grand Lobby',
    text: '7.2 米挑高大廳，石材牆面搭配青銅格柵，24 小時禮賓服務。',
  },
  {
    img: 'amen-lounge',
    floor: '2F',
    title: '住戶交誼廳',
    en: 'Residents’ Lounge',
    text: '面向前庭綠意的閱讀與交誼空間，可預約作為私人宴客場地。',
  },
  {
    img: 'amen-gym',
    floor: 'B1',
    title: '健身中心',
    en: 'Fitness Studio',
    text: '專業重訓與有氧設備，附設瑜珈教室與更衣淋浴間。',
  },
  {
    img: 'amen-pool',
    floor: '3F',
    title: '空中景觀泳池',
    en: 'Garden Pool',
    text: '3F 空中庭園旁的 25 米景觀泳池，全開式玻璃門連結室內休憩區。',
  },
]

export const materials = [
  {
    name: '義大利灰洞石',
    en: 'Travertino Grigio',
    use: '大廳牆面、外牆基座',
    text: '天然孔洞紋理帶來溫潤手感，隨時間愈顯細緻。',
    swatch: 'linear-gradient(135deg,#cfc6b8 0%,#b9ae9e 45%,#d6cec1 70%,#a99d8c 100%)',
  },
  {
    name: '青銅金屬',
    en: 'Patina Bronze',
    use: '大門、電梯廳、扶手',
    text: '手工處理的古銅表面，觸摸處會自然產生光澤。',
    swatch: 'linear-gradient(135deg,#6b5236 0%,#9a7d4b 40%,#5a4430 70%,#8a6c40 100%)',
  },
  {
    name: '北美白橡木',
    en: 'White Oak',
    use: '室內地坪、門片',
    text: '人字拼實木地板，FSC 永續森林認證。',
    swatch: 'linear-gradient(120deg,#c9a97c 0%,#b8956a 30%,#d4b88e 55%,#a9875c 100%)',
  },
  {
    name: '石墨灰花崗石',
    en: 'Graphite Granite',
    use: '前庭鋪面、車道',
    text: '高硬度、耐候性佳，雨天亦具止滑效果。',
    swatch: 'linear-gradient(135deg,#3a3835 0%,#55524d 35%,#2c2a28 65%,#4a4743 100%)',
  },
]

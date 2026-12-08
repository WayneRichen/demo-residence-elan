// 圖片統一放在 public/images，透過 BASE_URL 組路徑，部署到 GitHub Pages 子路徑時也能正常載入
export const img = (name) => `${import.meta.env.BASE_URL}images/${name}.jpg`

export const navItems = [
  { to: '/architecture', label: '建築設計', en: 'Architecture' },
  { to: '/residence', label: '住宅空間', en: 'Residence' },
  { to: '/floor-plans', label: '格局介紹', en: 'Floor Plans' },
  { to: '/location', label: '地段介紹', en: 'Location' },
  { to: '/updates', label: '建案消息', en: 'Updates' },
]

export const contact = {
  phone: '(02) 2700-0000',
  phoneHref: 'tel:+886227000000',
  address: '台北市大安區仁愛路四段 000 號',
  gallery: '接待會館｜台北市大安區仁愛路四段 000 號 1F',
  hours: '每日 10:00 – 18:00（全年無休）',
  email: 'hello@elan-residence.example',
}

export const facts = [
  { label: '基地位置', value: '台北市大安區仁愛路四段' },
  { label: '基地面積', value: '約 620 坪' },
  { label: '建築規模', value: '地上 21 層／地下 5 層' },
  { label: '總戶數', value: '住家 68 戶' },
  { label: '規劃房型', value: '2 房・3 房・4 房' },
  { label: '室內坪數', value: '35 – 85 坪' },
  { label: '結構工法', value: 'SRC 鋼骨鋼筋混凝土＋制震壁' },
  { label: '預計完工', value: '2028 年第四季' },
]

export const headlineNumbers = [
  { value: 21, suffix: 'F', label: '地上樓層' },
  { value: 68, suffix: '', label: '席住宅' },
  { value: 42, suffix: '%', label: '基地綠覆率' },
  { value: 6, suffix: 'min', label: '步行至捷運' },
]

export const philosophy = [
  {
    no: '01',
    en: 'Light',
    title: '光',
    text: '三面採光與 3.6 米樓高，讓自然光在一天之中緩慢移動，成為空間裡最安靜的裝飾。',
  },
  {
    no: '02',
    en: 'Green',
    title: '綠',
    text: '退縮 8 米的林蔭前庭，延續仁愛路的綠帶，讓回家的路從一排樹影開始。',
  },
  {
    no: '03',
    en: 'Stillness',
    title: '靜',
    text: '雙層 Low-E 隔音窗與浮築樓板，把城市的喧囂留在門外，只留下生活本身。',
  },
]

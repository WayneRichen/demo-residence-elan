// 地圖為風格化示意圖（非實際比例），座標對應 SVG viewBox 0 0 800 600
export const site = { x: 430, y: 262 }

export const roads = [
  { name: '忠孝東路', d: 'M0 140 H800', w: 10, lx: 60, ly: 132 },
  { name: '仁愛路', d: 'M0 285 H800', w: 18, lx: 60, ly: 272, boulevard: true },
  { name: '信義路', d: 'M0 420 H800', w: 10, lx: 640, ly: 412 },
  { name: '和平東路', d: 'M0 545 H800', w: 8, lx: 640, ly: 537 },
  { name: '建國南路', d: 'M150 0 V600', w: 10, lx: 158, ly: 60, vertical: true },
  { name: '復興南路', d: 'M330 0 V600', w: 10, lx: 338, ly: 60, vertical: true },
  { name: '敦化南路', d: 'M520 0 V600', w: 16, lx: 530, ly: 60, vertical: true, boulevard: true },
  { name: '光復南路', d: 'M690 0 V600', w: 8, lx: 698, ly: 60, vertical: true },
]

export const greens = [
  { name: '大安森林公園', x: 10, y: 432, w: 130, h: 105 },
  { name: '國父紀念館', x: 700, y: 150, w: 100, h: 125 },
]

export const categories = [
  { id: 'transport', title: '交通資訊', label: '交通', en: 'Transit' },
  { id: 'school', title: '優質學區', label: '學區', en: 'Schools' },
  { id: 'park', title: '公園綠地', label: '公園綠地', en: 'Parks' },
  { id: 'shopping', title: '商圈機能', label: '商圈', en: 'Shopping' },
]

export const pois = [
  // 交通
  { cat: 'transport', name: '捷運忠孝敦化站', note: '板南線', time: '步行 6 分', x: 520, y: 140 },
  { cat: 'transport', name: '捷運忠孝復興站', note: '板南線／文湖線', time: '步行 9 分', x: 330, y: 140 },
  { cat: 'transport', name: '捷運大安站', note: '淡水信義線／文湖線', time: '步行 10 分', x: 330, y: 420 },
  { cat: 'transport', name: '捷運信義安和站', note: '淡水信義線', time: '步行 11 分', x: 605, y: 420 },
  { cat: 'transport', name: '建國高架快速道路', note: '銜接國道一號', time: '車程 3 分', x: 150, y: 285 },
  // 學區
  { cat: 'school', name: '仁愛國小', note: '學區國小', time: '步行 5 分', x: 590, y: 330 },
  { cat: 'school', name: '懷生國中', note: '學區國中', time: '步行 8 分', x: 380, y: 200 },
  { cat: 'school', name: '師大附中', note: '明星高中', time: '車程 6 分', x: 220, y: 470 },
  { cat: 'school', name: '國立臺灣大學', note: '大學', time: '車程 12 分', x: 70, y: 575 },
  // 公園
  { cat: 'park', name: '仁愛路林蔭大道', note: '城市綠帶', time: '步行 1 分', x: 470, y: 300 },
  { cat: 'park', name: '大安森林公園', note: '26 公頃都會綠肺', time: '車程 5 分', x: 75, y: 485 },
  { cat: 'park', name: '國父紀念館', note: '中山公園', time: '步行 12 分', x: 750, y: 212 },
  { cat: 'park', name: '敦化南路綠廊', note: '林蔭步道', time: '步行 4 分', x: 520, y: 360 },
  // 商圈
  { cat: 'shopping', name: '東區商圈', note: '百貨＆精品街', time: '步行 7 分', x: 430, y: 112 },
  { cat: 'shopping', name: '敦南商圈', note: '書店＆咖啡廳', time: '步行 4 分', x: 560, y: 235 },
  { cat: 'shopping', name: '安和路餐飲聚落', note: '米其林餐廳', time: '步行 6 分', x: 610, y: 470 },
  { cat: 'shopping', name: '信義計畫區', note: '百貨＆國際商務', time: '車程 8 分', x: 780, y: 360 },
]

export const highlights = [
  { value: '6', unit: '分', label: '步行至捷運忠孝敦化站' },
  { value: '3', unit: '線', label: '捷運路線環繞' },
  { value: '1', unit: '分', label: '仁愛路林蔭大道' },
  { value: '5', unit: '分', label: '學區國小步行' },
]

export const catColors = {
  transport: '#1e1d1b',
  school: '#5f7186',
  park: '#6f8160',
  shopping: '#a8674f',
}

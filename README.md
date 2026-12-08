# ÉLAN RESIDENCE

> A New Perspective on Living. 重新定義城市生活的質感。

虛構高級住宅建案的形象網站，作品集專案。

## 技術

- React 19 + Vite
- Tailwind CSS v4（設計 token 定義於 `src/index.css` 的 `@theme`）
- React Router（HashRouter，適用 GitHub Pages）
- Motion（Framer Motion）：捲動進場、視差、頁面轉場、燈箱

## 頁面

| 路徑 | 頁面 |
|---|---|
| `/` | 建案首頁：全螢幕主視覺、基本資訊、建築理念 |
| `/architecture` | 建築設計：建築師、設計理念、外觀、公設、建材 |
| `/residence` | 住宅空間：客廳／臥室／廚房、Gallery 燈箱、建材設備 |
| `/floor-plans` | 格局介紹：2／3／4 房切換、SVG 平面圖、坪數 |
| `/location` | 地段介紹：SVG 互動地圖、交通／學區／公園／商圈 |
| `/updates` | 建案消息：工程進度、消息分類列表 |
| `/updates/:id` | 文章詳細頁 |
| `/contact` | 預約賞屋表單（前端驗證，不會送出資料） |

## 開發

```bash
npm install
npm run dev
```

## 部署到 GitHub Pages

使用 GitHub Actions 自動部署（`.github/workflows/deploy.yml`）：

1. 推送到 GitHub repo 的 `main` 分支
2. 第一次部署前，到 repo 的 **Settings → Pages → Build and deployment → Source** 選擇 **GitHub Actions**
3. 之後每次 push 到 `main` 都會自動執行 lint、build 並部署；也可以在 Actions 頁面手動執行（workflow_dispatch）

Pull Request 只會執行 lint 和 build 檢查，不會部署。`vite.config.js` 使用 `base: './'`，任何 repo 名稱都能直接部署。

## 資料

所有內容都在 `src/data/`，修改文案不需要動元件：

- `project.js`：建案基本資訊、聯絡方式、導覽
- `architecture.js`、`residence.js`、`floorplans.js`、`location.js`、`updates.js`

平面圖用「房間矩形」定義在 `floorplans.js`，由 `FloorPlan.jsx` 繪製成 SVG。

## 聲明

本網站為作品集展示用之虛構建案，所有建案資訊、人物、活動與聯絡方式皆為虛構。
照片來源：[Unsplash](https://unsplash.com)（Unsplash License）。

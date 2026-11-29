# Pages CMS 後台使用說明

呢個 repo 已經加咗 Pages CMS 設定：`.pages.yml`。

## 第一次設定

1. 先將目前 repo commit / push 上 GitHub（本地未 push 之前 Pages CMS 見唔到新設定）。
2. 去 https://app.pagescms.org/。
3. 用 GitHub 登入。
4. 安裝／授權 Pages CMS GitHub App 到 `Wong-YatTin` 帳號或 `sao-calc` repo。
5. 喺 Pages CMS 選擇 `Wong-YatTin/sao-calc`。
6. Pages CMS 會讀到 repo 根目錄嘅 `.pages.yml`，側邊欄會出現以下項目。

## 可以改嘅內容

- `職業數值 Lv1–200（Lv19 實測）` → `data/class-stats-live.json`
- `裝備改後版本 29/11/2026` → `data/equipment-patch-2026-11-29.json`
- `圖片比對決定` → `data/pack-image-decisions.json`
- `自訂物品` → `data/custom-items.json`

改完按 Save，Pages CMS 會直接 commit 去 GitHub。

## 重要：改完 JSON 之後

網站實際載入嘅係 `js/data-*.js`，唔係直接讀 `data/*.json`。

所以當 Pages CMS commit 咗 `data/class-stats-live.json` 或 `data/equipment-patch-2026-11-29.json` 之後，GitHub Actions 會自動執行：

- `node build-names.mjs`
- `node build-equipment-patch.mjs`

並 commit 返：

- `js/data-names.js`
- `js/data-equipment-patch.js`

然後網頁部署就會用到新內容。

## 注意

- 唔好喺 chat 貼 GitHub token / password。
- 如果 Pages CMS 要求 GitHub 授權，請自己喺瀏覽器完成。
- 本地未叫 `push` 之前，我不會 commit 或 push。

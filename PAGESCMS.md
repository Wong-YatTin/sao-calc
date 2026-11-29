# Pages CMS 後台使用說明

呢個 repo 已經加咗 Pages CMS 設定：`.pages.yml`。

## 第一次設定

1. 先確保目前 repo 已經 commit / push 上 GitHub（Pages CMS 見到嘅係 GitHub 上嘅檔案）。
2. 去 https://app.pagescms.org/。
3. 用 GitHub 登入。
4. 安裝／授權 Pages CMS GitHub App 到 `Wong-YatTin` 帳號或 `sao-calc` repo。
   - 如果選擇 repo 嗰頁係空的，去 https://github.com/settings/installations 重新安裝／修改授權，確認有權限存取 `sao-calc`。
5. 喺 Pages CMS 選擇 `Wong-YatTin/sao-calc`。
6. Pages CMS 會讀到 repo 根目錄嘅 `.pages.yml`，側邊欄會出現以下項目。

## 可以改嘅內容

### 職業數值（TSV 原始檔）

六個職業各自一個 TSV，直接用文字檔／試算表概念改：

- `弓箭手 Archer` → `data/class-stats/archer.tsv`
- `刺客 Assassin` → `data/class-stats/assassin.tsv`
- `戰士 Guerrier` → `data/class-stats/guerrier.tsv`
- `法師 Mage` → `data/class-stats/mage.tsv`
- `武術家 Martial Artist` → `data/class-stats/martial_artist.tsv`
- `薩滿 Shaman` → `data/class-stats/shaman.tsv`

每個檔案 200 行（Lv1–Lv200），頭一行係 `level` 加 19 個屬性名。

**唔好直接改** `data/class-stats-live.json` 或 `js/data-names.js`；佢哋係由上面嘅 TSV 自動生成。

### 其他設定

- `裝備改後版本 29/11/2026` → `data/equipment-patch-2026-11-29.json`
- `圖片比對決定` → `data/pack-image-decisions.json`
- `自訂物品` → `data/custom-items.json`

改完按 Save，Pages CMS 會直接 commit 去 GitHub。

## 改完之後會自動發生咩事

網站實際載入嘅係 `js/data-*.js`，唔係直接讀 `data/*.json` / `*.tsv`。

所以每當 Pages CMS commit 咗上述任何一個原始檔，GitHub Actions 會自動：

1. 執行相应 builder：
   - `node build-class-stats.mjs --no-bump`
   - `node build-equipment-patch.mjs`
   - `node build-custom-items.mjs`
   - `node build-pack-image-force.mjs`
2. 如果有生成檔改變，就執行 `node bump-cache-version.mjs`，把 `index.html` 入面所有 `?v=` 自動加 1。
3. Commit 並 push 返以下檔案：
   - `index.html`
   - `data/class-stats-live.json`
   - `js/data-names.js`
   - `js/data-equipment-patch.js`
   - `js/data-custom-items.js`
   - `js/data-pack-image-force.js`

咁樣網頁部署後就會見到新內容，而且唔會因為瀏覽器快取而舊內容照舊顯示。

## 注意

- 唔好喺 chat 貼 GitHub token / password。
- 如果 Pages CMS 要求 GitHub 授權，請自己喺瀏覽器完成。
- 本地未叫 `push` 之前，我不會 commit 或 push。

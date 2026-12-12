# SAO Minecraft 數值計算器

以 SAO Minecraft **官方公開 API** 資料建立的純靜態雙語網站。呈現全部裝備、圖鑑物品與天賦樹的原始數值，**不含任何傷害公式或成長曲線**。

## 開啟方式

直接雙擊 `index.html` 即可離線使用（資料已打包成 `js/data-*.js`，不需伺服器、不需網路）。

若想用本機伺服器：

```powershell
python -m http.server 8099
```

然後開啟 <http://127.0.0.1:8099/>。

## 功能

| 頁面 | 內容 |
| --- | --- |
| 裝備資料庫 | 14 個欄位共 2,181 筆裝備；搜尋、欄位／稀有度／階級／職業／等級篩選、排序（點擊「圖片」欄首可將無圖或有圖集中）；職業篩選會包含無職業限制的通用裝備；點列看完整解析屬性與原始 lore |
| 物品圖鑑 | 1,382 筆物品；分類、稀有度、裝備限定篩選與 identification 一覽 |
| 天賦樹／技能 | 同一分頁內用子分頁切換：天賦樹有 6 職業 12 棵樹、588 個數值／起點節點（SVG 平移縮放、點擊配點、前置檢查、取消時連鎖移除後代、右側即時數值總計）；技能子分頁列出 95 個技能，可獨立學習／取消。角色等級同時提供天賦點與技能點（各 1 級 1 點，兩組點數分開計算）；技能目前做 0／1 開關，每學一個用 1 技能點 |
| 配裝試算 | 職業 + 等級（與天賦樹共用）+ 14 欄位選裝；下拉只列出該職業可穿戴或無職業限制的裝備；每格顯示該件裝備的加成與套裝件數；裝備、套裝、天賦分欄加總；套裝加成按件數自動生效；配置 JSON 複製／匯入 |
| 屬性總覽 | 三種資料來源共 131 個屬性鍵，附出現次數與數值範圍 |

右上角可切換繁中／英文與深淺色主題；語言與主題會存入 `localStorage`。

## 資料來源

- `https://api.saominecraft.com/api/builds/meta`
- `https://api.saominecraft.com/api/builds/trees/{id}`
- `https://api.saominecraft.com/api/items?page=N`
- `https://api.saominecraft.com/api/builds/items?slot=S&limit=60&offset=O`
- `https://saominecraft.com/us/wiki`（稀有度與分類定義）
- [阿爾戈的攻略本](https://cheng-1001.github.io/ArgoStrategyGuide/)（官方繁中物品／技能／套裝名，由站長截圖辨識）

更新資料：

```powershell
node fetch-data.js
```

腳本會同時產生 `data/*.json`（原始備份）與 `js/data-*.js`（給靜態頁面直接載入）。注意官方 API 的 `/api/items` 只接受 `page` 參數，`offset` 無效，每頁固定 6 筆。

名稱對照表由攻略本 repo 產生（原始檔放在 `ref/`）：

```powershell
node build-names.mjs
```

會輸出 `js/data-names.js`。目前有 250 個攻略本官方裝備名、958 個推測裝備名、473 個圖鑑物品名、50 組套裝名、39 個天賦／技能名，以及攻略本整理的遊戲圖示對照。攻略本標為猜測（`guess` / `not attested`）的英文名會被略過。

名稱優先順序：**攻略本官方對照 → 推測譯名 → 官方原名**。推測譯名由 `ref/auto-translate.mjs` 依法文命名規律（部位＋材質／套裝＋詞綴）產生，**非官方、不保證準確**；介面會在名稱後標示「（推測）」，下拉選單的 `title` 也可看到原名。攻略本沒有收錄且無法推測的名稱則顯示官方原名。頁尾亦有相同說明。

lore 全文翻譯：6,514 行唔同嘅法文／英文 lore（原有 lore 加上完整 `tip.lore` 同圖鑑 lore 逐行）由 AI 在本地翻譯成繁體中文，合併成靜態對照檔 `js/data-lore-zh.js`（`build-lore-zh.mjs` 負責合併，`check-lore-zh.mjs` 核對兩份資料集去色碼後每行都有譯文；翻譯時**沒有**使用 Google Translate 或任何外部翻譯服務）。裝備同圖鑑詳情除咗原有「解析出的屬性」之外，另有「lore 逐行對照」表，直接讀完整 `tip.lore`（圖鑑則讀完整 lore 逐行）：套裝名、`[2]`／`[3]`／`[4]` 加成同完整 flavor 全部並列；每行原文、中文譯文、以及點樣解析（數值／等級／職業／其他效果／套裝／背景文字）都對得到資訊。中文譯文僅供參考，數值仍然以原始 lore 為準；英文模式只顯示原文同解析結果。

圖片優先在本機渲染，沒有模型先fallback到遠端圖示；執行期不下載模型貼圖：

- **兩邊**：`js/data-model-map.js` ＋ `js/data-render-assets.js` 提供離線 WebGL item model，由 `js/renderer.js` 即時畫成 PNG data URL；所需貼圖已打包喺 `js/data-render-assets.js`，唔需要遠端請求。使用者手動加入嘅少數本地 PNG 仍然最優先。
- **官方 static 圖**：只有正常 16×16／32×32／64×64 圖示先用；404 嘅 364 條路徑同材質貼圖／動畫幀表嘅 33 條路徑記喺 `js/data-image-status.js`（`build-image-status.mjs` 只做 HEAD ＋ PNG header 前 24 bytes 檢查、唔下載圖片內容），遇到就略過官方圖。另外少數官方路徑有效但映射到錯誤物品（例如木製釣竿被指到 rogue fishing rod）會在 `js/lib.js` 明確排除，改用 exiled-order 嘅對應 ID 圖。
- **備份**：冇 model 或 model 失敗時先試 exiled-order 社群站（`https://exiled-order.pages.dev/objetos-wiki/items/{id}.png?v=2`，對照表 `js/data-exiled-eq.js`），其次攻略本 sprite／PNG；都冇就顯示材質名稱佔位。社群資料可靠度不如官方。

sprite 用 CSS `background-position` 切格、`image-rendering:pixelated` 保持像素銳利；沒有任何圖片時顯示材質名稱佔位。裝備資料庫、物品圖鑑、詳情視窗與配裝欄位都會顯示。

## 檔案結構

```
index.html            頁面骨架與 script 載入順序
css/style.css         樣式（深／淺色主題）
js/i18n.js            UI 字串與法文／英文／天賦屬性詞典
js/lib.js             數值解析、格式化、詞典查詢
js/views-a.js         裝備資料庫、物品圖鑑
js/views-b.js         天賦樹、配裝試算、屬性總覽
js/core.js            路由、語言／主題、初始化
js/data-*.js          由 fetch-data.js / build-names.mjs 產生的資料
data/*.json           原始 JSON 備份（`class-stats-live.json` 係生成檔，唔好直接改）
ref/*.js              攻略本名稱／圖示對照的原始檔
ref/auto-translate.mjs 法文裝備名的推測譯名規則（非官方）
fetch-data.js         官方 API 資料下載腳本
data/class-stats/*.csv 6 個職業嘅可編輯數值表（行 = 等級 1–200 骨架，欄 = 19 個屬性；空白＝未確認；Excel／Google Sheets／VSCode table mode 直接開）
build-names.mjs       名稱對照表產生腳本
build-class-stats.mjs 由 CSV 重新生成 class-stats-live.json + data-names.js，並 bump `?v=`
build-lore-zh.mjs     lore 翻譯對照合併腳本
check-lore-zh.mjs     lore 譯文完整性核對腳本
js/data-tree-desc-zh.js 天賦／技能描述中文對照（506 行，本地翻譯）
check-tree-desc-zh.mjs 天賦／技能描述譯文完整性核對腳本
build-image-status.mjs 官方圖片 404／材質貼圖路徑檢查與產生腳本（HEAD ＋ PNG header）
js/data-image-status.js 官方 API 失效與非單一圖示路徑清單（執行期只讀，不發 network request）
build-verify.mjs      產生 js/data-verify.js：逐件標示資料來源（官方 API 2026-06-03 快照／只有站內 lore 原文）同官方 patch note 覆蓋（現時 2026-12-12）
js/data-verify.js     生成檔，裝備列表同詳情嘅「資料來源」徽章用（唔好手改）
```

## 已知資料特性

- 裝備 lore 為法文，數值分隔符號是 `.`（小數點），不是千分位。
- 盔甲（頭盔／胸甲／褲甲／靴子）若官方 lore 沒有寫 `Classe`，會依 `type`（如 `ARMOR_ARCHER_P1`）與名稱（如 `PvP Assassin T1`）推斷職業限制；武器、飾品、聖物在遊戲內沒有職業限制，一律視為通用。裝備詳情會把推斷結果標示為「（推測）」。
- 官方資料的 `SKILL_UNLOCK` 節點混有兩類座標：一部分在 `(x ≈ -2800~-4000, y ≈ -4000)` 的遠處，另一部分在原点附近與天賦樹重疊。遊戲中技能使用獨立點數與位置，因此本站已將全部 95 個技能節點移出天賦樹 SVG，改放同一分頁的「技能」子分頁；天賦樹只畫 588 個數值／起點節點。技能點與天賦點分開；因官方 API 沒有提供技能 `maxLevel`，目前先做 0／1 學習開關。
- 技能圖示從本機 resource pack 複製到 `img/skills/`，對照表在 `js/data-skill-icons.js`（key／node id／英文名），全部離線。79 個技能有對應的 `icon_*.png`；其餘 6 個（Hellblaze、女巫的坩堝、Gate of Babylon、Porte des Âmes 兩隻、Parchment Spark）resource pack 沒有合適圖示，技能頁顯示與主題一致的空白正方形（`.skill-icon-blank`，32×32、無框無圓角、底色用 `--panel-2`，同正常圖示的格子完全一樣大），不再用尺寸與內容都不吻合的特效／方塊貼圖頂替。
- `data/trees.json` 的 `description.zh` 其實仍是英文原文；506 行不同描述已在本地翻譯成繁體中文，放在 `js/data-tree-desc-zh.js`，中文介面的技能頁與天賦 tooltip 都會逐行套用（`check-tree-desc-zh.mjs` 核對 0 漏譯）。沒有使用外部翻譯服務。
- 官方 API 未提供天賦點數上限；本站以角色等級自訂可用點數（每級 1 點、跨樹共用）。降低等級時會依投入順序移除多出的節點並清理後代。
- 職業基礎屬性分兩層：`classStatsLive`（玩家實測／確認）同 `classStats`（`ref/classes.js` 嘅未驗證參考值）。可編輯源頭係 `data/class-stats/<職業>.csv`：6 個檔，每個保留 Lv1–200 行骨架 × 19 欄，Excel／Google Sheets／VSCode table mode 都開到；空白／`-` 代表未確認，**唔係 0**，該級唔會寫入 live，UI 會 fallback 去 `ref/classes.js` 並標示 argo。想改某職業某等級，直接喺對應 cell 填入實測數字（純數字，百分比欄唔寫 `%`；要填 0 就寫 `0`），存檔後行 `node build-class-stats.mjs` 就會重新生成 JSON、JS 並 bump `index.html` 所有 `?v=`。`activeMaxLevel: 20` 只係目前上限標記；Lv21–200 嘅行已預留，日後實測就直接填。Lv19 archer／guerrier 係你提供嘅實測值；武術家原資料冇 base/perLv，未確認時會顯示 0。
- 套裝加成取自裝備 `tip.lore` 的 `[n]` 行；同一套裝的裝備件數達門檻才計入，未達門檻會在「套裝加成」區塊顯示尚差件數。三種來源分欄呈現，不會把不同屬性混成一個數字。
- 少數原始物品名稱含雙引號（如 `d''Onyx`），為官方資料原貌，未擅自修改。

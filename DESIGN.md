---
name: SAO Minecraft 數值計算器 — Aincrad Console
description: Aincrad 分層索引：把五個資料 view 呈現為一座可信任的樓層索引終端。
colors:
  aincrad-night: "#0B1420"
  upper-deck: "#101C2B"
  iron-panel: "#152333"
  steel-panel: "#1B2B3B"
  index-white: "#E8F1F7"
  muted-steel: "#9BB0C0"
  faint-steel: "#718A9C"
  system-cyan: "#5BC8E8"
  system-ink: "#08131B"
  hilt-brass: "#C9A45C"
  aurora-violet: "#B9A6E8"
  signal-green: "#7EE0A3"
  signal-red: "#D9544D"
  signal-amber: "#D8A657"
  dawn-ground: "#EDF2F5"
  dawn-panel: "#F5F8FA"
  dawn-ink: "#122231"
  dawn-cyan: "#0E7490"
  dawn-brass: "#8A6A2F"
typography:
  display:
    fontFamily: "Noto Serif TC, SimSun, serif"
    fontSize: "25px"
    fontWeight: 600
    letterSpacing: "0.03em"
  body:
    fontFamily: "Microsoft JhengHei, PingFang TC, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Consolas, ui-monospace, monospace"
    fontSize: "10px"
    fontWeight: 400
    letterSpacing: "0.1em"
  tab:
    fontFamily: "Microsoft JhengHei, PingFang TC, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
rounded:
  none: "0px"
  ring: "50%"
spacing:
  xs: "5px"
  sm: "8px"
  md: "12px"
  lg: "20px"
  xl: "24px"
components:
  button-ghost:
    backgroundColor: "{colors.iron-panel}"
    textColor: "{colors.muted-steel}"
    rounded: "{rounded.none}"
    padding: "0px 11px"
    height: "34px"
  button-ghost-hover:
    backgroundColor: "{colors.iron-panel}"
    textColor: "{colors.index-white}"
    rounded: "{rounded.none}"
    padding: "0px 11px"
  chip-filter:
    backgroundColor: "transparent"
    textColor: "{colors.muted-steel}"
    rounded: "{rounded.none}"
    padding: "5px 11px"
  chip-filter-active:
    backgroundColor: "{colors.system-cyan}"
    textColor: "{colors.system-ink}"
    rounded: "{rounded.none}"
    padding: "5px 11px"
  tab:
    backgroundColor: "transparent"
    textColor: "{colors.muted-steel}"
    rounded: "{rounded.none}"
    padding: "9px 11px"
  slot-button:
    backgroundColor: "transparent"
    textColor: "{colors.muted-steel}"
    rounded: "{rounded.none}"
    padding: "6px 4px"
  slot-button-active:
    backgroundColor: "{colors.upper-deck}"
    textColor: "{colors.hilt-brass}"
    rounded: "{rounded.none}"
    padding: "6px 4px"
  panel:
    backgroundColor: "{colors.iron-panel}"
    textColor: "{colors.index-white}"
    rounded: "{rounded.none}"
    padding: "12px"
  table-header:
    backgroundColor: "transparent"
    textColor: "{colors.hilt-brass}"
    typography: "10px Consolas, ui-monospace, monospace"
    rounded: "{rounded.none}"
    padding: "8px 10px"
  compare-tray:
    backgroundColor: "{colors.iron-panel}"
    textColor: "{colors.muted-steel}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
  detail-drawer:
    backgroundColor: "{colors.iron-panel}"
    textColor: "{colors.index-white}"
    rounded: "{rounded.none}"
    padding: "24px"
    width: "min(560px, 100%)"
    height: "100%"
---

# Design System: SAO Minecraft 數值計算器 — Aincrad Console

## Overview

**Creative North Star: "Aincrad 分層索引"**

呢個系統將五個資料頁當成 Aincrad 嘅五層索引，而不僅係第 01 層：近黑藍地面、鋼鐵面板同黃銅物料構成一份可信任嘅任務終端，而唔係消費性電競 dashboard。頁面具備高資訊密度，但所有元素都被直線、幼線同直角馴服；唯一圓形係左側樓層環，用嚟做層級讀數，唔做裝飾光暈。數字被當成讀數處理，Consolas tabular figures 同黃銅欄題令玩家可以快速定位數值。

系統光只喺 active、focus 同 selected 出現；其餘時間由黃銅做結構標記：角標、章節編號、階級盒同 ring。五個 view 共用 topbar 已有嘅 numbered tabs 做章節定位，shell 唔另加第二條索引線；每個 `.view-head` 右側保留對應讀數，唔另加標題 kicker。詳情唔再喺畫面中央彈出，而係由右側拉出，似終端機旁邊打開嘅案卷；對比托盤固定喺底部，將揀咗嘅列變成一份可開啟嘅矩陣。Bilingual 同深淺主題係內容與操作嘅既有事實，唔係視覺表演。

Light theme 唔係 invert：佢係 Alicization 白鋼破曉，加深系統色做 teal、保留同一種黃銅物料、將幼線加深，並為 icon 加托底去維持可讀性。

**Key Characteristics:**
- 直角、幼線、無投影；深度靠 border、outline-offset 同遮罩分層
- 一個樓層環，不加第二個光環
- topbar 嘅 numbered tabs 貫通所有 view，active 層用系統光，唔另加第二條索引線
- 黃銅管結構，系統光管狀態
- 密集但節奏穩定嘅表格讀數
- 右側詳情 drawer、底部對比托盤、可開啟對比矩陣

## Colors

### Primary
- **System Cyan** — active tab、selected chip、focus ring 同少數系統狀態；稀有先有權威。
- **Hilt Brass** — 角標、章節編號、table header、tier box、ring 同托盤標籤；係結構物料而唔係 highlight。

### Secondary
- **Aurora Violet** — 天賦樹同紫色語意延續，保留原有資料辨識但降低亮度。

### Tertiary
- **Signal Green / Red / Amber** — 好壞與警告語意；只依附實際數據狀態，唔用嚟做背景裝飾。

### Neutral
- **Aincrad Night / Upper Deck / Iron Panel / Steel Panel** — 由地面到面板嘅四層暗色階，負責大面積資訊密度。
- **Index White / Muted Steel / Faint Steel** — 主要文字、次要文字同絕對最重要嘅註釋層級。
- **Dawn Ground / Dawn Panel / Dawn Ink / Dawn Cyan / Dawn Brass** — 白鋼主題嘅對應角色，色溫偏冷，系統色加深做 teal。

**The System-Light Rule.** 系統光只允許喺 active、selected、focus 出現；靜止畫面唔好靠佢做氣氛。

**The Brass Is Structure Rule.** 黃銅用嚟標示結構同層級，唔好當成大面積 background。

## Typography

**Display Font:** Noto Serif TC（SimSun fallback）  
**Body Font:** Microsoft JhengHei（PingFang TC / system-ui fallback）  
**Label/Mono Font:** Consolas（ui-monospace fallback）

**Character:** Serif 只喺章節標題同對比矩陣標題出現，帶出「章／層」嘅儀式感；其餘全部用 JhengHei 做高密度 UI。所有讀數用 Consolas tabular figures，令欄位比較唔會因字寬浮動。

### Hierarchy
- **Display** (600, 25px, letter-spacing 0.03em; mobile 21px): `.view-head h1`，每個 view 的唯一章節標題。
- **Tab** (400, 13px): 主導覽章節，前面帶 Consolas 兩位數字。
- **Body** (400, 15px, line-height 1.55): 表格內容、詳情文案同工具列；註釋可用性由色彩層級控制。
- **Label** (400, 10px, letter-spacing 0.1em): table header、ring 小字、tray label、close 掣；Consolas 固定字寬。
- **Data** (Consolas, variable size, tabular-nums): 數值、階級盒、版本讀數同 ring 數字。

**The Reading Rule.** 數字一律用 Consolas / tabular figures；serif 唔好攞嚟寫數值。

## Layout

Shell 以 1560px 為最大寬度；topbar 兩側留 20px。五個 route 嘅章節定位由 topbar 已有嘅 numbered tabs 承擔，shell 唔再另加重複索引線。裝備頁係 92px 左 rail 加彈性主欄、12px gap；rail 黏喺 topbar 下方 76px，並由 `--rail-top` 對齊 filter toolbar。其他四個 view 用 `.no-rail` 收起欄位，唔留空欄，`.view-head` 右側讀數仍然保留。

對比托盤 fixed 喺底部，max width 1560px、左右保留 20px；托盤出現時 shell 預留 72px 底部空間，唔會遮住最後幾行嘅 item image。詳情 drawer fixed 喺右邊，max width 560px；對比矩陣置中，max width 1100px。嗰層級喺 900px 以下重排：rail 變成橫向 chip 列，ring 縮到 54px，tray 收窄到 `calc(100% - 16px)`，drawer 仍保留右側 full-height。

Spacing rhythm 用 5 / 8 / 12 / 20 / 24px；表格密度優先，唔靠大 card padding 撐開畫面。

## Elevation & Depth

呢個系統係 flat：所有 `--shadow` 同 `backdrop-filter` 都關掉。深度由 border、8px 角標、outline-offset、背景色階同半透明遮罩建立；ring 用 inset hairline 做出層級，而唔係外發光。

**The Flat Instrument Rule.** 表面默認平坦；只有 overlay、drawer 同 modal 先可以有背景遮罩，唔好加投影。

## Shapes

所有控制項、面板、表格 wrapper 同輸入盒（search / text / number / select / textarea）都係直角（0px radius）；唯一圓形係 72px 樓層環，手機縮到 54px，並用一至兩條 inset hairline 做刻度。品牌用 ⚔、主題用 ◐，兩者都係原項目既有嘅 19px glyph，favicon 保留 ⚔️ emoji data URI；唔好用 SVG 取代呢啲 glyph；表格 icon 欄預留 24px right padding 畀對比 `+` 按鈕，圖片唔會被按鈕遮住；panel、table-wrap 同 stat-card 只有對角兩枚 8px brass 角標。

**The One Ring Rule.** 頁面只允許一個同心樓層環；第二個 ring 或光暈會破壞索引感。

## Components

### Buttons
- **Shape:** 直角（0px），34px 高，hairline border。
- **Ghost:** panel 背景、muted steel 文字；hover 轉 index white，focus 用 system cyan 2px outline offset 2px。
- **Tray actions:** 11px JhengHei；`tray-go` 用 brass border 同文字，clear/remove 保持中性。

### Chips / Filters
- **Style:** 透明底、strong hairline border、0px radius；slot filter 喺 rail 上變成 11px 按鈕。
- **State:** selected 用 system cyan 底配 system ink；slot selected 用 upper deck 底配 brass。

### Cards / Containers
- **Corner Style:** 0px；panel、table-wrap 同 stat-card 帶對角 brass 角標。
- **Background:** iron panel；border 用 strong hairline。
- **Shadow Strategy:** 無投影，靠色階同角標分層。

### Inputs / Fields
- **Style:** search / text / number / select / textarea 全部 0px radius、bg-soft 底、hairline border。所有單行控制（search / text / number input、select、`.btn`、`.ghost-btn`、`.filter-summary`，同圖鑑工具列直接放喺 `.toolbar-fields` 下嘅 `#wk-hide-equip` chip）統一 34px 高、13px 字、垂直 padding 0，唔再出現 28 / 32 / 36 / 41px 嘅參差；多行 textarea 保持自動高度。900px 以下 input / select / summary 放到 42px、16px 字做 touch target；圖鑑工具列 chip 同按鈕維持 34px，同列對齊。
- **Focus:** 2px system cyan outline，offset 2px，border 轉 system cyan；唔使用 glow。

### Navigation
- **Style:** numbered chapter tabs；序號用 10px Consolas brass，active tab 係 system cyan 文字加 2px 底線。五個 view 共用呢條 topbar 導覽，唔另加第二條章節索引。
- **Mobile:** tabs 可以橫向捲動；號碼同文字唔拆行；`.view-head` 右側讀數喺 900px 以下收起。

### Slot Rail / Floor Ring
- **Style:** 左側 92px rail；h2 用 10px Consolas brass；ring 內放兩位章節號同 `100F` / `100 層` 讀數。
- **Behavior:** slot 按鈕只做前端行隱藏，讀數同步顯示 filter 數量；其他 view 唔顯示 slot rail，但保留 `.view-head` 右側章節讀數。

### Comparison Tray / Matrix
- **Tray:** 固定底部，brass label、可橫向捲動嘅 item 列、brass open matrix 掣同 clear 掣。
- **Matrix:** 置中 panel、1100px 上限、Consolas brass table header、Esc / backdrop / close 三種關閉方式。

### Detail Drawer
- **Style:** 右側 560px full-height panel，strong hairline 左邊界，24px padding。
- **Behavior:** close 掣喺右上；Esc 同 backdrop 可關閉；內容沿用原有詳情 HTML，唔改資料。裝備同物品圖鑑嘅 row 都係 click / Enter / Space 開啟，表格留喺左邊，唔再開置中 modal。

## Do's and Don'ts

### Do:
- **Do** 保留一個樓層環同埋佢嘅 `100F` / `100 層` 讀數。
- **Do** 用 topbar 已有嘅 numbered tabs 做五頁導覽，並同 `.view-head` 右側讀數同步。
- **Do** 用 Consolas tabular figures 顯示所有數值、階級同讀數。
- **Do** 用 brass 標結構、cyan 標狀態，兩者唔互換。
- **Do** 喺 900px 以下將 rail 收成橫向列，並保留右側 drawer。

### Don't:
- **Don't** 加第二個 ring、glow 或任何外發光效果。
- **Don't** 用投影、8px 以上 radius 或玻璃模糊去製造層次。
- **Don't** 用系統光做大面積 background 或章節裝飾。
- **Don't** 加 chapter kicker、ARGO kicker 或第二條索引線去干擾 topbar tabs；層級資訊放喺 numbered tabs 同標題右側讀數。

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

SAO Minecraft 玩家。主要使用情境係喺遊戲外查閱同規劃：查 1732 件裝備、物品圖鑑、天賦樹、配裝試算同屬性總覽。

## Product Purpose

將 SAO Minecraft 嘅裝備／物品／天賦數據同本地化翻譯整理成一個快速查閱同 planning 工具。成功嘅定義係玩家揾到正確數據、比較到數值、完成配裝試算。

## Positioning

以官方 API 同 Argo Strategy Guide 嘅資料為基礎，加上本地 lore 翻譯，提供單一、可搜尋、可排序嘅中英對照查閱體驗；唔依賴後端服務。

## Operating Context

玩家喺 browser 內使用；現有五個 view 分別係裝備資料庫、物品圖鑑、天賦樹、配裝試算、屬性總覽；介面有 zh-Hant / en 雙語同深淺色主題，主題選擇目前放喺 localStorage。五個 view 同 localStorage 唔係硬性限制，可以重新設計，但改動前要俾用戶檢查確認。

## Capabilities and Constraints

- 靜態 HTML/CSS/JS；需要保持靜態，但**離線唔係必要條件**（可以由 server 提供）。
- 五個 view、1732 件裝備、1382 項圖鑑物品、6 職業天賦樹、14 格配裝、屬性總覽。
- **原始資料同物品資料不能修改**；外觀、格式同 bug 可以改；五個 view 同 localStorage 亦可重新設計，但要經用戶檢查確認。
- 原始專案 `C:\Users\User\sao-calc` 有未 commit 嘅改動，唔可以郁；所有設計改動喺副本 `C:\Users\User\sao-calc-aincrad` 進行。
- 保留雙語同所有功能；原有資料結構可以重組，但任何結構改動需先確認。

## Evidence on Hand

`data/*.js`（官方 API 同 Argo Strategy Guide 匯出）、`js/data-skill-info.js`、`data/skill-info-extra.json`、`stat-names-to-translate.csv`；git commits 包括 `7819a3a`、`de84d98`、`0bab3cc`。

## Brand Commitments

名稱「SAO Minecraft 數值計算器」；zh-Hant / en 雙語介面。

## Product Principles

- 數據先於表現：原始資料同物品資料永遠唔郁。
- 改動範圍：外觀、格式同 bug；5 views／localStorage 可改但要 check；資料本體唔郁。
- 靜態、快速、雙語；資訊結構可以重新設計，但改動前要 check。
- 玩家核心任務係查找、比較同配裝，介面要支援快速搜尋、排序同切換。
- 用戶已確認將 Aincrad shell 索引延伸到五個 view；功能同資料唔變，slot rail 仍只屬裝備頁。

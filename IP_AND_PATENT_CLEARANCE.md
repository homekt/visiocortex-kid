# IP, Patent, Trademark & License Clearance Guide

本文件記錄 **VisioCortex Kid** 自專案創立第一天起即遵循的智慧財產權（IP）、專利迴避、商標版權隔離與開源授權合規原則。

## 1. 產品定位與醫療法規界線（Non-Medical Positioning）
* 本專案定位為 **「3～5 歲親子互動教育遊戲（Educational Play）」**，非醫療器材（SaMD），不提供任何臨床診斷、治療、篩檢或醫療宣稱。
* 介面與文件中嚴格避免使用臨床診斷用語（如「治療過動症」、「診斷發展遲緩」等）。

## 2. 專利迴避原則（Patent Clearance）
* **避開數位療法（DTx）雙重任務閉環專利**：不採用特定商業產品（如 Akili EndeavorRx 等）受專利保護之「多任務即時干擾＋專有閉環自適應階梯演算法」。
* **採用公開領域（Public Domain / Prior Art）機制**：
  * 九大遊戲皆基於發展心理學與教育學數十年來公開之基礎認知與手眼協調概念（視覺搜尋、物體追蹤、路徑連線、白天黑夜抑制、箭頭/方向注意力、圖形配對、單一項目比較記憶、空間順序模仿、圖文故事理解）。
  * 難度調整僅採用公開且直觀的「靜態關卡選擇（Level 1 / 2 / 3）」或「家長手動選擇年齡難度」，不使用複雜專有自適應演算法。

## 3. 商標與受保護測驗名稱隔離（Trademark & Copyright Isolation）
* **不使用受版權保護的商業測驗內容與符號**：
  * 例如：不使用紙本 SDMT（Symbol Digit Modalities Test）之官方符號對照表與計分常模，改為原創「動物點心配對」。
  * 不使用商業腦力訓練品牌名稱（如 Lumosity、Cogmed、CANTAB、EndeavorRx 等）。
* **100% 原創視覺與音訊素材**：
  * 所有動物、水果、交通工具、荷葉、小魚等圖形均為 **原創程式碼繪製 SVG 向量圖**，不使用任何第三方商業圖庫或受版權保護的卡通 IP。
  * 所有音效均以瀏覽器內建 **Web Audio API** 即時程式合成（純音階與柔和提示音），不內嵌外部版權音檔。

## 4. 開源授權合規（Open-Source License Governance）
* 專案本身採用 **Apache-2.0** 授權（包含明確的專利授權與免責聲明）。
* 透過 `npm run license:verify` (`scripts/license-check.mjs`) 自動檢查所有相依套件，僅允許寬鬆授權（`MIT`、`Apache-2.0`、`BSD-2-Clause`、`BSD-3-Clause`、`ISC`、`0BSD`），嚴格阻擋 `GPL`、`AGPL` 等強傳染性授權套件進入依賴樹。

## 5. 兒童隱私保護（COPPA / GDPR-K 友善）
* 採用 **100% 本機離線（Local-First IndexedDB）** 架構，無後端伺服器、無帳號系統、無廣告、無第三方行為追蹤 SDK，不蒐集任何兒童個人識別資訊（PII）。

# VisioCortex Kid · 3～5 歲原生視覺動作統整與認知遊戲屋

專為 **3～5 歲幼兒** 與家長設計的「離線優先（Local-First）、零後端伺服器、零追蹤」教育遊戲 PWA，提供 **繁體中文／English** 雙語介面、3 種年齡發展階段，以及 9 款原生觸控拖曳、描線與具體操作遊戲。

> **非醫療聲明**：本專案為純教育性質之親子互動遊戲，非醫療器材，不提供任何臨床診斷或治療用途。詳見 [IP_AND_PATENT_CLEARANCE.md](./IP_AND_PATENT_CLEARANCE.md)。

## 學理基礎與開源設計參考

* **Beery-Buktenica VMI & PDMS-2**：依 3→4→5 歲精細動作發展，從直線／寬軌拖曳演進至彎道與多折路徑描繪、空間積木複製。
* **Frostig 視覺知覺發展架構**：涵蓋眼手協調（Eye-Motor Coordination）、形狀恆常性（Form Constancy）、主題背景區辨（Figure-Ground）與空間關係（Spatial Relations）。
* **Diamond (2013) 幼兒執行功能 & Piaget 前運思期具體操作**：透過分類規則切換（認知彈性）、空間工作記憶配對與火車節奏序列推理，取代抽象成人測驗。
* **開源互動範式參考（嚴守 Apache-2.0 授權隔離）**：參考 GCompris（擦除探索、接物追蹤）與 Sugarizer / 蒙特梭利「錯誤自我修正（Control of Error）」及無文字視覺引導（Zero-Reading Affordance）理念，100% 以 React + Pointer Events + 原創 SVG/Web Audio 實作。

## 九大原生認知與手眼協調遊戲

### ✋ 手眼路徑與精細動作（Visuomotor）
1. **畫路送小動物回家**（連續路徑拖曳 · 前備書寫控制）
2. **雲朵擦擦看**（腕指範圍掃描擦除 · 視覺完形）
3. **接住掉落的小果實**（動態視動追蹤 · 選擇性反應抑制）

### 👀 視覺知覺與空間建構（Visual Perception）
4. **影子配對屋**（形狀恆常性 · 拖放與錯誤自我修正）
5. **草叢躲貓貓**（主題背景區辨 Figure-Ground · 局部線索）
6. **小小積木建築師**（空間關係複製 · 視動建構）

### 🧠 幼兒執行功能與序列記憶（Executive Function）
7. **顏色形狀分類籃**（分類邏輯 · 5 歲規則切換認知彈性）
8. **翻翻記憶草地**（具體空間工作記憶 · 圖像配對）
9. **點心火車排排隊**（ABAB / AAB / AABB 序列規律推理）

## 開發與驗證指令

```bash
npm install          # 安裝依賴
npm run dev          # 啟動開發伺服器
npm run test         # 執行 Vitest 單元測試
npm run license:verify # 驗證所有依賴皆為寬鬆開源授權
npm run build        # TypeScript 型別檢查與 PWA 建置
```

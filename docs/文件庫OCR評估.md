# 本機文件庫／OCR 評估（2026-12-20，v1.3）

結論（v1.3 原文，v1.6 已更新）：**分階段做。** v1.3 加強文件清單，v1.4 做 IndexedDB 本機文件庫原型，v1.5（Kenny 批准）做可選 OCR、v1.6（Kenny 批准）做 PDF OCR——撳掣先下載引擎、檔案唔上傳、結果入待核對區。以下係當時評估同 v1.5 實作取捨。

## 點解唔即刻加

- **體積**：瀏覽器 OCR 主流方案 Tesseract.js（Apache-2.0）要下載 WASM 核心（約 2–6 MB，視版本）加語言數據（英文約 2–10 MB、繁體中文可達約 15–16 MB，視數據包版本；數字來自第三方工具頁同專案說明，實際以揀定版本實測為準）。首次下載十幾 MB 對手機數據同低階裝置係負擔，同「開得快、版面唔逼」定位有衝突。
- **準確度**：印刷體、清晰掃描先好；手寫、影印歪斜、細字表格（評估報告常見）錯誤率高。OCR 文字入檔案前必須俾家長逐字核對，唔可以當原文，否則交俾學校嘅內容可能錯。
- **私隱**：本機 OCR 影像唔離開裝置，呢點啱定位；但引擎同語言數據如經 CDN 下載，會多一個第三方連線（只下載程式碼，唔上傳影像），要明示；自托管就令倉庫同 Pages 變大。
- **儲存**：文件本體要入 IndexedDB（唔係 localStorage，後者約 5 MiB 上限）。IndexedDB 配額視瀏覽器同磁碟（Chrome／Safari 17+ 每 origin 可達磁碟約 60%，Firefox best-effort 約 10% 或 10 GiB 上限，數字為公開文件所述、會變），但預設 best-effort 儲存喺磁碟緊張時可能被瀏覽器清走；要申請 persistent storage 並用 `navigator.storage.estimate()` 顯示用量，仲要處理配額爆滿錯誤。
- **加密**：文件本體如要加密儲存，要用 WebCrypto AES-GCM 逐檔加密加密碼衍生金鑰（同現有加密備份同一套），但每次開檔要入密碼，家長體驗同遺失密碼風險要設計；唔加密就等於敏感文件明文存瀏覽器，同化名本地定位要再衡量。
- **備份體積**：文件入備份會令匯出檔變大好多，加密備份同傳送都受影響；遮蔽版要剔除文件本體。

## 建議分階段

1. **v1.3（已做）**：文件清單加強——分類（評估／學校／醫療／同意書／其他）、到期／檢討日子溫和標示、存放位置備註、搜尋篩選。檔案本體留喺家長自己嘅文件夾／雲端，程式只記索引。
2. **v1.4 已做原型（2026-12-20，Kenny 批准）**：IndexedDB 本機文件庫——家長主動揀檔（PDF／圖片／純文字白名單、每檔 10 MB）、逐檔加密可選（AES-GCM + PBKDF2）、儲存用量顯示、persistent storage 狀態／申請、JSON 備份唔包本體＋文件庫加密匯出／匯入包。真 iPhone／iPad 實測未做，原型定位；OCR 仍未做。
3. **v1.5 已做可選 OCR（2026-12-20，Kenny 批准）**：文件庫圖片（PNG／JPG／WebP）辨認，繁中＋英／簡中＋英／英文，PDF 明示未支援先轉圖片。引擎 Tesseract.js v7.0.0（Apache-2.0，2026-12-20 核實 LICENSE），撳「開始辨認」先經 jsDelivr 下載固定版本（主腳本連 SRI sha384；worker／core 由引擎按固定版本載入，冇 SRI，屬已知限制），首屏唔載入。語言數據唔用引擎預設嘅完整 tessdata（實測繁中 chi_tra.traineddata.gz 約 27.1 MB、簡中約 20.2 MB、英文約 10.9 MB，太重），改用 tessdata_fast（Apache-2.0，固定 commit 8741641）：繁中約 2.37 MB、簡中約 2.47 MB、英文約 4.11 MB；加引擎腳本約 0.06 MB、worker 約 0.11 MB、core wasm.js 約 3.9 MB，第一次下載繁／簡中＋英約 11 MB、英文約 8 MB，介面明示，語言數據之後由引擎快取喺瀏覽器。自存倉庫取捨：引擎＋core＋三語數據合共約 13 MB 二進制檔會令倉庫／Pages 變重、snapshot 上載亦唔支援大二進制，所以用固定版本 CDN＋SRI，唔自存。影像全程喺裝置辨認唔上傳；進度顯示、可取消；失敗／離線誠實提示打字。結果入「待核對文字」可編輯，家長逐字核對後先揀存去文件備註／存做搜尋文字／複製，唔自動填醫療欄／一頁紙；加密檔先入密碼喺裝置內解密，儲存 OCR 文字係明文會先明示確認；示範檔案封鎖。

4. **v1.6 已做 PDF OCR（2026-12-20，Kenny 批准）**：文件庫 PDF 先讀頁數、家長揀範圍（一次最多 10 頁），逐頁進度、可取消（已完成頁保留）、單頁失敗標示唔停晒。文字型頁優先抽文字層（少於 20 個非空白字元當掃描頁），掃描頁本機渲染（最闊約 2200px）交 v1.5 Tesseract 流程，逐頁標示來源，結果按頁分隔入待核對區。引擎 PDF.js v4.10.38（Mozilla，Apache-2.0，2026-12-20 核實 LICENSE），撳掣先經 jsDelivr 下載固定版本：主檔 pdf.min.mjs 約 0.35 MB、worker 約 1.38 MB，合共約 1.7 MB（介面明示）；因動態 import 冇 SRI 屬性，主檔同 worker 都先 fetch 再核實 SHA-384 指紋、轉 blob 先載入。自存倉庫取捨同 v1.5：約 1.7 MB 二進制唔入倉庫，固定版本 CDN＋指紋核實。PDF 全程喺裝置處理唔上傳；有開啟密碼嘅 PDF 只接受家長自己輸入密碼（唔儲存、唔上傳），唔破解；損壞 PDF 誠實提示。

## 來源（2026-12-20 查核）

- Tesseract.js（GitHub，Apache-2.0）：https://github.com/naptha/tesseract.js/
- PDF.js（Mozilla，Apache-2.0）：https://github.com/mozilla/pdf.js/
- IndexedDB 配額整理（引用 MDN／WebKit）：https://rxdb.info/articles/indexeddb-max-storage-limit.html
- 第三方瀏覽器 OCR 工具頁（語言數據大小示例）：https://taystudios.com/en/image/ocr/

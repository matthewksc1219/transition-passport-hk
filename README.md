# SEN轉銜護照 Transition Passport HK

家長自持的 SEN 轉銜檔案：唔使每次由頭講過。

- **強項為本**：先寫孩子的強項、孩子自己點講、喜好、溝通方式、感官需要同有效支援策略，再寫好日子／困難日子點幫；有三語範例句開頭幫手起筆（自己改，唔代替家長判斷）。
- **交接一頁紙**：升小、升中、轉校、見 SENCO，一頁紙列印／儲存 PDF／複製文字，可遮蔽醫療注意。
- **轉銜清單**：升小／升中／轉校三套清單，逐項慢慢做，唔扣分、唔催促；可填轉銜目標日子，本地顯示倒數（唔推送）。
- **SENCO 會議包**（進階模式）：建議議程、可以問的問題（一掣複製）、會議紀錄、跟進事項連到期日同完成標示；另有「支援是否足夠」檢討紀錄（唔評分，記有用／想調整／下次想傾，可列印）。
- **日曆匯出 .ics**：轉銜目標日子同未完成跟進到期日，本地生成，匯出前預覽；事件標題通用化（唔寫醫療／診斷細節，化名可揀包唔包），附 Apple／Google／Outlook 匯入教學。
- **文件清單**（進階模式）：分類、到期／檢討日子、存放位置備註、搜尋篩選。
- **本機文件庫原型**（進階模式，v1.4）：家長主動揀 PDF／圖片／純文字檔（每檔上限 10 MB、類型白名單）存入裝置 IndexedDB，唔上傳；可連結清單、預覽、下載、刪除（二次確認）；逐檔加密可選（AES-GCM，密碼唔儲存、唔記得開唔返，未加密檔有標示）；儲存用量同 persistent storage 狀態顯示，明示瀏覽器可能清理、唔好當唯一副本；JSON 備份唔包文件本體，文件庫另有加密匯出／匯入包。示範檔案唔可加入真文件。
- **可選 OCR**（進階模式，v1.5）：文件庫圖片（PNG／JPG／WebP）可辨認文字，繁中＋英／簡中＋英／英文；撳「開始辨認」先下載開源 Tesseract.js 引擎（Apache-2.0，固定版本連 SRI，經 jsDelivr）同 tessdata_fast 語言數據（第一次約 8–11 MB，需要網絡，介面會明示），影像全程喺裝置辨認唔上傳；有進度、可取消。結果入「待核對文字」，家長逐字核對修改後先揀存去文件備註、存做搜尋文字或者複製，唔會自動填入醫療欄／一頁紙；加密檔要先入密碼喺裝置內解密，儲存 OCR 文字係明文會先明示。PDF 亦可辨認（v1.6）：先讀頁數揀範圍（一次最多 10 頁），有文字層嘅頁直接抽文字、掃描頁先 OCR，逐頁標示來源；PDF.js（Apache-2.0）撳掣先下載約 1.7 MB 並核實指紋，PDF 唔上傳；有開啟密碼嘅 PDF 要家長自己入密碼，唔破解密碼。評估同取捨見 docs/文件庫OCR評估.md。
- **全檔案搜尋**：關鍵字本地搜尋欄位／清單／會議／檢討／文件，撳結果跳去相關分頁，唔上傳。
- **語音填寫**：主要長欄位可語音輸入（裝置支援時，廣東話優先），唔儲存錄音；瀏覽器辨識預設可能經供應商服務處理，程式會明示並喺支援時要求本機辨識，敏感內容建議打字。
- **備份健康提示**：本地記上次匯出日子，太耐溫和提示，唔催促。
- **多孩子檔案**：化名切換；示範檔案係虛構人物。
- **備份還原**：匯出／匯入 JSON，遮蔽版刪走醫療注意同 OCR 備註；另有密碼加密備份（WebCrypto AES-GCM，密碼只喺裝置用、唔儲存唔上傳，唔記得密碼就開唔返）。

## 私隱

所有內容只存喺用戶裝置嘅瀏覽器（文字檔案 localStorage、本機文件庫 IndexedDB），唔上傳、冇帳號、冇追蹤、冇廣告、唔接外部 AI，唔需要 AI Key。建議用化名，唔好寫身份證號碼。匯出檔案包含你寫嘅內容，請存喺安全地方。

呢個工具幫家長整理自己嘅紀錄，唔取代學校嘅學生支援摘要、個別學習計劃（IEP）或者專業評估。學校之間轉交 SEN 資料通常要家長同意書，詳見教育局融合教育常用表格：https://sense.edb.gov.hk/tc/integrated-education/commonforms.html

## 使用

直接開 `index.html`，或者用任何靜態伺服器。首次開啟需要網絡（GitHub Pages 版）；之後 PWA 可離線重開（瀏覽器支援時）。

雙模式：一般模式（大字大掣、少步驟）／進階模式（會議包、文件、備份、詳細欄位）。
三語：繁體中文（香港用字，預設）／简体中文／English，即時切換並記住選擇。
無障礙：字體大小、高對比、減少動畫、鍵盤焦點、螢幕閱讀器標籤、朗讀（zh-HK／zh-CN／en，視裝置語音而定）。

## 產品比較

見 [docs/COMPARISON.md](docs/COMPARISON.md)。家長試用包（內部文件，未對外派發）見 [docs/家長試用包.md](docs/家長試用包.md)。文件庫／OCR 評估見 [docs/文件庫OCR評估.md](docs/文件庫OCR評估.md)，名稱初步查冊見 [docs/名稱查冊.md](docs/名稱查冊.md)（唔係法律意見）。

## 授權

MIT 開源，免費、冇廣告、任何人都可以用。見 [LICENSE](LICENSE)。

---

简体中文：家长自持的 SEN 转衔档案。强项为本、化名、只存本机；升小／升中／转校交接一页纸、转衔清单、SENCO 会议包。免费、没有广告、MIT 开源。

English: A parent-held SEN transition record. Strengths-first with the child's own voice, pseudonym by default, stored only on your device. One-page handover, transition checklists with a target-date countdown, a SENCO meeting pack with follow-up due dates and non-scoring support review notes, privacy-first .ics calendar export with generic event titles, password-encrypted backup, categorised document index with review dates, an on-device IndexedDB document vault prototype (10 MB per file, type whitelist, optional per-file AES-GCM encryption, storage estimate and persistent-storage status, encrypted vault export/import; JSON backup excludes file contents), optional on-device OCR for vault images and PDFs (Tesseract.js + PDF.js, Apache-2.0, downloaded only on request with sizes disclosed and fingerprints verified, files never uploaded, PDF text layer extracted before OCR, up to 10 pages at a time, results checked by the parent before saving), whole-record local search, optional voice typing with privacy disclosure, and a gentle backup-health reminder. Free, no ads, MIT open source.

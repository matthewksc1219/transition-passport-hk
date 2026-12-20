# 產品比較（2026-12-20 查核）

事實與推論分開；價格／功能只寫查到嘅，查唔到標「未核實」。借鑑模式，不抄襲，不暗示對方參與或認可。

## 參考對象

| 對象 | 定位 | 核心模式 | 平台／私隱 | 價格／授權 |
|---|---|---|---|---|
| 教育局 SENSE 常用表格（學生支援摘要、個別學習計劃 IEP、轉交 SEN 學生資料家長同意書） | 官方學校文件，香港 | 學校主導填寫；轉交資料要家長同意；IEP 含強項、支援措施、檢討 | PDF／Word 表格，由學校保管 | 免費官方表格 |
| 英國 Pupil Passport／One Page Profile（學校實務） | 學校內一頁簡介 | 一至兩頁 A4：關於我、點幫我學習、困難、有效策略；家長同學生參與 | 紙本／學校系統 | 學校自製，無統一產品 |
| Provision Map（英國 SENCO 軟件，第三方評述） | 學校／SENCO 主導雲端系統 | Pupil passport 一頁檔案、學習計劃、轉銜工具（同組學校之間轉移）、家長只讀／留言（學校開通） | 雲端，學校帳號管理 | 學校付費（金額未核實） |
| School Passport（英國，官網自述） | 學校之間 SEND 轉銜文件包 | 分級存取（老師／SENCO／醫療／DSL）、文件清單、家長聲音標示 | 雲端，角色權限 | 官網標示 SEND 計劃 £299/年（2026-12-20 查核） |

來源：
- 教育局 SENSE 常用表格：https://sense.edb.gov.hk/tc/integrated-education/commonforms.html
- Provision Map 評述：https://kinescope.com/edtech-map/provisionmap
- One Page Profile／Communication Passport 家長工具包（City of London）：https://www.fis.cityoflondon.gov.uk/directory-library/asset-library/early-years-transition-parent-pack-3-ey-transitions-toolkit-of-resources.pdf
- School Passport SEND：https://www.schoolpassport.org/send

## 逐項比較

- **功能**：官方表格最權威但係靜態文件，家長要自己追蹤進度；英國雲端工具功能最全（權限分級、學校間轉移），但要學校買同開帳號，家長唔係檔案主人。我哋補「家長自持」呢格：清單、會議包、一頁紙、文件清單一次過。
- **易用／雙模式**：上述工具未見「一般模式大字大掣＋進階模式」設計（未觀察到，唔等於冇）。我哋雙模式照顧長者家長同熟手家長。
- **不同人士支援**：官方表格有繁／簡／英版本；英國工具以英文為主。我哋繁（香港用字）／簡／英即時切換，加大字、高對比、減少動畫、朗讀。
- **價格／變現**：我哋免費、冇廣告、MIT 開源，唔賣廣告、唔付費牆。
- **平台**：只上 GitHub／GitHub Pages，PWA 可加到主畫面；唔放 Cloudflare。
- **私隱**：同雲端工具最大分別——化名預設、只存裝置、唔上傳、唔接外部 AI、匯出可遮蔽。代價係冇學校間自動轉移、冇多人協作，靠家長列印／傳送一頁紙。
- **授權**：MIT；借鑑 One Page Profile「強項為本一頁紙」概念，內容同介面原創。

## 強項、缺口、定位

- **強項**：家長真正擁有檔案；香港升小／升中／轉校場景同同意書提示；三語雙模式 SEN 無障礙；零負面情緒（唔扣分、唔排名）。
- **缺口（排入優化）**：冇學校系統對接（唔會扮有）；冇加密備份（v1.1 考慮密碼加密匯出）；朗讀音質視裝置；未做真人家長試用。
- **定位**：唔取代學生支援摘要／IEP／專業評估；係家長自己嘅轉銜整理工具，配合官方表格使用。

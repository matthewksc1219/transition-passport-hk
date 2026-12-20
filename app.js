"use strict";
const APP_VERSION = "1.6.0";
const STORE_KEY = "transitionPassportHK.v1";

const I18N = {
tc: {
skip:"跳到主要內容", appName:"SEN轉銜護照", language:"語言", mode:"模式",
modeSimple:"一般模式", modeAdvanced:"進階模式",
updateAvailable:"有新版本可用，重新整理頁面即可更新。你的檔案只存喺呢部裝置，唔會受影響。",
updateNow:"立即更新", updateLater:"稍後 7 日",
heroPill:"家長自持 · 化名 · 只存呢部裝置", heroTitle:"唔使每次由頭講過",
heroText:"將孩子嘅強項、溝通方式同有效支援寫低一次。升小、升中、轉校或者見 SENCO 嗰陣，一頁紙交接，慢慢嚟，唔使急。",
privacyNote:"私隱：所有內容只存喺你呢部裝置嘅瀏覽器（文字檔案同本機文件庫），唔上傳、冇帳號、冇廣告、唔接外部 AI。建議用化名，唔好寫身份證號碼。",
goOnePage:"睇交接一頁紙", goChecklist:"轉銜清單", readAloud:"朗讀呢頁", stopRead:"停止朗讀",
profiles:"孩子檔案（化名）", profilesHint:"可以為每個孩子開一份檔案。示範檔案係虛構人物，隨時可以刪除。",
addProfile:"＋ 新增檔案", deleteProfile:"刪除目前檔案", demoTag:"（示範·虛構）",
newAlias:"新檔案（化名）", savedAt:"已自動儲存喺呢部裝置",
profileTitle:"孩子簡介（強項為本）", alias:"化名", aliasHint:"例如「小明（化名）」，唔使真名",
stage:"而家階段", stageK:"幼稚園", stageP:"小學", stageS:"中學", stageO:"其他",
schoolNow:"而家學校／中心（可留空）", schoolNext:"下一間學校／中心（可留空）",
strengths:"強項同閃光點", strengthsHint:"先寫叻嘅地方：記性、畫畫、幫人、專注嘅興趣……",
likes:"喜好同令佢安心嘅事物",
communication:"溝通方式", communicationHint:"點樣表達需要、點樣最容易明白指示、需唔需要圖卡／手語／輔助工具",
sensory:"感官需要", sensoryHint:"聲音、光線、人多、觸感、轉換活動時嘅需要",
strategies:"有效支援策略", strategiesHint:"邊啲方法真係幫到：預告、視覺時間表、安靜角、獎勵方式……",
tricky:"遇到困難時點幫", trickyHint:"唔係標籤，係俾新老師嘅實用提示：先兆、安撫方法、唔好做嘅事",
medical:"醫療／緊急注意（家長自填）", medicalHint:"只寫你想交俾學校知嘅；呢度唔係醫療建議，緊急情況請即刻求助",
parentNote:"家長想講嘅話", autosave:"打字即自動儲存喺呢部裝置，唔使撳儲存掣。",
transitionTitle:"轉銜清單", transitionHint:"揀轉銜類型，逐項慢慢做。做唔晒都唔緊要，唔扣分、唔催促。",
transitionType:"轉銜類型", transPrimary:"升小（幼稚園 → 小學）", transSecondary:"升中（小六 → 中一）", transTransfer:"轉校",
progressDone:"已完成 {done}／{total} 項，慢慢嚟就好",
consentNote:"提提你：學校之間轉交 SEN 資料通常要家長同意書。你可以向原校查詢教育局「轉交有特殊教育需要學生資料」家長同意書，簽唔簽由你決定。",
meetingTitle:"SENCO 會議包", meetingHint:"開會前準備議程同問題，開會後記低決定同跟進。唔使一次寫晒。",
agendaTemplate:"建議議程", questionTemplate:"可以問嘅問題", meetingRecords:"會議紀錄",
addMeeting:"＋ 新增會議紀錄", meetingDate:"日期", meetingWho:"出席者（職稱就夠）",
meetingNotes:"決定同共識", meetingFollow:"跟進事項（邊個做、幾時前）", deleteMeeting:"刪除呢次紀錄",
noMeetings:"未有會議紀錄。開完會先記都得。",
onePageTitle:"交接一頁紙", onePageHint:"俾新老師／SENCO 快速認識孩子。列印或者儲存做 PDF 前，請先檢查內容係咪啱俾對方睇。",
print:"列印／儲存 PDF", copyText:"複製文字", copied:"已複製，可以貼俾學校",
copyFail:"複製唔到，請用列印／儲存 PDF", hideMedical:"列印時遮蔽醫療／緊急注意",
onePageOf:"轉銜交接一頁紙", emptyField:"（未填寫）", generatedBy:"由家長用 SEN轉銜護照整理 · 化名檔案",
docsTitle:"文件清單", docsHint:"記文件名稱、分類同狀態；檔案本體可以另外存入下面嘅本機文件庫（只存呢部裝置，唔上傳）。評估報告等正本請自己妥善保管。",
docName:"文件名稱", docStatus:"狀態", docHave:"已有", docRequested:"已申請／等緊", docGiven:"已交俾學校",
addDoc:"＋ 加入清單", deleteDoc:"刪除", noDocs:"未有文件紀錄。",
docNameRequired:"請先寫文件名稱",
backupTitle:"備份同還原",
exportWarn:"匯出檔案包含你寫嘅內容。請存喺安全地方，唔好隨便傳俾其他人。遮蔽版會刪走醫療／緊急注意同 OCR 備註。",
maskExport:"遮蔽版匯出（刪走醫療／緊急注意）", exportBtn:"匯出備份 JSON", importBtn:"匯入備份",
backupHint:"換手機／平板前先匯出；匯入會取代目前所有檔案，請先確認。",
importOk:"匯入完成", importFail:"匯入唔到：檔案格式唔啱，現有檔案冇被改動",
importConfirm:"匯入會取代目前所有檔案，確定繼續？",
settings:"設定同無障礙", fontSize:"字體大小", fontNormal:"標準", fontLarge:"大字", fontXLarge:"特大字",
contrast:"高對比", reduceMotion:"減少動畫", wipe:"清除呢部裝置所有檔案",
wipeConfirm:"確定清除呢部裝置上面所有檔案，連本機文件庫嘅檔案？呢個動作冇得還原（已匯出嘅備份唔受影響）。",
wiped:"已清除，可以重新開始",
aboutTitle:"關於",
aboutText:"SEN轉銜護照 Transition Passport HK v1.6.0。免費、冇廣告、MIT 開源，任何人都可以用。唔需要 AI Key，本機功能全部照用；為咗私隱，呢個程式唔接外部 AI。",
disclaimer:"呢個工具幫家長整理自己嘅紀錄，唔取代學校嘅學生支援摘要、個別學習計劃（IEP）或者專業評估。醫療同緊急安排請跟醫生／學校指引。",
edbLink:"教育局融合教育常用表格（學生支援摘要、IEP、轉交資料同意書）",
footer:"免費 · 冇廣告 · MIT 開源 · 只存你部裝置",
navHome:"檔案", navTransition:"轉銜", navOnePage:"一頁紙", navMeeting:"會議包", navDocs:"文件", navSettings:"設定",
confirmYes:"確定", confirmNo:"取消",
deleteProfileConfirm:"確定刪除目前檔案？刪除後冇得還原。",
lastProfile:"至少保留一份檔案，可以改內容重新用。",
demoStrengths:"記性好，鍾意畫地圖同砌積木；對同學友善，會主動幫手派功課。",
demoLikes:"安靜角落、火車圖書、預先知下一步做乜。",
demoComm:"講短句加圖卡最容易明白；緊張時會指住圖卡表達需要。",
demoSensory:"怕突然大聲；人多嘅地方需要耳機或者短暫休息。",
demoStrategies:"視覺時間表、轉活動前 2 分鐘預告、完成後即時具體讚賞。",
childVoice:"孩子自己點講", childVoiceHint:"用孩子自己嘅說話：咩對我重要、我想老師知啲乜。寫唔到都唔緊要，家長代記都可以標明",
goodDay:"好日子係點", goodDayHint:"狀態好嗰陣有咩跡象、咩安排最幫到佢發揮",
hardDay:"困難日子點幫", hardDayHint:"狀態唔好嗰陣先做咩、減少咩要求、幾時聯絡家長",
starterHint:"虛線掣係範例句開頭，撳咗會加入欄位俾你改，唔會代替你判斷。",
transitionDate:"轉銜目標日子（可留空）", transitionDateHint:"例如開學日。只喺呢部裝置顯示倒數，唔會推送、唔催促",
countdownFuture:"距離目標日子仲有 {days} 日，逐項慢慢準備就好。",
countdownToday:"今日就係目標日子，祝一切順利，慢慢嚟。",
countdownPast:"目標日子已過 {days} 日，可以檢討下支援夠唔夠，或者改新日子。",
meetingFollowDate:"跟進到期日", followDone:"跟進已完成",
followWaiting:"待跟進", followDueSoon:"就到跟進日子", followCompleted:"跟進已完成，好好休息下",
backupPassword:"備份密碼（加密匯出／匯入用）",
backupPasswordHint:"密碼只喺呢部裝置用嚟加密，唔會儲存、唔會上傳。唔記得密碼就開唔返加密備份，請自己記好",
exportEncryptedBtn:"加密匯出備份", passwordRequired:"請先輸入備份密碼（最少 8 個字元）",
decryptFail:"開唔到加密備份：密碼唔啱或者檔案損壞，現有檔案冇被改動",
cryptoUnsupported:"呢個瀏覽器唔支援加密匯出，請改用普通匯出並存喺安全地方",
demoChildVoice:"我想老師知：我鍾意畫地圖，轉堂前話我知下一步，我就會安心好多。",
demoGoodDay:"瞓得好、預先知流程嗰日，佢會主動舉手同幫同學。",
demoHardDay:"太攰或者太嘈嗰日，先俾耳機同安靜角，減少即時答問題嘅要求；持續唔舒服就聯絡家長。",
startersStrengths:["佢最叻係……","同學欣賞佢……","佢專注起上嚟可以……"],
startersChildVoice:["我想老師知……","對我最重要係……","我唔舒服嗰陣，希望你……"],
startersCommunication:["講短句加圖示最容易明白……","佢表達需要嘅方式係……","俾多啲時間佢回應……"],
startersStrategies:["轉活動前預告……","視覺時間表幫到佢……","完成後具體讚賞……"],
icsTitle:"日曆匯出（.ics）", icsHint:"將轉銜目標日子同未完成嘅會議跟進到期日，匯出做日曆檔，本地生成、唔上傳。事件標題用通用講法，唔寫醫療／診斷細節。",
icsIncludeAlias:"事件標題包括化名", icsPreview:"匯出前預覽（會入日曆嘅就係呢啲）",
icsNoEvents:"暫時未有日子可匯出：填轉銜目標日子，或者喺會議包填跟進到期日。",
icsDownload:"下載 .ics 日曆檔", icsDone:"已下載日曆檔，跟下面教學匯入就得",
icsHow:"點匯入：iPhone／iPad 用「檔案」開 .ics 檔揀加入日曆；Google 日曆喺電腦版設定入面揀「匯入及匯出」；Outlook 喺「新增行事曆」揀「從檔案上傳」。唔肯定就唔好匯入，日子照樣喺呢度睇到。",
icsEventTransition:"轉銜準備日子", icsEventFollow:"學校會議跟進",
icsDesc:"由 SEN轉銜護照匯出。詳情請睇返你裝置入面嘅檔案，唔好將敏感內容寫入日曆標題。",
reviewTitle:"支援是否足夠 — 檢討紀錄",
reviewHint:"唔評分、唔排名。記低邊啲支援真係有用、邊啲想調整、下次想同學校傾乜，開會嗰陣慢慢講。",
addReview:"＋ 新增檢討紀錄", reviewDate:"檢討日期",
reviewWorks:"邊啲支援有用", reviewWorksHint:"例如視覺時間表、預告、安靜角……寫低邊樣幫到孩子",
reviewAdjust:"邊啲想調整", reviewAdjustHint:"唔係邊個做錯，係邊度可以再配合啲",
reviewDiscuss:"下次想傾", reviewDiscussHint:"下次見 SENCO／班主任想提出嘅事",
deleteReview:"刪除呢次檢討", noReviews:"未有檢討紀錄。開學後一段時間先記都得，唔使急。",
printReviews:"列印檢討紀錄", reviewPrintTitle:"支援檢討紀錄（家長整理）",
copyQuestions:"複製議程同問題",
demoReviewWorks:"視覺時間表同轉堂預告好幫到佢，朝早入課室安定好多。",
demoReviewAdjust:"小息人多時想有安靜選擇，唔使一定要留喺操場。",
demoReviewDiscuss:"下次想傾測驗特別安排同主要聯絡人。",
searchTitle:"搵返寫過嘅嘢", searchHint:"打關鍵字，喺呢部裝置入面搵欄位、清單、會議、檢討同文件紀錄。唔上傳，慢慢打就得。",
searchPlaceholder:"例如：耳機、視覺時間表、SENCO", searchBtn:"搜尋", searchClear:"清除",
searchNoResult:"搵唔到相關內容，試下其他關鍵字，或者檢查係咪揀啱孩子檔案。",
searchResultCount:"搵到 {count} 項，撳一項會跳去嗰度。",
searchWhereProfile:"孩子簡介", searchWhereChecklist:"轉銜清單", searchWhereMeeting:"會議紀錄",
searchWhereReview:"檢討紀錄", searchWhereDoc:"文件清單",
voiceBtn:"🎤 語音填寫", voiceStop:"⏹ 停低", voiceListening:"聆聽緊，講完撳「停低」，文字會加入欄位俾你改。",
voiceUnsupported:"呢個瀏覽器唔支援語音填寫，唔緊要，打字照樣得。",
voicePrivacy:"語音填寫私隱提示：程式唔儲存錄音；但瀏覽器嘅語音辨識預設可能將聲音交俾瀏覽器供應商嘅服務處理（唔係本機），支援時程式會要求本機辨識。敏感內容建議打字，唔好講身份證號碼等資料。",
voiceError:"語音辨識停咗（可能冇開咪高峰權限，或者裝置唔支援呢種語言）。打字照樣得，唔使急。",
voiceAdded:"已加入語音文字，請檢查同修改。",
docCategory:"分類", docCatAssessment:"評估報告", docCatSchool:"學校文件", docCatMedical:"醫療文件",
docCatConsent:"同意書", docCatOther:"其他", docReviewDate:"到期／檢討日子（可留空）",
docLocation:"存放位置備註（可留空）", docLocationHint:"例如「屋企文件夾」「雲端硬碟（自己帳號）」；唔好寫密碼",
docSearch:"搜尋文件", docFilterAll:"全部類別", docNoMatch:"呢個篩選暫時冇文件，試下清除搜尋。",
docDueSoon:"就到檢討日子", docDuePast:"檢討日子已到，慢慢安排就好", docReviewOn:"檢討日子",
backupHealthTitle:"備份健康", backupNever:"未匯出過備份。換裝置或者清瀏覽器資料前，記得先匯出，唔使急，而家做都得。",
backupRecent:"上次匯出備份：{date}。做得好，繼續定期備份就安心。",
backupOld:"上次匯出備份係 {date}（超過 90 日）。得閒匯出一次新備份就安心，唔催促。",
demoDoc1:"評估報告（示範）", demoDoc2:"轉交資料同意書（示範）", demoDocLoc:"屋企文件夾（示範）",
vaultTitle:"本機文件庫（原型）",
vaultHint:"家長主動揀檔存入呢部裝置嘅瀏覽器（IndexedDB），唔上傳、冇帳號。只收 PDF、圖片（PNG／JPG／WebP／GIF）同純文字檔，每個檔案上限 10 MB。唔好當唯一副本：瀏覽器可能清理儲存，請另外備份正本。",
vaultDemoNote:"示範檔案唔可以加入真文件。請先新增自己嘅化名檔案，先至加入文件。",
vaultSimpleHint:"本機文件庫有 {count} 個檔案（進階模式管理）。",
vaultSimpleGo:"去進階模式睇文件庫",
vaultCount:"呢個檔案有 {count} 個文件庫檔案 · 共 {size}",
vaultEmpty:"文件庫暫時未有檔案。揀一個 PDF、圖片或者文字檔加入，慢慢嚟。",
vaultPick:"揀檔案加入文件庫", vaultPickHint:"PDF／PNG／JPG／WebP／GIF／TXT，每個上限 10 MB；唔收 HTML、SVG、程式檔等可執行內容",
vaultLink:"連結文件清單", vaultLinkNew:"新增一筆清單紀錄", vaultLinkNone:"唔連結清單", vaultLinkedDoc:"已連結清單",
vaultEncrypt:"用密碼加密呢個檔案先存入（建議敏感文件用）",
vaultPassword:"文件庫密碼",
vaultPasswordHint:"加密存入、開啟加密檔、文件庫匯出／匯入都用呢個密碼（最少 8 個字元）。密碼只喺呢部裝置用，唔儲存、唔上傳；唔記得密碼就開唔返加密檔",
vaultAdd:"加入文件庫", vaultAdded:"已加入文件庫，只存喺呢部裝置。",
vaultNoFile:"請先揀一個檔案。", vaultTooBig:"呢個檔案超過 10 MB 上限，未加入。請揀細啲嘅檔案，或者先壓縮。",
vaultBadType:"呢種檔案類型唔收（只收 PDF、PNG、JPG、WebP、GIF、TXT）。未加入任何檔案。",
vaultUnsupported:"呢個瀏覽器唔支援本機文件庫（IndexedDB）。文件清單照樣用到，檔案正本請自己保管。",
vaultQuotaFail:"存唔入：裝置儲存空間可能唔夠。請刪走唔需要嘅檔案，或者先備份再清理。",
vaultEncryptedTag:"已加密", vaultPlainTag:"未加密",
vaultAddedOn:"加入日子", vaultPreview:"預覽", vaultDownload:"下載返呢個檔案", vaultDelete:"刪除檔案",
vaultDeleteConfirm:"確定刪除文件庫入面嘅「{name}」？刪除後冇得還原（清單紀錄會保留）。",
vaultDeleted:"已刪除文件庫檔案。",
vaultPasswordRequired:"請輸入文件庫密碼（最少 8 個字元）。",
vaultDecryptFail:"開唔到呢個加密檔：密碼唔啱或者檔案損壞。檔案本身冇被改動，慢慢再試。",
vaultPreviewClose:"關閉預覽", vaultTextPreview:"純文字預覽（唔會執行入面嘅內容）",
vaultStorageTitle:"儲存用量",
vaultStorageText:"呢個程式已用約 {used}，瀏覽器配額約 {quota}（估算）。",
vaultStorageUnknown:"呢個瀏覽器冇提供儲存用量估算，唔知實際用咗幾多。請唔好當文件庫係唯一副本。",
vaultPersistYes:"持久儲存：已啟用，瀏覽器冇咁容易自動清走（但清除網站資料仍然會刪走）。",
vaultPersistNo:"持久儲存：未啟用，瀏覽器喺磁碟緊張時可能清走文件庫。可以撳下面申請。",
vaultPersistUnknown:"持久儲存：呢個瀏覽器唔支援查詢或者申請。",
vaultPersistBtn:"申請持久儲存", vaultPersistDone:"已申請持久儲存，結果見上面狀態。",
vaultStorageWarn:"瀏覽器喺磁碟緊張或者你清除網站資料時，可能清走文件庫。重要文件請保留正本同另外備份，唔好只靠呢度。",
vaultBackupTitle:"文件庫匯出／匯入（加密包）",
vaultBackupHint:"上面嘅 JSON 備份唔包文件庫檔案本體。要搬文件庫去另一部裝置，請用文件庫密碼加密匯出成一個包（包所有孩子檔案嘅文件），再喺新裝置匯入；包入面嘅未加密檔都會被包一層加密。匯入上限總共 50 MB。",
vaultExportBtn:"加密匯出文件庫", vaultImportBtn:"匯入文件庫包",
vaultExportEmpty:"文件庫未有檔案，未有嘢可匯出。",
vaultExportDone:"已加密匯出文件庫包。請存喺安全地方，記住密碼。",
vaultImportOk:"已匯入 {count} 個文件庫檔案。",
vaultImportFail:"匯入唔到文件庫包：密碼唔啱、檔案損壞或者格式唔啱。現有文件庫冇被改動。",
vaultImportTooBig:"文件庫包太大（匯入上限總共 50 MB、每個檔案 10 MB），未匯入。",
backupVaultNote:"留意：呢度嘅 JSON 備份只包文字檔案同清單，唔包本機文件庫嘅檔案本體。文件庫要另外用上面嘅加密匯出包備份。",
docInVault:"已存文件庫",
ocrBtn:"辨認文字（OCR）", ocrTitle:"辨認文字（OCR，可選）",
ocrHint:"撳「開始辨認」先會下載辨認引擎同語言數據（第一次約 {size} MB，需要網絡；之後瀏覽器會快取語言數據）。影像全程喺呢部裝置辨認，唔會上傳。引擎係開源 Tesseract.js（Apache-2.0），經 jsDelivr 下載。",
ocrLang:"辨認語言", ocrLangTc:"繁體中文＋英文", ocrLangSc:"簡體中文＋英文", ocrLangEn:"英文",
ocrStart:"開始辨認", ocrCancel:"取消辨認", ocrClose:"收起",
ocrStatusEngine:"下載緊辨認引擎…", ocrStatusLang:"下載緊語言數據…", ocrStatusCore:"載入緊辨認核心…", ocrStatusRecognizing:"辨認緊文字…",
ocrDone:"辨認完成。請逐字核對先至儲存或者使用。",
ocrFail:"辨認唔到：可能冇網絡、引擎下載失敗，或者圖片太模糊。檔案冇被改動，可以自己打字記錄。",
ocrCancelled:"已取消辨認，冇儲存任何文字。",
ocrReviewTitle:"待核對文字",
ocrReviewHint:"OCR 可能認錯字，尤其手寫、歪斜或者細字。請逐字核對、自己修改，確認啱先揀儲存去邊。唔會自動填入醫療欄或者交接一頁紙。",
ocrSaveNote:"存去文件備註", ocrSaveIndex:"存做搜尋文字", ocrCopyText:"複製文字",
ocrSavedNote:"已存去文件備註，全檔案搜尋搵得到。", ocrSavedIndex:"已存做搜尋文字，全檔案搜尋搵得到。",
ocrNoLinkedDoc:"呢個檔案未連結文件清單，未有備註可存。可以先存做搜尋文字，或者複製文字。",
ocrPdfNote:"PDF 可以辨認：撳「辨認文字」揀頁數，有文字層嘅頁直接抽文字，掃描頁先做 OCR。",
ocrEmpty:"辨認唔到文字。可以試吓影清楚啲、光線足啲，或者自己打字記錄。",
ocrPlainWarn:"呢個檔案係加密存入嘅。儲存 OCR 文字會以明文存喺呢部裝置（唔再受檔案密碼保護）。確定要儲存？",
ocrHasText:"已存 OCR 搜尋文字", ocrNoteTag:"OCR 備註",
pdfOcrHint:"撳「讀取 PDF 頁數」先會下載 PDF 閱讀引擎 PDF.js（第一次約 1.7 MB，需要網絡；開源 Apache-2.0，經 jsDelivr 下載並核實檔案指紋）。PDF 全程喺呢部裝置處理，唔會上傳。有文字層嘅頁直接抽文字（快又準，唔使下載 OCR 引擎）；掃描頁先下載 OCR 引擎同語言數據（第一次約 {size} MB）。",
pdfLoadBtn:"讀取 PDF 頁數", pdfLoading:"讀取緊 PDF…",
pdfPages:"呢份 PDF 共 {total} 頁。揀要處理嘅頁數，一次最多 10 頁。",
pdfFrom:"由第幾頁", pdfTo:"至第幾頁", pdfRangeBad:"頁數範圍唔啱：請揀 1 至 {total} 頁之間、一次最多 10 頁。",
pdfPassword:"PDF 開啟密碼（如有）", pdfPasswordHint:"只會喺呢部裝置用嚟開啟呢份 PDF，唔儲存、唔上傳。程式唔會破解密碼；唔知密碼就請先喺其他程式解密",
pdfPasswordNeeded:"呢份 PDF 有開啟密碼。請喺上面輸入你自己嘅密碼，再撳「讀取 PDF 頁數」。程式唔會破解密碼。",
pdfPasswordWrong:"PDF 密碼唔啱，開唔到。請核對後再試，或者先喺其他程式解密。",
pdfCorrupt:"呢份 PDF 開唔到：檔案可能損壞或者唔係完整 PDF。檔案冇被改動，可以自己打字記錄。",
pdfPageProgress:"處理緊第 {page}／{total} 頁…",
pdfSourceText:"文字層抽取", pdfSourceOcr:"OCR 辨認", pdfPageFail:"呢頁處理唔到（已跳過，其他頁照常）",
pdfPageHeading:"第 {page} 頁 · {source}",
pdfDonePartial:"處理完成，有 {failed} 頁處理唔到已標示。請逐字核對先至儲存或者使用。",
agenda:["孩子近況同強項（家長分享）","新學校支援安排（SENCO／班主任）","溝通同感官需要點配合","轉交文件同同意書進度","跟進事項同下次聯絡時間"],
questions:["邊位係主要聯絡人（SENCO／班主任）？","有冇學生支援摘要／個別學習計劃？幾時檢討？","測驗考試有冇特別安排？點申請？","孩子唔舒服或者情緒唔好時，學校會點做、點聯絡家長？","家長可以用咩方式同學校保持聯絡？"],
checkPrimary:["更新交接一頁紙（強項、溝通、感官、策略）","同幼稚園老師傾轉交資料同意書","準備評估／治療報告副本清單","參觀小學，影相俾孩子預習環境","同小學 SENCO／班主任約見面","練習新返學路線同校車安排","準備安慰物／耳機等安心用品","開學後兩星期跟進孩子適應"],
checkSecondary:["更新交接一頁紙，俾多位科任老師睇","向小學查詢轉交 SEN 資料家長同意書（升中適用）","確認中一入學前測驗特別安排（如適用）","準備學生支援摘要／IEP 副本清單","同中學 SENCO 約見面，傾支援安排","參觀中學，熟習課室、洗手間、安靜地方","練習乘車路線同時間管理","傾好測驗考試特別安排申請","開學後一個月檢討支援是否足夠"],
checkTransfer:["更新交接一頁紙","向原校查詢轉交資料同意書（轉校適用）","列出要交嘅文件清單，保留自己副本","同新學校 SENCO／班主任約見面","參觀新學校，預習環境同路線","同孩子傾轉校感受，俾時間適應","開學後兩星期跟進"]
},
sc: {
skip:"跳到主要内容", appName:"SEN转衔护照", language:"语言", mode:"模式",
modeSimple:"一般模式", modeAdvanced:"进阶模式",
updateAvailable:"有新版本可用，刷新页面即可更新。你的档案只存在这部装置，不会受影响。",
updateNow:"立即更新", updateLater:"稍后 7 天",
heroPill:"家长自持 · 化名 · 只存这部装置", heroTitle:"不用每次从头讲起",
heroText:"把孩子的强项、沟通方式和有效支援写一次。升小、升中、转校或者见 SENCO 时，一页纸交接，慢慢来，不用急。",
privacyNote:"私隐：所有内容只存在你这部装置的浏览器（文字档案和本机文件库），不上传、没有帐号、没有广告、不接外部 AI。建议用化名，不要写身份证号码。",
goOnePage:"看交接一页纸", goChecklist:"转衔清单", readAloud:"朗读本页", stopRead:"停止朗读",
profiles:"孩子档案（化名）", profilesHint:"可以为每个孩子开一份档案。示范档案是虚构人物，随时可以删除。",
addProfile:"＋ 新增档案", deleteProfile:"删除目前档案", demoTag:"（示范·虚构）",
newAlias:"新档案（化名）", savedAt:"已自动储存于这部装置",
profileTitle:"孩子简介（强项为本）", alias:"化名", aliasHint:"例如「小明（化名）」，不用真名",
stage:"现在阶段", stageK:"幼稚园", stageP:"小学", stageS:"中学", stageO:"其他",
schoolNow:"现在学校／中心（可留空）", schoolNext:"下一间学校／中心（可留空）",
strengths:"强项和闪光点", strengthsHint:"先写擅长的地方：记性、画画、帮人、专注的兴趣……",
likes:"喜好和令他安心的事物",
communication:"沟通方式", communicationHint:"怎样表达需要、怎样最容易明白指示、是否需要图卡／手语／辅助工具",
sensory:"感官需要", sensoryHint:"声音、光线、人多、触感、转换活动时的需要",
strategies:"有效支援策略", strategiesHint:"哪些方法真的帮到：预告、视觉时间表、安静角、奖励方式……",
tricky:"遇到困难时怎样帮", trickyHint:"不是标签，是给新老师的实用提示：先兆、安抚方法、不要做的事",
medical:"医疗／紧急注意（家长自填）", medicalHint:"只写你想交给学校知道的；这里不是医疗建议，紧急情况请立即求助",
parentNote:"家长想说的话", autosave:"打字即自动储存于这部装置，不用按储存键。",
transitionTitle:"转衔清单", transitionHint:"选转衔类型，逐项慢慢做。做不完也没关系，不扣分、不催促。",
transitionType:"转衔类型", transPrimary:"升小（幼稚园 → 小学）", transSecondary:"升中（小六 → 中一）", transTransfer:"转校",
progressDone:"已完成 {done}／{total} 项，慢慢来就好",
consentNote:"提醒你：学校之间转交 SEN 资料通常要家长同意书。你可以向原校查询教育局「转交有特殊教育需要学生资料」家长同意书，签不签由你决定。",
meetingTitle:"SENCO 会议包", meetingHint:"开会前准备议程和问题，开会后记下决定和跟进。不用一次写完。",
agendaTemplate:"建议议程", questionTemplate:"可以问的问题", meetingRecords:"会议纪录",
addMeeting:"＋ 新增会议纪录", meetingDate:"日期", meetingWho:"出席者（职称就够）",
meetingNotes:"决定和共识", meetingFollow:"跟进事项（谁做、何时前）", deleteMeeting:"删除这次纪录",
noMeetings:"未有会议纪录。开完会才记也可以。",
onePageTitle:"交接一页纸", onePageHint:"给新老师／SENCO 快速认识孩子。列印或者储存为 PDF 前，请先检查内容是否适合给对方看。",
print:"列印／储存 PDF", copyText:"复制文字", copied:"已复制，可以贴给学校",
copyFail:"复制不到，请用列印／储存 PDF", hideMedical:"列印时遮蔽医疗／紧急注意",
onePageOf:"转衔交接一页纸", emptyField:"（未填写）", generatedBy:"由家长用 SEN转衔护照整理 · 化名档案",
docsTitle:"文件清单", docsHint:"记文件名称、分类和状态；文件本体可以另外存入下面的本机文件库（只存这部装置，不上传）。评估报告等正本请自己妥善保管。",
docName:"文件名称", docStatus:"状态", docHave:"已有", docRequested:"已申请／等待中", docGiven:"已交给学校",
addDoc:"＋ 加入清单", deleteDoc:"删除", noDocs:"未有文件纪录。",
docNameRequired:"请先写文件名称",
backupTitle:"备份和还原",
exportWarn:"汇出档案包含你写的内容。请存在安全地方，不要随便传给其他人。遮蔽版会删走医疗／紧急注意和 OCR 备注。",
maskExport:"遮蔽版汇出（删走医疗／紧急注意）", exportBtn:"汇出备份 JSON", importBtn:"汇入备份",
backupHint:"换手机／平板前先汇出；汇入会取代目前所有档案，请先确认。",
importOk:"汇入完成", importFail:"汇入不到：档案格式不对，现有档案没有被改动",
importConfirm:"汇入会取代目前所有档案，确定继续？",
settings:"设定和无障碍", fontSize:"字体大小", fontNormal:"标准", fontLarge:"大字", fontXLarge:"特大字",
contrast:"高对比", reduceMotion:"减少动画", wipe:"清除这部装置所有档案",
wipeConfirm:"确定清除这部装置上所有档案，连本机文件库的文件？这个动作不能还原（已汇出的备份不受影响）。",
wiped:"已清除，可以重新开始",
aboutTitle:"关于",
aboutText:"SEN转衔护照 Transition Passport HK v1.6.0。免费、没有广告、MIT 开源，任何人都可以用。不需要 AI Key，本机功能全部照用；为了私隐，这个程式不接外部 AI。",
disclaimer:"这个工具帮家长整理自己的纪录，不取代学校的学生支援摘要、个别学习计划（IEP）或者专业评估。医疗和紧急安排请跟医生／学校指引。",
edbLink:"教育局融合教育常用表格（学生支援摘要、IEP、转交资料同意书）",
footer:"免费 · 没有广告 · MIT 开源 · 只存你部装置",
navHome:"档案", navTransition:"转衔", navOnePage:"一页纸", navMeeting:"会议包", navDocs:"文件", navSettings:"设定",
confirmYes:"确定", confirmNo:"取消",
deleteProfileConfirm:"确定删除目前档案？删除后不能还原。",
lastProfile:"至少保留一份档案，可以改内容重新用。",
demoStrengths:"记性好，喜欢画地图和砌积木；对同学友善，会主动帮忙派功课。",
demoLikes:"安静角落、火车图书、预先知道下一步做什么。",
demoComm:"讲短句加图卡最容易明白；紧张时会指着图卡表达需要。",
demoSensory:"怕突然大声；人多的地方需要耳机或者短暂休息。",
demoStrategies:"视觉时间表、转活动前 2 分钟预告、完成后即时具体赞赏。",
childVoice:"孩子自己怎样讲", childVoiceHint:"用孩子自己的说话：什么对我重要、我想老师知道什么。写不到也没关系，家长代记也可以标明",
goodDay:"好日子是怎样", goodDayHint:"状态好时有什么迹象、什么安排最帮到他发挥",
hardDay:"困难日子怎样帮", hardDayHint:"状态不好时先做什么、减少什么要求、何时联络家长",
starterHint:"虚线键是范例句开头，按下会加入栏位给你改，不会代替你判断。",
transitionDate:"转衔目标日子（可留空）", transitionDateHint:"例如开学日。只在这部装置显示倒数，不会推送、不催促",
countdownFuture:"距离目标日子还有 {days} 天，逐项慢慢准备就好。",
countdownToday:"今日就是目标日子，祝一切顺利，慢慢来。",
countdownPast:"目标日子已过 {days} 天，可以检讨支援够不够，或者改新日子。",
meetingFollowDate:"跟进到期日", followDone:"跟进已完成",
followWaiting:"待跟进", followDueSoon:"快到跟进日子", followCompleted:"跟进已完成，好好休息一下",
backupPassword:"备份密码（加密汇出／汇入用）",
backupPasswordHint:"密码只在这部装置用来加密，不会储存、不会上传。忘记密码就打不开加密备份，请自己记好",
exportEncryptedBtn:"加密汇出备份", passwordRequired:"请先输入备份密码（最少 8 个字元）",
decryptFail:"打不开加密备份：密码不对或者档案损坏，现有档案没有被改动",
cryptoUnsupported:"这个浏览器不支持加密汇出，请改用普通汇出并存在安全地方",
demoChildVoice:"我想老师知道：我喜欢画地图，转堂前告诉我下一步，我就会安心很多。",
demoGoodDay:"睡得好、预先知道流程那天，他会主动举手和帮同学。",
demoHardDay:"太累或者太吵那天，先给耳机和安静角，减少即时答问题的要求；持续不舒服就联络家长。",
startersStrengths:["他最擅长是……","同学欣赏他……","他专注起来可以……"],
startersChildVoice:["我想老师知道……","对我最重要是……","我不舒服时，希望你……"],
startersCommunication:["讲短句加图示最容易明白……","他表达需要的方式是……","给他多一点时间回应……"],
startersStrategies:["转活动前预告……","视觉时间表帮到他……","完成后具体赞赏……"],
icsTitle:"日历汇出（.ics）", icsHint:"将转衔目标日子和未完成的会议跟进到期日，汇出做日历档，本地生成、不上传。事件标题用通用说法，不写医疗／诊断细节。",
icsIncludeAlias:"事件标题包括化名", icsPreview:"汇出前预览（会入日历的就是这些）",
icsNoEvents:"暂时未有日子可汇出：填转衔目标日子，或者在会议包填跟进到期日。",
icsDownload:"下载 .ics 日历档", icsDone:"已下载日历档，跟下面教学汇入就可以",
icsHow:"怎样汇入：iPhone／iPad 用「档案」开 .ics 档选加入日历；Google 日历在电脑版设定里面选「汇入及汇出」；Outlook 在「新增行事历」选「从档案上传」。不肯定就不要汇入，日子照样在这里看到。",
icsEventTransition:"转衔准备日子", icsEventFollow:"学校会议跟进",
icsDesc:"由 SEN转衔护照汇出。详情请看回你装置里面的档案，不要将敏感内容写进日历标题。",
reviewTitle:"支援是否足够 — 检讨纪录",
reviewHint:"不评分、不排名。记下哪些支援真的有用、哪些想调整、下次想和学校谈什么，开会时慢慢讲。",
addReview:"＋ 新增检讨纪录", reviewDate:"检讨日期",
reviewWorks:"哪些支援有用", reviewWorksHint:"例如视觉时间表、预告、安静角……写下哪样帮到孩子",
reviewAdjust:"哪些想调整", reviewAdjustHint:"不是谁做错，是哪里可以再配合一点",
reviewDiscuss:"下次想谈", reviewDiscussHint:"下次见 SENCO／班主任想提出的事",
deleteReview:"删除这次检讨", noReviews:"未有检讨纪录。开学后一段时间才记也可以，不用急。",
printReviews:"列印检讨纪录", reviewPrintTitle:"支援检讨纪录（家长整理）",
copyQuestions:"复制议程和问题",
demoReviewWorks:"视觉时间表和转堂预告很帮到他，早上入课室安定很多。",
demoReviewAdjust:"小息人多时想有安静选择，不用一定要留在操场。",
demoReviewDiscuss:"下次想谈测验特别安排和主要联络人。",
searchTitle:"找回写过的内容", searchHint:"输入关键字，在这部装置里面找栏位、清单、会议、检讨和文件纪录。不上传，慢慢输入就可以。",
searchPlaceholder:"例如：耳机、视觉时间表、SENCO", searchBtn:"搜寻", searchClear:"清除",
searchNoResult:"找不到相关内容，试试其他关键字，或者检查是否选对孩子档案。",
searchResultCount:"找到 {count} 项，按一项会跳去那里。",
searchWhereProfile:"孩子简介", searchWhereChecklist:"转衔清单", searchWhereMeeting:"会议纪录",
searchWhereReview:"检讨纪录", searchWhereDoc:"文件清单",
voiceBtn:"🎤 语音填写", voiceStop:"⏹ 停下", voiceListening:"聆听中，讲完按「停下」，文字会加入栏位给你改。",
voiceUnsupported:"这个浏览器不支持语音填写，没关系，打字照样可以。",
voicePrivacy:"语音填写私隐提示：程式不储存录音；但浏览器的语音辨识预设可能将声音交由浏览器供应商的服务处理（不是本机），支援时程式会要求本机辨识。敏感内容建议打字，不要讲身份证号码等资料。",
voiceError:"语音辨识停了（可能没有开麦克风权限，或者装置不支持这种语言）。打字照样可以，不用急。",
voiceAdded:"已加入语音文字，请检查和修改。",
docCategory:"分类", docCatAssessment:"评估报告", docCatSchool:"学校文件", docCatMedical:"医疗文件",
docCatConsent:"同意书", docCatOther:"其他", docReviewDate:"到期／检讨日子（可留空）",
docLocation:"存放位置备注（可留空）", docLocationHint:"例如「家里文件夾」「云端硬碟（自己帐号）」；不要写密码",
docSearch:"搜寻文件", docFilterAll:"全部类别", docNoMatch:"这个筛选暂时没有文件，试试清除搜寻。",
docDueSoon:"快到检讨日子", docDuePast:"检讨日子已到，慢慢安排就好", docReviewOn:"检讨日子",
backupHealthTitle:"备份健康", backupNever:"未汇出过备份。换装置或者清浏览器资料前，记得先汇出，不用急，现在做也可以。",
backupRecent:"上次汇出备份：{date}。做得好，继续定期备份就安心。",
backupOld:"上次汇出备份是 {date}（超过 90 天）。有空汇出一次新备份就安心，不催促。",
demoDoc1:"评估报告（示范）", demoDoc2:"转交资料同意书（示范）", demoDocLoc:"家里文件夾（示范）",
vaultTitle:"本机文件库（原型）",
vaultHint:"家长主动选文件存入这部装置的浏览器（IndexedDB），不上传、没有帐号。只收 PDF、图片（PNG／JPG／WebP／GIF）和纯文字文件，每个文件上限 10 MB。不要当唯一副本：浏览器可能清理储存，请另外备份正本。",
vaultDemoNote:"示范档案不可以加入真文件。请先新增自己的化名档案，才加入文件。",
vaultSimpleHint:"本机文件库有 {count} 个文件（进阶模式管理）。",
vaultSimpleGo:"去进阶模式看文件库",
vaultCount:"这个档案有 {count} 个文件库文件 · 共 {size}",
vaultEmpty:"文件库暂时未有文件。选一个 PDF、图片或者文字文件加入，慢慢来。",
vaultPick:"选文件加入文件库", vaultPickHint:"PDF／PNG／JPG／WebP／GIF／TXT，每个上限 10 MB；不收 HTML、SVG、程式文件等可执行内容",
vaultLink:"连结文件清单", vaultLinkNew:"新增一笔清单纪录", vaultLinkNone:"不连结清单", vaultLinkedDoc:"已连结清单",
vaultEncrypt:"用密码加密这个文件才存入（建议敏感文件用）",
vaultPassword:"文件库密码",
vaultPasswordHint:"加密存入、开启加密文件、文件库汇出／汇入都用这个密码（最少 8 个字元）。密码只在这部装置用，不储存、不上传；忘记密码就打不开加密文件",
vaultAdd:"加入文件库", vaultAdded:"已加入文件库，只存在这部装置。",
vaultNoFile:"请先选一个文件。", vaultTooBig:"这个文件超过 10 MB 上限，未加入。请选小一点的文件，或者先压缩。",
vaultBadType:"这种文件类型不收（只收 PDF、PNG、JPG、WebP、GIF、TXT）。未加入任何文件。",
vaultUnsupported:"这个浏览器不支持本机文件库（IndexedDB）。文件清单照样可以用，文件正本请自己保管。",
vaultQuotaFail:"存不入：装置储存空间可能不够。请删走不需要的文件，或者先备份再清理。",
vaultEncryptedTag:"已加密", vaultPlainTag:"未加密",
vaultAddedOn:"加入日子", vaultPreview:"预览", vaultDownload:"下载回这个文件", vaultDelete:"删除文件",
vaultDeleteConfirm:"确定删除文件库里面的「{name}」？删除后不能还原（清单纪录会保留）。",
vaultDeleted:"已删除文件库文件。",
vaultPasswordRequired:"请输入文件库密码（最少 8 个字元）。",
vaultDecryptFail:"打不开这个加密文件：密码不对或者文件损坏。文件本身没有被改动，慢慢再试。",
vaultPreviewClose:"关闭预览", vaultTextPreview:"纯文字预览（不会执行里面的内容）",
vaultStorageTitle:"储存用量",
vaultStorageText:"这个程式已用约 {used}，浏览器配额约 {quota}（估算）。",
vaultStorageUnknown:"这个浏览器没有提供储存用量估算，不知道实际用了多少。请不要当文件库是唯一副本。",
vaultPersistYes:"持久储存：已启用，浏览器没那么容易自动清走（但清除网站资料仍然会删走）。",
vaultPersistNo:"持久储存：未启用，浏览器在磁碟紧张时可能清走文件库。可以按下面申请。",
vaultPersistUnknown:"持久储存：这个浏览器不支持查询或者申请。",
vaultPersistBtn:"申请持久储存", vaultPersistDone:"已申请持久储存，结果见上面状态。",
vaultStorageWarn:"浏览器在磁碟紧张或者你清除网站资料时，可能清走文件库。重要文件请保留正本和另外备份，不要只靠这里。",
vaultBackupTitle:"文件库汇出／汇入（加密包）",
vaultBackupHint:"上面的 JSON 备份不包文件库文件本体。要搬文件库去另一部装置，请用文件库密码加密汇出成一个包（包所有孩子档案的文件），再在新装置汇入；包里面的未加密文件都会被包一层加密。汇入上限总共 50 MB。",
vaultExportBtn:"加密汇出文件库", vaultImportBtn:"汇入文件库包",
vaultExportEmpty:"文件库未有文件，未有东西可汇出。",
vaultExportDone:"已加密汇出文件库包。请存在安全地方，记住密码。",
vaultImportOk:"已汇入 {count} 个文件库文件。",
vaultImportFail:"汇入不到文件库包：密码不对、文件损坏或者格式不对。现有文件库没有被改动。",
vaultImportTooBig:"文件库包太大（汇入上限总共 50 MB、每个文件 10 MB），未汇入。",
backupVaultNote:"留意：这里的 JSON 备份只包文字档案和清单，不包本机文件库的文件本体。文件库要另外用上面的加密汇出包备份。",
docInVault:"已存文件库",
ocrBtn:"辨认文字（OCR）", ocrTitle:"辨认文字（OCR，可选）",
ocrHint:"按「开始辨认」才会下载辨认引擎和语言数据（第一次约 {size} MB，需要网络；之后浏览器会快取语言数据）。影像全程在这部装置辨认，不会上传。引擎是开源 Tesseract.js（Apache-2.0），经 jsDelivr 下载。",
ocrLang:"辨认语言", ocrLangTc:"繁体中文＋英文", ocrLangSc:"简体中文＋英文", ocrLangEn:"英文",
ocrStart:"开始辨认", ocrCancel:"取消辨认", ocrClose:"收起",
ocrStatusEngine:"下载中辨认引擎…", ocrStatusLang:"下载中语言数据…", ocrStatusCore:"载入中辨认核心…", ocrStatusRecognizing:"辨认中文字…",
ocrDone:"辨认完成。请逐字核对才储存或者使用。",
ocrFail:"辨认不到：可能没有网络、引擎下载失败，或者图片太模糊。文件没有被改动，可以自己打字记录。",
ocrCancelled:"已取消辨认，没有储存任何文字。",
ocrReviewTitle:"待核对文字",
ocrReviewHint:"OCR 可能认错字，尤其手写、歪斜或者细字。请逐字核对、自己修改，确认对才选储存去哪里。不会自动填入医疗栏或者交接一页纸。",
ocrSaveNote:"存去文件备注", ocrSaveIndex:"存做搜寻文字", ocrCopyText:"复制文字",
ocrSavedNote:"已存去文件备注，全档案搜寻找得到。", ocrSavedIndex:"已存做搜寻文字，全档案搜寻找得到。",
ocrNoLinkedDoc:"这个文件未连结文件清单，未有备注可存。可以先存做搜寻文字，或者复制文字。",
ocrPdfNote:"PDF 可以辨认：按「辨认文字」选页数，有文字层的页直接抽文字，扫描页才做 OCR。",
ocrEmpty:"辨认不到文字。可以试试拍清楚一点、光线足一点，或者自己打字记录。",
ocrPlainWarn:"这个文件是加密存入的。储存 OCR 文字会以明文存在这部装置（不再受文件密码保护）。确定要储存？",
ocrHasText:"已存 OCR 搜寻文字", ocrNoteTag:"OCR 备注",
pdfOcrHint:"按「读取 PDF 页数」才会下载 PDF 阅读引擎 PDF.js（第一次约 1.7 MB，需要网络；开源 Apache-2.0，经 jsDelivr 下载并核实文件指纹）。PDF 全程在这部装置处理，不会上传。有文字层的页直接抽文字（快又准，不用下载 OCR 引擎）；扫描页才下载 OCR 引擎和语言数据（第一次约 {size} MB）。",
pdfLoadBtn:"读取 PDF 页数", pdfLoading:"读取中 PDF…",
pdfPages:"这份 PDF 共 {total} 页。选要处理的页数，一次最多 10 页。",
pdfFrom:"由第几页", pdfTo:"至第几页", pdfRangeBad:"页数范围不对：请选 1 至 {total} 页之间、一次最多 10 页。",
pdfPassword:"PDF 开启密码（如有）", pdfPasswordHint:"只会在这部装置用来开启这份 PDF，不储存、不上传。程式不会破解密码；不知道密码就请先在其他程式解密",
pdfPasswordNeeded:"这份 PDF 有开启密码。请在上面输入你自己的密码，再按「读取 PDF 页数」。程式不会破解密码。",
pdfPasswordWrong:"PDF 密码不对，打不开。请核对后再试，或者先在其他程式解密。",
pdfCorrupt:"这份 PDF 打不开：文件可能损坏或者不是完整 PDF。文件没有被改动，可以自己打字记录。",
pdfPageProgress:"处理中第 {page}／{total} 页…",
pdfSourceText:"文字层抽取", pdfSourceOcr:"OCR 辨认", pdfPageFail:"这页处理不到（已跳过，其他页照常）",
pdfPageHeading:"第 {page} 页 · {source}",
pdfDonePartial:"处理完成，有 {failed} 页处理不到已标示。请逐字核对才储存或者使用。",
agenda:["孩子近况和强项（家长分享）","新学校支援安排（SENCO／班主任）","沟通和感官需要怎样配合","转交文件和同意书进度","跟进事项和下次联络时间"],
questions:["哪位是主要联络人（SENCO／班主任）？","有没有学生支援摘要／个别学习计划？何时检讨？","测验考试有没有特别安排？怎样申请？","孩子不舒服或者情绪不好时，学校会怎样做、怎样联络家长？","家长可以用什么方式和学校保持联络？"],
checkPrimary:["更新交接一页纸（强项、沟通、感官、策略）","和幼稚园老师谈转交资料同意书","准备评估／治疗报告副本清单","参观小学，拍照给孩子预习环境","和小学 SENCO／班主任约见面","练习新上学路线和校车安排","准备安慰物／耳机等安心用品","开学后两星期跟进孩子适应"],
checkSecondary:["更新交接一页纸，给多位科任老师看","向小学查询转交 SEN 资料家长同意书（升中适用）","确认中一入学前测验特别安排（如适用）","准备学生支援摘要／IEP 副本清单","和中学 SENCO 约见面，谈支援安排","参观中学，熟悉课室、洗手间、安静地方","练习乘车路线和时间管理","谈好测验考试特别安排申请","开学后一个月检讨支援是否足够"],
checkTransfer:["更新交接一页纸","向原校查询转交资料同意书（转校适用）","列出要交的文件清单，保留自己副本","和新学校 SENCO／班主任约见面","参观新学校，预习环境和路线","和孩子谈转校感受，给时间适应","开学后两星期跟进"]
},
en: {
skip:"Skip to main content", appName:"Transition Passport HK", language:"Language", mode:"Mode",
modeSimple:"Simple mode", modeAdvanced:"Advanced mode",
updateAvailable:"A new version is available. Refresh to update. Your records stay on this device and are not affected.",
updateNow:"Update now", updateLater:"Later (7 days)",
heroPill:"Parent-held · Pseudonym · This device only", heroTitle:"No need to start from scratch every time",
heroText:"Write down your child's strengths, communication style and what support works — once. For Primary 1, Secondary 1, a school transfer or a SENCO meeting, hand over one page. Take your time.",
privacyNote:"Privacy: everything is stored only in this device's browser (text records and the on-device document vault). No upload, no account, no ads, no external AI. Use a pseudonym; never enter an ID number.",
goOnePage:"View handover one-pager", goChecklist:"Transition checklist", readAloud:"Read this page aloud", stopRead:"Stop reading",
profiles:"Child profiles (pseudonyms)", profilesHint:"One profile per child. The demo profile is fictional and can be deleted any time.",
addProfile:"+ New profile", deleteProfile:"Delete current profile", demoTag:" (demo, fictional)",
newAlias:"New profile (pseudonym)", savedAt:"Auto-saved on this device",
profileTitle:"About your child (strengths first)", alias:"Pseudonym", aliasHint:"e.g. “Ming (pseudonym)” — no real name needed",
stage:"Current stage", stageK:"Kindergarten", stageP:"Primary", stageS:"Secondary", stageO:"Other",
schoolNow:"Current school / centre (optional)", schoolNext:"Next school / centre (optional)",
strengths:"Strengths and bright spots", strengthsHint:"Start with what shines: memory, drawing, helping others, a focused interest…",
likes:"Likes and things that bring calm",
communication:"Communication", communicationHint:"How they express needs, how instructions are easiest to understand, picture cards / sign / aids",
sensory:"Sensory needs", sensoryHint:"Sound, light, crowds, touch, and transitions between activities",
strategies:"Support strategies that work", strategiesHint:"What genuinely helps: advance warning, visual timetable, quiet corner, rewards…",
tricky:"How to help on hard moments", trickyHint:"Not a label — practical tips for a new teacher: early signs, calming steps, what to avoid",
medical:"Medical / emergency notes (parent-entered)", medicalHint:"Only what you choose to share with the school. This is not medical advice; seek help immediately in an emergency",
parentNote:"A note from the parent", autosave:"Typing auto-saves on this device. No save button needed.",
transitionTitle:"Transition checklist", transitionHint:"Pick the transition type and go item by item. Unfinished is fine — no marks lost, no rushing.",
transitionType:"Transition type", transPrimary:"To Primary 1 (kindergarten → primary)", transSecondary:"To Secondary 1 (P6 → S1)", transTransfer:"School transfer",
progressDone:"{done} of {total} done — steady is fine",
consentNote:"Note: schools usually need parental consent to transfer SEN information. Ask the current school about the Education Bureau parental consent form for transfer of SEN student information. Signing is your choice.",
meetingTitle:"SENCO meeting pack", meetingHint:"Prepare an agenda and questions before the meeting; record decisions and follow-ups after. No need to write everything at once.",
agendaTemplate:"Suggested agenda", questionTemplate:"Questions you can ask", meetingRecords:"Meeting records",
addMeeting:"+ New meeting record", meetingDate:"Date", meetingWho:"Attendees (job titles are enough)",
meetingNotes:"Decisions and agreements", meetingFollow:"Follow-ups (who, by when)", deleteMeeting:"Delete this record",
noMeetings:"No meeting records yet. You can add one after the meeting.",
onePageTitle:"Handover one-pager", onePageHint:"Helps a new teacher or SENCO get to know your child quickly. Before printing or saving as PDF, check the content is right to share.",
print:"Print / Save PDF", copyText:"Copy text", copied:"Copied — you can paste it to the school",
copyFail:"Copy failed. Please use Print / Save PDF", hideMedical:"Hide medical / emergency notes when printing",
onePageOf:"Transition handover one-pager", emptyField:"(not filled in yet)", generatedBy:"Prepared by the parent with Transition Passport HK · pseudonym profile",
docsTitle:"Document list", docsHint:"Names, categories and status. File copies can also be kept in the on-device document vault below (this device only, never uploaded). Keep original assessment reports safe yourself.",
docName:"Document name", docStatus:"Status", docHave:"Have it", docRequested:"Requested / waiting", docGiven:"Given to school",
addDoc:"+ Add to list", deleteDoc:"Delete", noDocs:"No documents recorded yet.",
docNameRequired:"Please enter a document name first",
backupTitle:"Backup and restore",
exportWarn:"An exported file contains what you wrote. Keep it somewhere safe and do not share it casually. The masked version removes medical / emergency notes and OCR notes.",
maskExport:"Masked export (remove medical / emergency notes)", exportBtn:"Export backup JSON", importBtn:"Import backup",
backupHint:"Export before changing phone or tablet. Importing replaces all current profiles, so please confirm first.",
importOk:"Import complete", importFail:"Import failed: file format not recognised. Existing profiles were not changed",
importConfirm:"Importing will replace all current profiles. Continue?",
settings:"Settings and accessibility", fontSize:"Text size", fontNormal:"Standard", fontLarge:"Large", fontXLarge:"Extra large",
contrast:"High contrast", reduceMotion:"Reduce motion", wipe:"Erase all profiles on this device",
wipeConfirm:"Erase all profiles on this device, including files in the document vault? This cannot be undone (exported backups are not affected).",
wiped:"Erased. You can start again",
aboutTitle:"About",
aboutText:"SEN轉銜護照 Transition Passport HK v1.6.0. Free, no ads, MIT open source, for anyone to use. No AI key needed and every local feature works; for privacy this app connects to no external AI.",
disclaimer:"This tool helps parents organise their own records. It does not replace the school's Summary of Support for Student, Individual Education Plan (IEP), or professional assessment. Follow doctor and school guidance for medical and emergency arrangements.",
edbLink:"Education Bureau common forms (Summary of Support, IEP, transfer consent forms)",
footer:"Free · No ads · MIT open source · This device only",
navHome:"Profile", navTransition:"Transition", navOnePage:"One-pager", navMeeting:"Meetings", navDocs:"Documents", navSettings:"Settings",
confirmYes:"Confirm", confirmNo:"Cancel",
deleteProfileConfirm:"Delete the current profile? This cannot be undone.",
lastProfile:"Keep at least one profile; you can edit it and reuse it.",
demoStrengths:"Great memory; loves drawing maps and building blocks. Friendly with classmates and happily helps hand out homework.",
demoLikes:"A quiet corner, train picture books, knowing what comes next.",
demoComm:"Short sentences with picture cards work best; when anxious, points to a card to express needs.",
demoSensory:"Startled by sudden loud sounds; needs headphones or a short break in crowded places.",
demoStrategies:"Visual timetable, a 2-minute warning before transitions, specific praise right after finishing.",
childVoice:"In my child's own words", childVoiceHint:"What matters to me, what I want my teacher to know. If writing is hard, a parent can note it down and say so",
goodDay:"What a good day looks like", goodDayHint:"Signs things are going well, and the arrangements that help them shine",
hardDay:"How to help on a hard day", hardDayHint:"What to do first, which demands to ease, and when to contact the parent",
starterHint:"Dashed buttons are sentence starters. Tap to add one to the field and edit it — they never replace your judgement.",
transitionDate:"Transition target date (optional)", transitionDateHint:"For example, the first school day. Shown only on this device; no push notifications, no rushing",
countdownFuture:"{days} days to the target date. Preparing item by item is enough.",
countdownToday:"Today is the target date. Wishing you a smooth start — take it gently.",
countdownPast:"The target date was {days} days ago. You could review whether support is enough, or set a new date.",
meetingFollowDate:"Follow-up due date", followDone:"Follow-up done",
followWaiting:"Follow-up pending", followDueSoon:"Follow-up due soon", followCompleted:"Follow-up done — rest well",
backupPassword:"Backup password (for encrypted export / import)",
backupPasswordHint:"Used only on this device to encrypt. Never stored or uploaded. If you forget it, the encrypted backup cannot be opened, so keep it safe",
exportEncryptedBtn:"Export encrypted backup", passwordRequired:"Please enter a backup password (at least 8 characters)",
decryptFail:"Could not open the encrypted backup: wrong password or damaged file. Existing profiles were not changed",
cryptoUnsupported:"This browser does not support encrypted export. Please use the plain export and keep it somewhere safe",
demoChildVoice:"I want my teacher to know: I love drawing maps. Tell me what happens next before we change lessons and I will feel much calmer.",
demoGoodDay:"After a good sleep and knowing the routine in advance, they put their hand up and help classmates.",
demoHardDay:"On tired or noisy days, offer headphones and the quiet corner first and ease instant-answer demands; contact the parent if discomfort continues.",
startersStrengths:["They are really good at…","Classmates appreciate them for…","When focused, they can…"],
startersChildVoice:["I want my teacher to know…","What matters most to me is…","When I feel unwell, I hope you will…"],
startersCommunication:["Short sentences with visuals are easiest to understand…","They express needs by…","Give them extra time to respond…"],
startersStrategies:["Warn before changing activities…","A visual timetable helps by…","Specific praise after finishing…"],
icsTitle:"Calendar export (.ics)", icsHint:"Export the transition target date and unfinished meeting follow-up due dates as a calendar file, generated locally with no upload. Event titles stay generic and never include medical or diagnosis details.",
icsIncludeAlias:"Include the pseudonym in event titles", icsPreview:"Preview before export (exactly what goes into the calendar)",
icsNoEvents:"No dates to export yet: set a transition target date, or add a follow-up due date in the meeting pack.",
icsDownload:"Download .ics calendar file", icsDone:"Calendar file downloaded — follow the steps below to import it",
icsHow:"How to import: on iPhone/iPad, open the .ics file in Files and add it to Calendar; in Google Calendar on a computer, use Settings > Import & export; in Outlook, use Add calendar > Upload from file. If unsure, skip importing — the dates still show here.",
icsEventTransition:"Transition preparation day", icsEventFollow:"School meeting follow-up",
icsDesc:"Exported from Transition Passport HK. See the record on your device for details; do not put sensitive content in calendar titles.",
reviewTitle:"Is the support enough? — review notes",
reviewHint:"No scores, no ranking. Note which support genuinely helps, what you would like adjusted, and what to raise next time, then talk it through at the meeting.",
addReview:"+ New review note", reviewDate:"Review date",
reviewWorks:"Support that helps", reviewWorksHint:"For example the visual timetable, advance warnings, the quiet corner — note what helps your child",
reviewAdjust:"What to adjust", reviewAdjustHint:"Not about anyone doing wrong — where a little more matching would help",
reviewDiscuss:"To raise next time", reviewDiscussHint:"Things to bring up with the SENCO / class teacher next time",
deleteReview:"Delete this review note", noReviews:"No review notes yet. Adding one a while after term starts is fine — no rush.",
printReviews:"Print review notes", reviewPrintTitle:"Support review notes (prepared by the parent)",
copyQuestions:"Copy agenda and questions",
demoReviewWorks:"The visual timetable and transition warnings help a lot; mornings in the classroom are much calmer.",
demoReviewAdjust:"A quiet option at busy recess would help, instead of always staying in the playground.",
demoReviewDiscuss:"Next time: test special arrangements and the main contact person.",
searchTitle:"Find what you wrote", searchHint:"Type a keyword to search fields, checklists, meetings, reviews and document records on this device. Nothing is uploaded.",
searchPlaceholder:"e.g. headphones, visual timetable, SENCO", searchBtn:"Search", searchClear:"Clear",
searchNoResult:"Nothing matched. Try another keyword, or check the right child profile is selected.",
searchResultCount:"{count} match(es) found. Tap one to jump there.",
searchWhereProfile:"About your child", searchWhereChecklist:"Transition checklist", searchWhereMeeting:"Meeting records",
searchWhereReview:"Review notes", searchWhereDoc:"Document list",
voiceBtn:"🎤 Voice typing", voiceStop:"⏹ Stop", voiceListening:"Listening… tap Stop when done. The text is added to the field for you to edit.",
voiceUnsupported:"This browser does not support voice typing. Typing works just as well.",
voicePrivacy:"Voice typing privacy: this app does not store recordings, but browser speech recognition may by default send audio to the browser vendor's service (not on-device). Where supported, the app requests on-device recognition. Type sensitive content instead, and never say ID numbers.",
voiceError:"Voice recognition stopped (microphone permission may be off, or this language may not be supported). Typing works fine — no rush.",
voiceAdded:"Voice text added. Please check and edit it.",
docCategory:"Category", docCatAssessment:"Assessment report", docCatSchool:"School document", docCatMedical:"Medical document",
docCatConsent:"Consent form", docCatOther:"Other", docReviewDate:"Expiry / review date (optional)",
docLocation:"Where it is kept (optional)", docLocationHint:"e.g. “folder at home”, “my own cloud drive”. Never write a password here",
docSearch:"Search documents", docFilterAll:"All categories", docNoMatch:"No documents match this filter. Try clearing the search.",
docDueSoon:"Review date coming up", docDuePast:"Review date has arrived — arrange it gently", docReviewOn:"Review date",
backupHealthTitle:"Backup health", backupNever:"No backup exported yet. Export one before changing device or clearing browser data — no rush, now is fine too.",
backupRecent:"Last backup exported: {date}. Well done — regular backups keep things safe.",
backupOld:"Last backup was exported on {date} (over 90 days ago). Export a fresh one when you have a moment — no rushing.",
demoDoc1:"Assessment report (demo)", demoDoc2:"Information-transfer consent form (demo)", demoDocLoc:"Folder at home (demo)",
vaultTitle:"On-device document vault (prototype)",
vaultHint:"Files you choose are stored in this device's browser (IndexedDB) — never uploaded, no account. PDF, images (PNG/JPG/WebP/GIF) and plain text only, up to 10 MB per file. Do not treat this as your only copy: the browser may clear storage, so keep originals backed up elsewhere.",
vaultDemoNote:"Real documents cannot be added to the demo profile. Create your own pseudonym profile first.",
vaultSimpleHint:"The document vault holds {count} file(s) (managed in Advanced mode).",
vaultSimpleGo:"Open the vault in Advanced mode",
vaultCount:"{count} vault file(s) for this profile · {size} in total",
vaultEmpty:"The vault is empty for now. Add a PDF, image or text file whenever you are ready.",
vaultPick:"Choose a file for the vault", vaultPickHint:"PDF / PNG / JPG / WebP / GIF / TXT, up to 10 MB each. HTML, SVG and program files are not accepted",
vaultLink:"Link to document list", vaultLinkNew:"Add a new list entry", vaultLinkNone:"Do not link", vaultLinkedDoc:"Linked to list",
vaultEncrypt:"Encrypt this file with a password before storing (recommended for sensitive files)",
vaultPassword:"Vault password",
vaultPasswordHint:"Used for encrypted storing, opening encrypted files, and vault export/import (at least 8 characters). Used only on this device, never stored or uploaded. If you forget it, encrypted files cannot be opened",
vaultAdd:"Add to vault", vaultAdded:"Added to the vault on this device only.",
vaultNoFile:"Please choose a file first.", vaultTooBig:"That file is over the 10 MB limit and was not added. Choose a smaller file, or compress it first.",
vaultBadType:"That file type is not accepted (PDF, PNG, JPG, WebP, GIF, TXT only). Nothing was added.",
vaultUnsupported:"This browser does not support the on-device vault (IndexedDB). The document list still works; keep originals safe yourself.",
vaultQuotaFail:"Could not store the file: device storage may be full. Delete files you no longer need, or back up and clear space first.",
vaultEncryptedTag:"Encrypted", vaultPlainTag:"Not encrypted",
vaultAddedOn:"Added", vaultPreview:"Preview", vaultDownload:"Download this file", vaultDelete:"Delete file",
vaultDeleteConfirm:"Delete “{name}” from the vault? This cannot be undone (the list entry is kept).",
vaultDeleted:"Vault file deleted.",
vaultPasswordRequired:"Please enter the vault password (at least 8 characters).",
vaultDecryptFail:"Could not open this encrypted file: wrong password or damaged file. The file itself was not changed — take your time and try again.",
vaultPreviewClose:"Close preview", vaultTextPreview:"Plain-text preview (contents are never executed)",
vaultStorageTitle:"Storage use",
vaultStorageText:"This app is using about {used} of an estimated {quota} browser quota.",
vaultStorageUnknown:"This browser does not provide a storage estimate, so actual use is unknown. Do not treat the vault as your only copy.",
vaultPersistYes:"Persistent storage: on, so the browser is less likely to clear it automatically (clearing site data still deletes it).",
vaultPersistNo:"Persistent storage: off, so the browser may clear the vault when disk space is tight. You can request it below.",
vaultPersistUnknown:"Persistent storage: this browser does not support checking or requesting it.",
vaultPersistBtn:"Request persistent storage", vaultPersistDone:"Persistent storage requested — see the status above.",
vaultStorageWarn:"The browser may clear the vault when disk space is tight or when you clear site data. Keep originals and a separate backup of important documents.",
vaultBackupTitle:"Vault export / import (encrypted package)",
vaultBackupHint:"The JSON backup above does not include vault file contents. To move the vault to another device, export it as one encrypted package (all child profiles) with the vault password and import it there; unencrypted files inside are wrapped in encryption too. Import limit: 50 MB in total.",
vaultExportBtn:"Export vault (encrypted)", vaultImportBtn:"Import vault package",
vaultExportEmpty:"The vault is empty, so there is nothing to export yet.",
vaultExportDone:"Encrypted vault package exported. Keep it somewhere safe and remember the password.",
vaultImportOk:"Imported {count} vault file(s).",
vaultImportFail:"Could not import the vault package: wrong password, damaged file, or unrecognised format. Your existing vault was not changed.",
vaultImportTooBig:"That vault package is too large (50 MB total, 10 MB per file) and was not imported.",
backupVaultNote:"Note: this JSON backup covers text records and lists only, not vault file contents. Back up the vault separately with the encrypted export above.",
docInVault:"In vault",
ocrBtn:"Recognise text (OCR)", ocrTitle:"Recognise text (OCR, optional)",
ocrHint:"The recognition engine and language data download only when you press Start (about {size} MB the first time, needs network; language data is then cached by the browser). The image is recognised entirely on this device and is never uploaded. The engine is open-source Tesseract.js (Apache-2.0), downloaded via jsDelivr.",
ocrLang:"Recognition language", ocrLangTc:"Traditional Chinese + English", ocrLangSc:"Simplified Chinese + English", ocrLangEn:"English",
ocrStart:"Start recognition", ocrCancel:"Cancel", ocrClose:"Hide",
ocrStatusEngine:"Downloading recognition engine…", ocrStatusLang:"Downloading language data…", ocrStatusCore:"Loading recognition core…", ocrStatusRecognizing:"Recognising text…",
ocrDone:"Recognition finished. Please check every character before saving or using it.",
ocrFail:"Recognition did not work: there may be no network, the engine download may have failed, or the image may be too blurry. The file was not changed; you can type notes yourself.",
ocrCancelled:"Recognition cancelled. No text was saved.",
ocrReviewTitle:"Text to check",
ocrReviewHint:"OCR can misread characters, especially handwriting, skewed scans or small print. Check and edit it yourself, then choose where to save it. It is never filled into medical fields or the handover one-pager automatically.",
ocrSaveNote:"Save to document note", ocrSaveIndex:"Save as searchable text", ocrCopyText:"Copy text",
ocrSavedNote:"Saved to the document note; whole-profile search can find it.", ocrSavedIndex:"Saved as searchable text; whole-profile search can find it.",
ocrNoLinkedDoc:"This file is not linked to a document-list entry, so there is no note to save to. Save it as searchable text, or copy the text instead.",
ocrPdfNote:"PDFs can be recognised: press Recognise text, choose pages — pages with a text layer are extracted directly, scanned pages go through OCR.",
ocrEmpty:"No text was recognised. Try a clearer photo with better light, or type notes yourself.",
ocrPlainWarn:"This file is stored encrypted. Saving OCR text stores it in plain text on this device (no longer protected by the file password). Save anyway?",
ocrHasText:"OCR text saved", ocrNoteTag:"OCR note",
pdfOcrHint:"Press \"Read PDF pages\" to download the PDF.js reader engine (about 1.7 MB the first time, needs network; open source, Apache-2.0, via jsDelivr with file fingerprints verified). The PDF is processed entirely on this device and never uploaded. Pages with a text layer are extracted directly (fast and accurate, no OCR download); only scanned pages download the OCR engine and language data (about {size} MB the first time).",
pdfLoadBtn:"Read PDF pages", pdfLoading:"Reading the PDF…",
pdfPages:"This PDF has {total} page(s). Choose which pages to process, up to 10 at a time.",
pdfFrom:"From page", pdfTo:"To page", pdfRangeBad:"That page range does not work: choose pages within 1 to {total}, up to 10 at a time.",
pdfPassword:"PDF open password (if any)", pdfPasswordHint:"Used only on this device to open this PDF; never stored or uploaded. This app does not crack passwords — if you do not know it, decrypt the PDF in another app first",
pdfPasswordNeeded:"This PDF has an open password. Enter your own password above, then press \"Read PDF pages\" again. This app does not crack passwords.",
pdfPasswordWrong:"That PDF password did not open it. Check it and try again, or decrypt the PDF in another app first.",
pdfCorrupt:"This PDF could not be opened: the file may be damaged or incomplete. The file was not changed; you can type notes yourself.",
pdfPageProgress:"Processing page {page} of {total}…",
pdfSourceText:"text layer", pdfSourceOcr:"OCR", pdfPageFail:"This page could not be processed (skipped; other pages continued)",
pdfPageHeading:"Page {page} · {source}",
pdfDonePartial:"Finished, with {failed} page(s) marked as not processed. Please check every character before saving or using it.",
agenda:["How your child is doing and their strengths (parent shares)","Support arrangements at the new school (SENCO / class teacher)","Matching communication and sensory needs","Documents and consent forms progress","Follow-ups and next contact time"],
questions:["Who is the main contact (SENCO / class teacher)?","Is there a Summary of Support / Individual Education Plan? When is it reviewed?","Are there special arrangements for tests and exams? How do we apply?","If my child is unwell or distressed, what will the school do and how will they contact me?","How can parents stay in touch with the school?"],
checkPrimary:["Update the handover one-pager (strengths, communication, sensory, strategies)","Talk to the kindergarten about the information-transfer consent form","List copies of assessment / therapy reports","Visit the primary school and take photos to preview the environment","Book a meeting with the primary SENCO / class teacher","Practise the new school route and school-bus arrangement","Prepare comfort items / headphones","Follow up on settling in after two weeks"],
checkSecondary:["Update the one-pager for several subject teachers","Ask the primary school about the SEN information-transfer parental consent form (for S1)","Confirm special arrangements for the Pre-S1 Attainment Test, if applicable","List copies of the Summary of Support / IEP","Book a meeting with the secondary SENCO about support","Visit the secondary school: classrooms, toilets, quiet places","Practise the travel route and time management","Agree how to apply for test/exam special arrangements","Review whether support is enough after one month"],
checkTransfer:["Update the handover one-pager","Ask the current school about the transfer consent form","List documents to hand over; keep your own copies","Book a meeting with the new SENCO / class teacher","Visit the new school and preview the environment and route","Talk with your child about the move and allow time to adjust","Follow up after two weeks"]
}};

const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

function demoProfile(lang){
const t = I18N[lang] || I18N.tc;
return { id: uid(), demo:true, alias:"小朗" + t.demoTag, stage:"primary",
schoolNow:"", schoolNext:"", strengths:t.demoStrengths, likes:t.demoLikes,
communication:t.demoComm, sensory:t.demoSensory, strategies:t.demoStrategies,
childVoice:t.demoChildVoice, goodDay:t.demoGoodDay, hardDay:t.demoHardDay,
tricky:"", medical:"", parentNote:"", transitionType:"secondary", transitionDate:"",
checklist:{}, meetings:[], documents:[{name:t.demoDoc1,status:"have",category:"assessment",reviewDate:"",location:t.demoDocLoc},{name:t.demoDoc2,status:"requested",category:"consent",reviewDate:"",location:""}],
reviews:[{date:"", works:t.demoReviewWorks, adjust:t.demoReviewAdjust, discuss:t.demoReviewDiscuss}]};
}
function blankProfile(lang){
const t = I18N[lang] || I18N.tc;
return { id: uid(), demo:false, alias:t.newAlias, stage:"primary", schoolNow:"", schoolNext:"",
strengths:"", childVoice:"", likes:"", communication:"", sensory:"", strategies:"", tricky:"", goodDay:"", hardDay:"",
medical:"", parentNote:"", transitionType:"primary", transitionDate:"", checklist:{}, meetings:[], documents:[], reviews:[]};
}
function defaultState(){
return { lang:"tc", mode:"simple", font:"normal", contrast:false, motion:false,
profiles:[demoProfile("tc")], activeId:null, hideMedical:false, updateSnooze:0, lastExportAt:0};
}
let state = load();
if (!state.activeId ||!state.profiles.some(p=>p.id===state.activeId)) state.activeId = state.profiles[0].id;

function normalizeProfile(p){
["childVoice","goodDay","hardDay","transitionDate"].forEach(k=>{ if(typeof p[k]!=="string") p[k]="";});
p.checklist=p.checklist||{}; p.meetings=p.meetings||[]; p.documents=p.documents||[]; p.reviews=p.reviews||[];
p.documents.forEach(d=>{ if(!d.id) d.id=uid(); d.category=d.category||"other"; d.reviewDate=d.reviewDate||""; d.location=d.location||""; d.ocrNote=d.ocrNote||"";});
return p;
}
function load(){
try{
const raw = localStorage.getItem(STORE_KEY);
if (!raw) return defaultState();
const s = JSON.parse(raw);
if (!s ||!Array.isArray(s.profiles) ||!s.profiles.length) return defaultState();
s.profiles.forEach(normalizeProfile);
return Object.assign(defaultState(), s);
}catch(e){ return defaultState();}
}
function save(){
try{ localStorage.setItem(STORE_KEY, JSON.stringify(state));}catch(e){}
const el = $("#savedAt"); if (el) el.textContent = t().savedAt + " · " + new Date().toLocaleTimeString();
}
function t(){ return I18N[state.lang] || I18N.tc;}
function profile(){ return state.profiles.find(p=>p.id===state.activeId) || state.profiles[0];}
function esc(s){ return String(s??"").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

let toastTimer = null;
function toast(msg){
const el = $("#toast"); el.textContent = msg; el.classList.remove("hidden");
clearTimeout(toastTimer); toastTimer = setTimeout(()=>el.classList.add("hidden"), 3200);
}
let confirmCb = null;
function askConfirm(msg, cb){
$("#confirmText").textContent = msg; confirmCb = cb;
const d = $("#confirmDlg");
if (typeof d.showModal === "function") d.showModal(); else if (window.confirm(msg)) cb();
}
$("#confirmYes").addEventListener("click", ()=>{ $("#confirmDlg").close(); if (confirmCb) confirmCb(); confirmCb=null;});
$("#confirmNo").addEventListener("click", ()=>{ $("#confirmDlg").close(); confirmCb=null;});

function applyI18n(){
const dict = t();
document.documentElement.lang = state.lang==="en"? "en": state.lang==="sc"? "zh-Hans": "zh-Hant-HK";
document.title = dict.appName + " Transition Passport HK";
$$("[data-i18n]").forEach(el=>{ const k = el.dataset.i18n; if (typeof dict[k]==="string") el.textContent = dict[k];});
$("#langSel").value = state.lang; $("#modeSel").value = state.mode;
$("#verLabel").textContent = "v" + APP_VERSION;
const gs=$("#globalSearch"); if(gs) gs.placeholder = dict.searchPlaceholder||"";
}
function applyPrefs(){
document.body.classList.toggle("large", state.font==="large");
document.body.classList.toggle("xlarge", state.font==="xlarge");
document.body.classList.toggle("contrast",!!state.contrast);
document.body.classList.toggle("reduce-motion",!!state.motion);
$("#fontSel").value = state.font; $("#contrastChk").checked =!!state.contrast; $("#motionChk").checked =!!state.motion;
const adv = state.mode==="advanced";
$$(".adv-only").forEach(el=>el.classList.toggle("hidden",!adv));
$$(".simple-only").forEach(el=>el.classList.toggle("hidden",adv));
if (!adv && ["meeting","docs"].includes(currentSection)) showSection("home");
}

let currentSection = "home";
function showSection(name){
currentSection = name;
["home","transition","meeting","onepage","docs","settings"].forEach(s=>{
$("#sec-"+s).classList.toggle("hidden", s!==name);
});
$$("nav.tabs button").forEach(b=>{
if (b.dataset.nav===name) b.setAttribute("aria-current","page"); else b.removeAttribute("aria-current");
});
if (name==="onepage") renderOnePage();
if (name==="transition"){ renderChecklist(); renderIcsPreview();}
if (name==="meeting"){ renderMeetings(); renderReviews();}
if (name==="docs"){ renderDocs(); renderVault();}
window.scrollTo({top:0});
}
$$("nav.tabs button").forEach(b=>b.addEventListener("click", ()=>showSection(b.dataset.nav)));
$$("[data-goto]").forEach(b=>b.addEventListener("click", ()=>showSection(b.dataset.goto)));

function renderProfiles(){
const wrap = $("#profileChips"); wrap.innerHTML = "";
state.profiles.forEach(p=>{
const b = document.createElement("button");
b.className = "chip"; b.type = "button";
b.textContent = p.alias || t().newAlias;
b.setAttribute("aria-pressed", String(p.id===state.activeId));
b.addEventListener("click", ()=>{ state.activeId = p.id; save(); renderAll();});
wrap.appendChild(b);
});
}
function renderForm(){
const p = profile();
$$("#profileForm [data-field]").forEach(el=>{ el.value = p[el.dataset.field]?? "";});
$("#transType").value = p.transitionType || "primary";
$("#transitionDate").value = p.transitionDate || "";
$("#hideMedical").checked =!!state.hideMedical;
}
$$("#profileForm [data-field]").forEach(el=>{
el.addEventListener("input", ()=>{
profile()[el.dataset.field] = el.value; save();
if (el.dataset.field==="alias") renderProfiles();
});
});
$("#addProfile").addEventListener("click", ()=>{
const p = blankProfile(state.lang);
state.profiles.push(p); state.activeId = p.id; save(); renderAll();
$("#f-alias").focus(); $("#f-alias").select();
});
$("#deleteProfile").addEventListener("click", ()=>{
if (state.profiles.length<=1){ toast(t().lastProfile); return;}
askConfirm(t().deleteProfileConfirm, ()=>{
vaultDeleteProfile(state.activeId);
state.profiles = state.profiles.filter(p=>p.id!==state.activeId);
state.activeId = state.profiles[0].id; save(); renderAll();
});
});

function renderStarters(){
const map={strengths:"startersStrengths",childVoice:"startersChildVoice",communication:"startersCommunication",strategies:"startersStrategies"};
$$("[data-starters]").forEach(wrap=>{
const field=wrap.dataset.starters; wrap.innerHTML="";
(t()[map[field]]||[]).forEach(sentence=>{
const b=document.createElement("button"); b.type="button"; b.className="starter"; b.textContent=sentence;
b.addEventListener("click",()=>{
const el=$("#f-"+field); if(!el) return;
el.value=(el.value? el.value.replace(/\s+$/,"")+"\n":"")+sentence;
profile()[field]=el.value; save(); el.focus();
});
wrap.appendChild(b);
});
});
}
function checklistItems(){
const type = profile().transitionType || "primary";
return t()["check" + type[0].toUpperCase() + type.slice(1)] || t().checkPrimary;
}
function renderChecklist(){
const p = profile(); const items = checklistItems();
const wrap = $("#checklist"); wrap.innerHTML = "";
let done = 0;
items.forEach((label, i)=>{
const key = (p.transitionType||"primary") + ":" + i;
const row = document.createElement("div"); row.className = "check";
const id = "chk-" + i;
row.innerHTML = `<input type="checkbox" id="${id}" ${p.checklist[key]?"checked":""}><label for="${id}">${esc(label)}</label>`;
if (p.checklist[key]) done++;
row.querySelector("input").addEventListener("change", e=>{
p.checklist[key] = e.target.checked; save(); renderChecklist();
});
wrap.appendChild(row);
});
$("#progressText").textContent = t().progressDone.replace("{done}", done).replace("{total}", items.length);
$("#progressBar").value = items.length? Math.round(done/items.length*100): 0;
const cd=$("#countdownText");
if(p.transitionDate){
const today=new Date(); today.setHours(0,0,0,0);
const target=new Date(p.transitionDate+"T00:00:00");
const days=Math.round((target-today)/86400000);
cd.textContent = days>0? t().countdownFuture.replace("{days}",days)
: days===0? t().countdownToday
: t().countdownPast.replace("{days}",Math.abs(days));
}else cd.textContent="";
}
$("#transitionDate").addEventListener("change", e=>{
profile().transitionDate=e.target.value; save(); renderChecklist(); renderIcsPreview();
});
$("#transType").addEventListener("change", e=>{
profile().transitionType = e.target.value; save(); renderChecklist();
});

function renderMeetings(){
const dict = t();
$("#agendaList").innerHTML = dict.agenda.map(x=>`<li>${esc(x)}</li>`).join("");
$("#questionList").innerHTML = dict.questions.map(x=>`<li>${esc(x)}</li>`).join("");
const p = profile(); const wrap = $("#meetingList"); wrap.innerHTML = "";
if (!p.meetings.length){ wrap.innerHTML = `<p class="muted">${esc(dict.noMeetings)}</p>`; return;}
p.meetings.forEach((m, idx)=>{
const card = document.createElement("div"); card.className = "card";
card.innerHTML = `
<label>${esc(dict.meetingDate)}<input type="date" data-m="date" value="${esc(m.date||"")}"></label>
<label>${esc(dict.meetingWho)}<input type="text" data-m="who" value="${esc(m.who||"")}"></label>
<label>${esc(dict.meetingNotes)}<textarea data-m="notes">${esc(m.notes||"")}</textarea></label>
<label>${esc(dict.meetingFollow)}<textarea data-m="follow">${esc(m.follow||"")}</textarea></label>
<label>${esc(dict.meetingFollowDate)}<input type="date" data-m="followDate" value="${esc(m.followDate||"")}"></label>
<label class="check" style="border:0"><input type="checkbox" data-m-done ${m.followDone?"checked":""}><span>${esc(dict.followDone)}</span></label>
<p><span class="pill ${(!m.followDone&&m.followDate&&m.followDate<=new Date(Date.now()+7*86400000).toISOString().slice(0,10))?"due":""}">${esc(m.followDone?dict.followCompleted:(m.followDate&&m.followDate<=new Date(Date.now()+7*86400000).toISOString().slice(0,10)?dict.followDueSoon:dict.followWaiting))}</span></p>
<div class="btnrow"><button type="button" class="btn warn" data-del>${esc(dict.deleteMeeting)}</button></div>`;
card.querySelectorAll("[data-m]").forEach(el=>el.addEventListener("input", ()=>{ m[el.dataset.m]=el.value; save(); if(el.dataset.m==="followDate"){ renderMeetings(); renderIcsPreview();}}));
const doneBox=card.querySelector("[data-m-done]");
if(doneBox) doneBox.addEventListener("change", ()=>{ m.followDone=doneBox.checked; save(); renderMeetings(); renderIcsPreview();});
card.querySelector("[data-del]").addEventListener("click", ()=>{
p.meetings.splice(idx,1); save(); renderMeetings(); renderIcsPreview();
});
wrap.appendChild(card);
});
}
$("#addMeeting").addEventListener("click", ()=>{
profile().meetings.unshift({date:new Date().toISOString().slice(0,10), who:"SENCO", notes:"", follow:"", followDate:"", followDone:false});
save(); renderMeetings();
});

function onePageSections(){
const dict = t(); const p = profile();
const rows = [
[dict.strengths, p.strengths], [dict.childVoice, p.childVoice], [dict.likes, p.likes],
[dict.communication, p.communication], [dict.sensory, p.sensory],
[dict.strategies, p.strategies], [dict.goodDay, p.goodDay],
[dict.hardDay, p.hardDay], [dict.tricky, p.tricky]
];
if (!state.hideMedical && p.medical) rows.push([dict.medical, p.medical]);
if (p.parentNote) rows.push([dict.parentNote, p.parentNote]);
return rows;
}
function renderOnePage(){
const dict = t(); const p = profile();
const stageLabel = {kindergarten:dict.stageK, primary:dict.stageP, secondary:dict.stageS, other:dict.stageO}[p.stage] || "";
let html = `<p class="pill">${esc(dict.onePageOf)}</p>
<h2>${esc(p.alias || dict.newAlias)}</h2>
<p class="muted">${esc(stageLabel)}${p.schoolNow? " · " + esc(p.schoolNow):""}${p.schoolNext? " → " + esc(p.schoolNext):""}</p>`;
onePageSections().forEach(([h, v])=>{
html += `<h3>${esc(h)}</h3><p>${esc(v || dict.emptyField)}</p>`;
});
html += `<p class="small muted" style="margin-top:1rem">${esc(dict.generatedBy)} · ${new Date().toLocaleDateString()}</p>`;
$("#onePageBody").innerHTML = html;
}
function onePageText(){
const dict = t(); const p = profile();
let out = dict.onePageOf + "\n" + (p.alias||"") + "\n";
onePageSections().forEach(([h,v])=>{ out += "\n\n【" + h + "】\n" + (v || dict.emptyField) + "\n";});
return out;
}
$("#printBtn").addEventListener("click", ()=>{ renderOnePage(); window.print();});
$("#hideMedical").addEventListener("change", e=>{ state.hideMedical = e.target.checked; save(); renderOnePage();});
$("#copyOnePage").addEventListener("click", async ()=>{
try{ await navigator.clipboard.writeText(onePageText()); toast(t().copied);}
catch(e){ toast(t().copyFail);}
});


// ---- v1.2: .ics calendar export (local only, generic titles for privacy) ----
function icsEscape(s){ return String(s??"").replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n");}
function icsDay(dateStr){ return dateStr.replace(/-/g,"");}
function icsNextDay(dateStr){
const d=new Date(dateStr+"T00:00:00Z"); d.setUTCDate(d.getUTCDate()+1);
return d.toISOString().slice(0,10).replace(/-/g,"");
}
function icsEvents(includeAlias){
const dict=t(); const p=profile(); const events=[];
const suffix = includeAlias && p.alias ? "（"+p.alias+"）" : "";
if (p.transitionDate) events.push({date:p.transitionDate, title:dict.icsEventTransition+suffix});
(p.meetings||[]).forEach(m=>{
if (m.followDate && !m.followDone) events.push({date:m.followDate, title:dict.icsEventFollow+suffix});
});
return events.sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);
}
function buildIcs(events, description){
const stamp=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Transition Passport HK//SEN//ZH","CALSCALE:GREGORIAN"];
events.forEach((ev,i)=>{
lines.push("BEGIN:VEVENT",
"UID:transition-passport-"+icsDay(ev.date)+"-"+i+"@local",
"DTSTAMP:"+stamp,
"DTSTART;VALUE=DATE:"+icsDay(ev.date),
"DTEND;VALUE=DATE:"+icsNextDay(ev.date),
"SUMMARY:"+icsEscape(ev.title),
"DESCRIPTION:"+icsEscape(description),
"BEGIN:VALARM","ACTION:DISPLAY","TRIGGER:-P1D","DESCRIPTION:"+icsEscape(ev.title),"END:VALARM",
"END:VEVENT");
});
lines.push("END:VCALENDAR");
return lines.join("\r\n")+"\r\n";
}
function renderIcsPreview(){
const wrap=$("#icsPreview"); if(!wrap) return;
const includeAlias=$("#icsIncludeAlias").checked;
const events=icsEvents(includeAlias);
$("#icsDownload").disabled = !events.length;
wrap.innerHTML = events.length
? "<ul>"+events.map(ev=>`<li>${esc(ev.date)} · ${esc(ev.title)}</li>`).join("")+"</ul>"
: `<p class="muted">${esc(t().icsNoEvents)}</p>`;
}
$("#icsIncludeAlias").addEventListener("change", renderIcsPreview);
$("#icsDownload").addEventListener("click", ()=>{
const events=icsEvents($("#icsIncludeAlias").checked);
if(!events.length){ toast(t().icsNoEvents); return;}
downloadBlob(new Blob([buildIcs(events, t().icsDesc)],{type:"text/calendar;charset=utf-8"}),
"transition-passport-calendar.ics");
toast(t().icsDone);
});

// ---- v1.2: support review notes (non-scoring) ----
function renderReviews(){
const dict=t(); const p=profile(); const wrap=$("#reviewList"); if(!wrap) return;
wrap.innerHTML="";
if(!p.reviews.length){ wrap.innerHTML=`<p class="muted">${esc(dict.noReviews)}</p>`; return;}
p.reviews.forEach((r,idx)=>{
const card=document.createElement("div"); card.className="card";
card.innerHTML=`
<label>${esc(dict.reviewDate)}<input type="date" data-r="date" value="${esc(r.date||"")}"></label>
<label>${esc(dict.reviewWorks)}<span class="hint">${esc(dict.reviewWorksHint)}</span><textarea data-r="works">${esc(r.works||"")}</textarea></label>
<label>${esc(dict.reviewAdjust)}<span class="hint">${esc(dict.reviewAdjustHint)}</span><textarea data-r="adjust">${esc(r.adjust||"")}</textarea></label>
<label>${esc(dict.reviewDiscuss)}<span class="hint">${esc(dict.reviewDiscussHint)}</span><textarea data-r="discuss">${esc(r.discuss||"")}</textarea></label>
<div class="btnrow"><button type="button" class="btn warn" data-r-del>${esc(dict.deleteReview)}</button></div>`;
card.querySelectorAll("[data-r]").forEach(el=>el.addEventListener("input",()=>{ r[el.dataset.r]=el.value; save();}));
card.querySelector("[data-r-del]").addEventListener("click",()=>{ p.reviews.splice(idx,1); save(); renderReviews();});
wrap.appendChild(card);
});
}
$("#addReview").addEventListener("click",()=>{
profile().reviews.unshift({date:new Date().toISOString().slice(0,10), works:"", adjust:"", discuss:""});
save(); renderReviews();
});
$("#printReviews").addEventListener("click",()=>{
const dict=t(); const p=profile();
let html=`<p class="pill">${esc(dict.reviewPrintTitle)}</p><h2>${esc(p.alias||dict.newAlias)}</h2>`;
if(!p.reviews.length) html+=`<p>${esc(dict.noReviews)}</p>`;
p.reviews.forEach(r=>{
html+=`<h3>${esc(r.date||dict.reviewDate)}</h3>`
+`<p><strong>${esc(dict.reviewWorks)}：</strong>${esc(r.works||dict.emptyField)}</p>`
+`<p><strong>${esc(dict.reviewAdjust)}：</strong>${esc(r.adjust||dict.emptyField)}</p>`
+`<p><strong>${esc(dict.reviewDiscuss)}：</strong>${esc(r.discuss||dict.emptyField)}</p>`;
});
html+=`<p class="small muted" style="margin-top:1rem">${esc(dict.generatedBy)} · ${new Date().toLocaleDateString()}</p>`;
$("#reviewPrintBody").innerHTML=html;
document.body.classList.add("printing-reviews");
window.print();
setTimeout(()=>document.body.classList.remove("printing-reviews"),300);
});
$("#copyQuestions").addEventListener("click", async ()=>{
const dict=t();
const text=dict.agendaTemplate+"\n"+dict.agenda.map((x,i)=>(i+1)+". "+x).join("\n")
+"\n\n"+dict.questionTemplate+"\n"+dict.questions.map(x=>"• "+x).join("\n");
try{ await navigator.clipboard.writeText(text); toast(dict.copied);}
catch(e){ toast(dict.copyFail);}
});

function docCatLabel(cat){
const dict=t();
return {assessment:dict.docCatAssessment, school:dict.docCatSchool, medical:dict.docCatMedical,
consent:dict.docCatConsent, other:dict.docCatOther}[cat] || dict.docCatOther;
}
function docDuePill(d){
if(!d.reviewDate) return "";
const today=new Date().toISOString().slice(0,10);
const soon=new Date(Date.now()+30*86400000).toISOString().slice(0,10);
if(d.reviewDate<today) return ` <span class="pill due">${esc(t().docDuePast)} · ${esc(d.reviewDate)}</span>`;
if(d.reviewDate<=soon) return ` <span class="pill due">${esc(t().docDueSoon)} · ${esc(d.reviewDate)}</span>`;
return ` <span class="pill">${esc(t().docReviewOn)} · ${esc(d.reviewDate)}</span>`;
}
function renderDocs(){
const dict = t(); const p = profile(); const wrap = $("#docList");
if (!p.documents.length){ wrap.innerHTML = `<p class="muted">${esc(dict.noDocs)}</p>`; return;}
const q = ($("#docSearch")?.value||"").trim().toLowerCase();
const cat = $("#docFilterCat")?.value||"";
const statusLabel = {have:dict.docHave, requested:dict.docRequested, given:dict.docGiven};
const rows = p.documents.map((d,i)=>({d,i})).filter(({d})=>
(!cat || (d.category||"other")===cat) &&
(!q || [d.name,d.location,d.ocrNote||"",docCatLabel(d.category),statusLabel[d.status]||""].join(" ").toLowerCase().includes(q)));
if(!rows.length){ wrap.innerHTML = `<p class="muted">${esc(dict.docNoMatch)}</p>`; return;}
wrap.innerHTML = "<table><tbody>" + rows.map(({d,i})=>
`<tr><td><strong>${esc(d.name)}</strong><br><span class="pill">${esc(docCatLabel(d.category))}</span>${d.vaultFileId&&vaultMetaCache.some(m=>m.id===d.vaultFileId)?` <span class="pill">${esc(dict.docInVault)}</span>`:""}${docDuePill(d)}${d.location?`<br><span class="small muted">${esc(d.location)}</span>`:""}${d.ocrNote?`<br><span class="pill">${esc(dict.ocrNoteTag)}</span> <span class="small muted">${esc(d.ocrNote.slice(0,120))}</span>`:""}</td>
<td>${esc(statusLabel[d.status]||d.status)}</td>
<td><button type="button" class="btn secondary" data-doc-del="${i}">${esc(dict.deleteDoc)}</button></td></tr>`).join("") + "</tbody></table>";
$$("[data-doc-del]", wrap).forEach(b=>b.addEventListener("click", ()=>{
p.documents.splice(Number(b.dataset.docDel),1); save(); renderDocs();
}));
}
$("#docSearch").addEventListener("input", renderDocs);
$("#docFilterCat").addEventListener("change", renderDocs);
$("#addDoc").addEventListener("click", ()=>{
const name = $("#docName").value.trim();
if (!name){ toast(t().docNameRequired); $("#docName").focus(); return;}
profile().documents.push({id:uid(), name, status:$("#docStatus").value, category:$("#docCategory").value,
reviewDate:$("#docReviewDate").value||"", location:$("#docLocation").value.trim()});
$("#docName").value = ""; $("#docReviewDate").value=""; $("#docLocation").value="";
save(); renderDocs();
});

function backupPayload(){
const mask = $("#maskExport").checked;
const data = JSON.parse(JSON.stringify(state));
if (mask) data.profiles.forEach(p=>{ p.medical = ""; (p.documents||[]).forEach(d=>{ d.ocrNote = ""; }); });
return {mask, payload:{app:"transition-passport-hk", version:APP_VERSION, exportedAt:new Date().toISOString(), masked:mask, state:data}};
}
function downloadBlob(blob, name){
const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=name; a.click();
setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
function b64encode(buf){
const bytes=new Uint8Array(buf); let out="";
for(let i=0;i<bytes.length;i+=0x8000) out+=String.fromCharCode.apply(null, bytes.subarray(i,i+0x8000));
return btoa(out);
}
const b64decode = s => Uint8Array.from(atob(s), c=>c.charCodeAt(0));
async function deriveKey(password, salt){
const base=await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
return crypto.subtle.deriveKey({name:"PBKDF2", salt, iterations:210000, hash:"SHA-256"}, base,
{name:"AES-GCM", length:256}, false, ["encrypt","decrypt"]);
}
$("#exportEncryptedBtn").addEventListener("click", async ()=>{
const password=$("#backupPassword").value;
if(!password || password.length<8){ toast(t().passwordRequired); $("#backupPassword").focus(); return;}
if(!window.crypto || !crypto.subtle){ toast(t().cryptoUnsupported); return;}
try{
const {mask,payload}=backupPayload();
const salt=crypto.getRandomValues(new Uint8Array(16));
const iv=crypto.getRandomValues(new Uint8Array(12));
const key=await deriveKey(password,salt);
const cipher=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,new TextEncoder().encode(JSON.stringify(payload)));
const out={app:"transition-passport-hk", encrypted:true, version:APP_VERSION, exportedAt:new Date().toISOString(), masked:mask,
kdf:{name:"PBKDF2",iterations:210000,hash:"SHA-256",salt:b64encode(salt)},
cipher:{name:"AES-GCM",iv:b64encode(iv)}, data:b64encode(cipher)};
state.lastExportAt=Date.now(); save(); renderBackupHealth();
downloadBlob(new Blob([JSON.stringify(out,null,2)],{type:"application/json"}),
"transition-passport-backup-encrypted"+(mask?"-masked":"")+".json");
}catch(e){ toast(t().cryptoUnsupported);}
});
$("#exportBtn").addEventListener("click", ()=>{
const mask = $("#maskExport").checked;
const data = JSON.parse(JSON.stringify(state));
if (mask) data.profiles.forEach(p=>{ p.medical = "";});
const blob = new Blob([JSON.stringify({app:"transition-passport-hk", version:APP_VERSION, exportedAt:new Date().toISOString(), masked:mask, state:data}, null, 2)], {type:"application/json"});
const a = document.createElement("a");
a.href = URL.createObjectURL(blob);
a.download = "transition-passport-backup" + (mask?"-masked":"") + ".json";
a.click(); setTimeout(()=>URL.revokeObjectURL(a.href), 2000);
state.lastExportAt=Date.now(); save(); renderBackupHealth();
});
$("#importFile").addEventListener("change", e=>{
const file = e.target.files[0]; if (!file) return;
file.text().then(async text=>{
let parsed; try{ parsed = JSON.parse(text);}catch(err){ toast(t().importFail); return;}
if(parsed && parsed.encrypted){
const password=$("#backupPassword").value;
if(!password || password.length<8){ toast(t().passwordRequired); $("#backupPassword").focus(); return;}
if(!window.crypto || !crypto.subtle){ toast(t().cryptoUnsupported); return;}
try{
const key=await deriveKey(password, b64decode(parsed.kdf.salt));
const plain=await crypto.subtle.decrypt({name:"AES-GCM",iv:b64decode(parsed.cipher.iv)},key,b64decode(parsed.data));
parsed=JSON.parse(new TextDecoder().decode(plain));
}catch(e){ toast(t().decryptFail); return;}
}
const s = parsed && parsed.state? parsed.state: parsed;
if (!s ||!Array.isArray(s.profiles) ||!s.profiles.length ||!s.profiles.every(p=>p && typeof p==="object" && "alias" in p)){
toast(t().importFail); return;
}
askConfirm(t().importConfirm, ()=>{
state = Object.assign(defaultState(), s);
if (!state.profiles.some(p=>p.id===state.activeId)) state.activeId = state.profiles[0].id;
state.profiles.forEach(normalizeProfile);
save(); renderAll(); toast(t().importOk);
});
}).catch(()=>toast(t().importFail));
e.target.value = "";
});

let speaking = false;
function readAloud(text){
if (!("speechSynthesis" in window)){ toast(t().copyFail); return;}
if (speaking){ speechSynthesis.cancel(); speaking=false; return;}
const u = new SpeechSynthesisUtterance(text);
u.lang = state.lang==="en"? "en-US": state.lang==="sc"? "zh-CN": "zh-HK";
u.rate = 0.95;
u.onend = ()=>{ speaking=false;}; u.onerror = ()=>{ speaking=false;};
speaking = true; speechSynthesis.speak(u);
}
$("#readHome").addEventListener("click", ()=>readAloud(t().heroTitle + "。" + t().heroText + "。" + (profile().strengths||"")));
$("#readOnePage").addEventListener("click", ()=>readAloud(onePageText()));

$("#langSel").addEventListener("change", e=>{ state.lang = e.target.value; save(); renderAll();});
$("#modeSel").addEventListener("change", e=>{ state.mode = e.target.value; save(); applyPrefs();});
$("#fontSel").addEventListener("change", e=>{ state.font = e.target.value; save(); applyPrefs();});
$("#contrastChk").addEventListener("change", e=>{ state.contrast = e.target.checked; save(); applyPrefs();});
$("#motionChk").addEventListener("change", e=>{ state.motion = e.target.checked; save(); applyPrefs();});
$("#wipeBtn").addEventListener("click", ()=>{
askConfirm(t().wipeConfirm, ()=>{
vaultClearAll();
localStorage.removeItem(STORE_KEY);
state = defaultState(); state.activeId = state.profiles[0].id;
save(); renderAll(); showSection("home"); toast(t().wiped);
});
});
$("#updateNow").addEventListener("click", ()=>location.reload());
$("#updateLater").addEventListener("click", ()=>{
state.updateSnooze = Date.now() + 7*24*3600*1000; save();
$("#updateBanner").classList.add("hidden");
});
function checkUpdate(){
if (Date.now() < (state.updateSnooze||0)) return;
const last = Number(localStorage.getItem(STORE_KEY+".updateCheck")||0);
if (Date.now() - last < 24*3600*1000) return;
localStorage.setItem(STORE_KEY+".updateCheck", String(Date.now()));
fetch("version.json", {cache:"no-store"}).then(r=>r.ok?r.json():null).then(v=>{
if (v && v.version && v.version!== APP_VERSION) $("#updateBanner").classList.remove("hidden");
}).catch(()=>{});
}


// ---- v1.3: backup health (gentle, local only) ----
function renderBackupHealth(){
const el=$("#backupHealth"); if(!el) return;
const dict=t(); const last=Number(state.lastExportAt||0);
if(!last){ el.textContent=dict.backupHealthTitle+"："+dict.backupNever; return;}
const dateStr=new Date(last).toLocaleDateString();
el.textContent=dict.backupHealthTitle+"："+(Date.now()-last>90*86400000
? dict.backupOld.replace("{date}",dateStr)
: dict.backupRecent.replace("{date}",dateStr));
}

// ---- v1.3: whole-profile local search ----
function searchIndex(){
const dict=t(); const p=profile(); const items=[];
const fields=[["alias",dict.alias],["schoolNow",dict.schoolNow],["schoolNext",dict.schoolNext],
["strengths",dict.strengths],["childVoice",dict.childVoice],["likes",dict.likes],
["communication",dict.communication],["sensory",dict.sensory],["strategies",dict.strategies],
["tricky",dict.tricky],["goodDay",dict.goodDay],["hardDay",dict.hardDay],["parentNote",dict.parentNote]];
fields.forEach(([key,label])=>{ if(p[key]) items.push({where:dict.searchWhereProfile,section:"home",field:key,label,text:String(p[key])});});
["checkPrimary","checkSecondary","checkTransfer"].forEach(k=>(dict[k]||[]).forEach(text=>
items.push({where:dict.searchWhereChecklist,section:"transition",label:dict.transitionTitle,text})));
(p.meetings||[]).forEach(m=>{ const text=[m.date,m.who,m.notes,m.follow].filter(Boolean).join(" ");
if(text) items.push({where:dict.searchWhereMeeting,section:"meeting",label:dict.meetingRecords,text});});
(p.reviews||[]).forEach(r=>{ const text=[r.date,r.works,r.adjust,r.discuss].filter(Boolean).join(" ");
if(text) items.push({where:dict.searchWhereReview,section:"meeting",label:dict.reviewTitle,text});});
(p.documents||[]).forEach(d=>{ const text=[d.name,docCatLabel(d.category),d.location,d.reviewDate,d.ocrNote].filter(Boolean).join(" ");
items.push({where:dict.searchWhereDoc,section:"docs",label:dict.docsTitle,text});});
vaultMetaCache.filter(m=>m.profileId===p.id).forEach(m=>
items.push({where:dict.searchWhereDoc,section:"docs",label:dict.vaultTitle,text:[m.name,docCatLabel(m.category),m.ocrText].filter(Boolean).join(" ")}));
return items;
}
function runGlobalSearch(){
const dict=t(); const q=($("#globalSearch").value||"").trim().toLowerCase();
const wrap=$("#searchResults"); wrap.innerHTML="";
if(!q) return;
const hits=searchIndex().filter(it=>(it.label+" "+it.text).toLowerCase().includes(q)).slice(0,30);
if(!hits.length){ wrap.innerHTML=`<p class="muted">${esc(dict.searchNoResult)}</p>`; return;}
wrap.innerHTML=`<p><span class="pill">${esc(dict.searchResultCount.replace("{count}",hits.length))}</span></p>`;
hits.forEach(hit=>{
const b=document.createElement("button"); b.type="button"; b.className="search-hit";
b.innerHTML=`<strong>${esc(hit.where)} · ${esc(hit.label)}</strong><br>${esc(hit.text.slice(0,160))}`;
b.addEventListener("click",()=>{
if((hit.section==="meeting"||hit.section==="docs") && state.mode!=="advanced"){
state.mode="advanced"; save(); applyPrefs(); $("#modeSel").value="advanced";
}
showSection(hit.section);
if(hit.field){ const el=$("#f-"+hit.field); if(el){ el.focus(); el.scrollIntoView({block:"center"});} }
});
wrap.appendChild(b);
});
}
$("#globalSearchBtn").addEventListener("click", runGlobalSearch);
$("#globalSearch").addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); runGlobalSearch();}});
$("#globalSearchClear").addEventListener("click", ()=>{ $("#globalSearch").value=""; $("#searchResults").innerHTML=""; $("#globalSearch").focus();});

// ---- v1.3: voice typing (Web Speech, privacy disclosed, no recording stored) ----
const VOICE_FIELDS=["strengths","childVoice","likes","communication","sensory","strategies","tricky","goodDay","hardDay","parentNote"];
let activeRecognition=null, activeVoiceBtn=null;
function voiceLang(){ return state.lang==="en"?"en-US":state.lang==="sc"?"zh-CN":"zh-HK";}
function stopVoice(){
if(activeRecognition){ try{activeRecognition.stop();}catch(e){} }
}
function renderVoiceButtons(){
$$(".voice-btn").forEach(b=>b.remove());
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
VOICE_FIELDS.forEach(field=>{
const el=$("#f-"+field); if(!el) return;
const b=document.createElement("button"); b.type="button"; b.className="btn secondary voice-btn";
b.textContent=t().voiceBtn; b.setAttribute("aria-label", t().voiceBtn+" · "+field);
if(!SR){ b.disabled=true; b.title=t().voiceUnsupported; }
b.addEventListener("click",()=>{
if(activeRecognition){ stopVoice(); return;}
if(!SR){ toast(t().voiceUnsupported); return;}
const rec=new SR();
rec.lang=voiceLang(); rec.interimResults=false; rec.continuous=false;
if("processLocally" in rec){ try{ rec.processLocally=true; }catch(e){} }
activeRecognition=rec; activeVoiceBtn=b; b.textContent=t().voiceStop;
toast(t().voiceListening);
rec.onresult=e=>{
let text="";
for(const res of e.results) if(res.isFinal) text+=res[0].transcript;
text=text.trim();
if(text){
el.value=(el.value? el.value.replace(/\s+$/,"")+" ":"")+text;
profile()[field]=el.value; save(); toast(t().voiceAdded);
}
};
rec.onerror=()=>{ toast(t().voiceError); };
rec.onend=()=>{ activeRecognition=null; if(activeVoiceBtn) activeVoiceBtn.textContent=t().voiceBtn; activeVoiceBtn=null; };
try{ rec.start(); }catch(e){ activeRecognition=null; b.textContent=t().voiceBtn; toast(t().voiceError); }
});
el.insertAdjacentElement("afterend", b);
});
}

// ---- v1.4: on-device document vault (IndexedDB, prototype; no OCR, no upload) ----
const VAULT_MAX_FILE = 10*1024*1024;
const VAULT_MAX_IMPORT = 50*1024*1024;
const VAULT_EXT_TYPES = {pdf:"application/pdf", png:"image/png", jpg:"image/jpeg", jpeg:"image/jpeg",
webp:"image/webp", gif:"image/gif", txt:"text/plain"};
const VAULT_MIMES = new Set(Object.values(VAULT_EXT_TYPES));
let vaultMetaCache = [];
let vaultDbPromise = null;
let vaultPreviewUrl = null;
let vaultPreviewMeta = null;

function vaultSupported(){ return "indexedDB" in window; }
function vaultDb(){
if (!vaultSupported()) return Promise.reject(new Error("no-idb"));
if (!vaultDbPromise){
vaultDbPromise = new Promise((resolve, reject)=>{
const req = indexedDB.open("transitionPassportHK.vault", 1);
req.onupgradeneeded = ()=>{
const db = req.result;
if (!db.objectStoreNames.contains("meta")) db.createObjectStore("meta", {keyPath:"id"});
if (!db.objectStoreNames.contains("data")) db.createObjectStore("data", {keyPath:"id"});
};
req.onsuccess = ()=>resolve(req.result);
req.onerror = ()=>reject(req.error);
});
}
return vaultDbPromise;
}
function idbRequest(req){
return new Promise((resolve, reject)=>{
req.onsuccess = ()=>resolve(req.result);
req.onerror = ()=>reject(req.error);
});
}
async function vaultTx(stores, mode, fn){
const db = await vaultDb();
return new Promise((resolve, reject)=>{
const tx = db.transaction(stores, mode);
let result;
try{ result = fn(tx); }catch(e){ reject(e); return; }
tx.oncomplete = ()=>resolve(result);
tx.onerror = ()=>reject(tx.error);
tx.onabort = ()=>reject(tx.error || new Error("idb-abort"));
});
}
async function vaultLoadMeta(){
if (!vaultSupported()){ vaultMetaCache = []; return vaultMetaCache; }
try{
const db = await vaultDb();
vaultMetaCache = await idbRequest(db.transaction("meta","readonly").objectStore("meta").getAll()) || [];
}catch(e){ vaultMetaCache = []; }
return vaultMetaCache;
}
function formatSize(bytes){
const n = Number(bytes)||0;
if (n < 1024) return n + " B";
if (n < 1024*1024) return (n/1024).toFixed(1) + " KB";
if (n < 1024*1024*1024) return (n/1024/1024).toFixed(1) + " MB";
return (n/1024/1024/1024).toFixed(2) + " GB";
}
function vaultFileType(file){
const ext = (String(file.name||"").split(".").pop()||"").toLowerCase();
const byExt = VAULT_EXT_TYPES[ext];
if (!byExt) return null;
const mime = String(file.type||"").toLowerCase();
if (mime && !VAULT_MIMES.has(mime)) return null;
return byExt;
}
function vaultPasswordValue(){ return $("#vaultPassword").value || ""; }
function vaultRequirePassword(){
const pw = vaultPasswordValue();
if (!pw || pw.length < 8){ toast(t().vaultPasswordRequired); $("#vaultPassword").focus(); return null; }
if (!window.crypto || !crypto.subtle){ toast(t().cryptoUnsupported); return null; }
return pw;
}

async function renderVault(){
const list = $("#vaultList"); if (!list) return;
const dict = t(); const p = profile();
await vaultLoadMeta();
const mine = vaultMetaCache.filter(m=>m.profileId===p.id)
.sort((a,b)=>(b.addedAt||0)-(a.addedAt||0));
const total = mine.reduce((sum,m)=>sum+(Number(m.size)||0),0);
$("#vaultCount").textContent = dict.vaultCount.replace("{count}",mine.length).replace("{size}",formatSize(total));
const simpleHint = $("#vaultSimpleHint");
if (simpleHint) simpleHint.textContent = dict.vaultSimpleHint.replace("{count}",mine.length);
const demoNote = $("#vaultCard .notice");
if (demoNote) demoNote.classList.toggle("hidden", !p.demo);
const canAdd = vaultSupported() && !p.demo;
$("#vaultFile").disabled = !canAdd;
$("#vaultAdd").disabled = !canAdd;
$("#vaultEncrypt").disabled = !canAdd;
// link-to-list options (textContent only: document names are user input)
const linkSel = $("#vaultLink"); const keep = linkSel.value;
linkSel.innerHTML = "";
[[ "__new", dict.vaultLinkNew ],[ "__none", dict.vaultLinkNone ]].forEach(([v,label])=>{
const o = document.createElement("option"); o.value = v; o.textContent = label; linkSel.appendChild(o);
});
(p.documents||[]).forEach(d=>{
const o = document.createElement("option"); o.value = d.id;
o.textContent = dict.vaultLinkedDoc + "：" + d.name; linkSel.appendChild(o);
});
if ([...linkSel.options].some(o=>o.value===keep)) linkSel.value = keep;
list.innerHTML = "";
if (!vaultSupported()){
const msg = document.createElement("p"); msg.className = "muted";
msg.textContent = dict.vaultUnsupported; list.appendChild(msg);
}else if (!mine.length){
const msg = document.createElement("p"); msg.className = "muted";
msg.textContent = dict.vaultEmpty; list.appendChild(msg);
}
mine.forEach(m=>{
const item = document.createElement("div"); item.className = "vault-item";
const title = document.createElement("strong"); title.textContent = m.name; item.appendChild(title);
const metaLine = document.createElement("div"); metaLine.className = "vault-meta";
const linkedDoc = (p.documents||[]).find(d=>d.id===m.docId);
metaLine.textContent = [docCatLabel(m.category), formatSize(m.size), m.type,
dict.vaultAddedOn + " " + new Date(m.addedAt||Date.now()).toLocaleDateString(),
m.encrypted ? dict.vaultEncryptedTag : dict.vaultPlainTag,
m.ocrText ? dict.ocrHasText : "",
linkedDoc ? dict.vaultLinkedDoc + "：" + linkedDoc.name : ""].filter(Boolean).join(" · ");
item.appendChild(metaLine);
const row = document.createElement("div"); row.className = "btnrow";
const actions = [["vaultPreview", dict.vaultPreview, "btn secondary"],
 ["vaultDownload", dict.vaultDownload, "btn secondary"]];
if (OCR_IMAGE_TYPES.has(m.type) || m.type === "application/pdf") actions.push(["vaultOcr", dict.ocrBtn, "btn secondary"]);
actions.push(["vaultDelete", dict.vaultDelete, "btn warn"]);
actions.forEach(([action,label,cls])=>{
const b = document.createElement("button"); b.type = "button"; b.className = cls;
b.textContent = label; b.dataset.vaultAction = action; b.dataset.vaultId = m.id;
b.setAttribute("aria-label", label + " · " + m.name);
row.appendChild(b);
});
item.appendChild(row);
if (m.type === "application/pdf"){
const pdfNote = document.createElement("p"); pdfNote.className = "small muted";
pdfNote.textContent = dict.ocrPdfNote; item.appendChild(pdfNote);
}
list.appendChild(item);
});
renderVaultStorage();
}
async function renderVaultStorage(){
const textEl = $("#vaultStorageText"); if (!textEl) return;
const dict = t();
if (navigator.storage && typeof navigator.storage.estimate === "function"){
try{
const est = await navigator.storage.estimate();
if (typeof est.usage === "number" && typeof est.quota === "number" && est.quota > 0){
textEl.textContent = dict.vaultStorageText
.replace("{used}", formatSize(est.usage)).replace("{quota}", formatSize(est.quota));
$("#vaultStorageBar").style.width = Math.min(100, Math.round(est.usage/est.quota*100)) + "%";
}else{
textEl.textContent = dict.vaultStorageUnknown;
$("#vaultStorageBar").style.width = "0";
}
}catch(e){ textEl.textContent = dict.vaultStorageUnknown; }
}else{
textEl.textContent = dict.vaultStorageUnknown;
}
const persistEl = $("#vaultPersistText");
if (navigator.storage && typeof navigator.storage.persisted === "function"){
try{
const persisted = await navigator.storage.persisted();
persistEl.textContent = persisted ? dict.vaultPersistYes : dict.vaultPersistNo;
$("#vaultPersistBtn").disabled = persisted;
}catch(e){ persistEl.textContent = dict.vaultPersistUnknown; }
}else{
persistEl.textContent = dict.vaultPersistUnknown;
$("#vaultPersistBtn").disabled = true;
}
}
$("#vaultPersistBtn").addEventListener("click", async ()=>{
if (navigator.storage && typeof navigator.storage.persist === "function"){
try{ await navigator.storage.persist(); }catch(e){}
toast(t().vaultPersistDone);
}
renderVaultStorage();
});
$("#vaultSimpleGo").addEventListener("click", ()=>{
state.mode = "advanced"; save(); applyPrefs(); $("#modeSel").value = "advanced";
showSection("docs");
});

$("#vaultAdd").addEventListener("click", async ()=>{
const dict = t(); const p = profile();
if (p.demo){ toast(dict.vaultDemoNote); return; }
if (!vaultSupported()){ toast(dict.vaultUnsupported); return; }
const file = $("#vaultFile").files[0];
if (!file){ toast(dict.vaultNoFile); $("#vaultFile").focus(); return; }
if (file.size > VAULT_MAX_FILE){ toast(dict.vaultTooBig); return; }
const type = vaultFileType(file);
if (!type){ toast(dict.vaultBadType); return; }
const encrypt = $("#vaultEncrypt").checked;
let password = null;
if (encrypt){ password = vaultRequirePassword(); if (!password) return; }
const meta = { id: uid(), profileId: p.id, docId: null,
name: String(file.name||"document").slice(0,200), type, size: file.size,
addedAt: Date.now(), category: $("#vaultCategory").value, encrypted: !!encrypt, salt:"", iv:"" };
try{
let dataRecord;
if (encrypt){
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const key = await deriveKey(password, salt);
const cipher = await crypto.subtle.encrypt({name:"AES-GCM",iv}, key, await file.arrayBuffer());
meta.salt = b64encode(salt); meta.iv = b64encode(iv);
dataRecord = { id: meta.id, cipher };
}else{
dataRecord = { id: meta.id, blob: new Blob([await file.arrayBuffer()], {type}) };
}
// link to the document list (create / existing / none)
const link = $("#vaultLink").value;
if (link === "__new"){
const doc = { id: uid(), name: meta.name, status:"have", category: meta.category,
reviewDate:"", location: dict.vaultTitle, vaultFileId: meta.id };
p.documents.push(doc); meta.docId = doc.id;
}else if (link && link !== "__none"){
const doc = (p.documents||[]).find(d=>d.id===link);
if (doc){ doc.vaultFileId = meta.id; meta.docId = doc.id; }
}
await vaultTx(["meta","data"], "readwrite", tx=>{
tx.objectStore("meta").put(meta);
tx.objectStore("data").put(dataRecord);
});
save();
$("#vaultFile").value = "";
toast(dict.vaultAdded);
await renderVault(); renderDocs();
}catch(e){
toast(dict.vaultQuotaFail);
}
});

async function vaultGetBlob(meta){
const db = await vaultDb();
const record = await idbRequest(db.transaction("data","readonly").objectStore("data").get(meta.id));
if (!record) throw new Error("missing-data");
if (!meta.encrypted){
if (record.blob) return record.blob.type === meta.type ? record.blob : new Blob([record.blob], {type: meta.type});
if (record.cipher) return new Blob([record.cipher], {type: meta.type});
throw new Error("missing-data");
}
const password = vaultRequirePassword();
if (!password) throw new Error("password-required");
try{
const key = await deriveKey(password, b64decode(meta.salt));
const plain = await crypto.subtle.decrypt({name:"AES-GCM", iv:b64decode(meta.iv)}, key, record.cipher);
return new Blob([plain], {type: meta.type});
}catch(e){
toast(t().vaultDecryptFail);
throw new Error("decrypt-failed");
}
}
function vaultRevokePreview(){
if (vaultPreviewUrl){ URL.revokeObjectURL(vaultPreviewUrl); vaultPreviewUrl = null; }
}
async function vaultPreview(meta){
let blob;
try{ blob = await vaultGetBlob(meta); }catch(e){ return; }
vaultRevokePreview();
vaultPreviewMeta = meta;
$("#vaultPreviewTitle").textContent = meta.name;
const body = $("#vaultPreviewBody"); body.innerHTML = "";
if (meta.type.startsWith("image/")){
vaultPreviewUrl = URL.createObjectURL(blob);
const img = document.createElement("img");
img.src = vaultPreviewUrl; img.alt = meta.name;
body.appendChild(img);
}else if (meta.type === "application/pdf"){
vaultPreviewUrl = URL.createObjectURL(blob);
const frame = document.createElement("iframe");
frame.src = vaultPreviewUrl; frame.title = meta.name;
body.appendChild(frame);
}else{
const note = document.createElement("p"); note.className = "small muted";
note.textContent = t().vaultTextPreview; body.appendChild(note);
const pre = document.createElement("pre");
pre.textContent = (await blob.text()).slice(0, 200000);
body.appendChild(pre);
}
const dlg = $("#vaultPreviewDlg");
if (typeof dlg.showModal === "function") dlg.showModal();
}
async function vaultDownload(meta){
let blob;
try{ blob = await vaultGetBlob(meta); }catch(e){ return; }
downloadBlob(blob, meta.name);
}
$("#vaultPreviewClose").addEventListener("click", ()=>$("#vaultPreviewDlg").close());
$("#vaultPreviewDlg").addEventListener("close", ()=>{
vaultRevokePreview();
$("#vaultPreviewBody").innerHTML = "";
vaultPreviewMeta = null;
});
$("#vaultPreviewDownload").addEventListener("click", ()=>{
if (vaultPreviewMeta) vaultDownload(vaultPreviewMeta);
});
$("#vaultList").addEventListener("click", e=>{
const b = e.target.closest("[data-vault-action]"); if (!b) return;
const meta = vaultMetaCache.find(m=>m.id===b.dataset.vaultId); if (!meta) return;
if (b.dataset.vaultAction === "vaultPreview") vaultPreview(meta);
else if (b.dataset.vaultAction === "vaultDownload") vaultDownload(meta);
else if (b.dataset.vaultAction === "vaultOcr") ocrOpenPanel(meta);
else if (b.dataset.vaultAction === "vaultDelete"){
askConfirm(t().vaultDeleteConfirm.replace("{name}", meta.name), async ()=>{
try{
await vaultTx(["meta","data"], "readwrite", tx=>{
tx.objectStore("meta").delete(meta.id);
tx.objectStore("data").delete(meta.id);
});
state.profiles.forEach(pr=>(pr.documents||[]).forEach(d=>{
if (d.vaultFileId === meta.id) delete d.vaultFileId;
}));
save(); toast(t().vaultDeleted);
await renderVault(); renderDocs();
}catch(err){ toast(t().vaultQuotaFail); }
});
}
});

$("#vaultExportBtn").addEventListener("click", async ()=>{
const dict = t();
if (!vaultSupported()){ toast(dict.vaultUnsupported); return; }
const password = vaultRequirePassword(); if (!password) return;
await vaultLoadMeta();
if (!vaultMetaCache.length){ toast(dict.vaultExportEmpty); return; }
try{
const db = await vaultDb();
const files = [];
for (const meta of vaultMetaCache){
const record = await idbRequest(db.transaction("data","readonly").objectStore("data").get(meta.id));
if (!record) continue;
const raw = meta.encrypted ? record.cipher
: await (record.blob ? record.blob.arrayBuffer() : new Blob([record.cipher]).arrayBuffer());
files.push({ meta, dataB64: b64encode(raw) });
}
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const key = await deriveKey(password, salt);
const cipher = await crypto.subtle.encrypt({name:"AES-GCM",iv}, key,
new TextEncoder().encode(JSON.stringify({files})));
const out = { app:"transition-passport-hk", vaultExport:true, encrypted:true, version:APP_VERSION,
exportedAt:new Date().toISOString(),
kdf:{name:"PBKDF2",iterations:210000,hash:"SHA-256",salt:b64encode(salt)},
cipher:{name:"AES-GCM",iv:b64encode(iv)}, data:b64encode(cipher) };
downloadBlob(new Blob([JSON.stringify(out)], {type:"application/json"}),
"transition-passport-vault-encrypted.json");
toast(dict.vaultExportDone);
}catch(e){ toast(dict.vaultImportFail); }
});
$("#vaultImportFile").addEventListener("change", e=>{
const file = e.target.files[0]; e.target.value = "";
if (!file) return;
const dict = t();
if (!vaultSupported()){ toast(dict.vaultUnsupported); return; }
const password = vaultRequirePassword(); if (!password) return;
file.text().then(async text=>{
let parsed;
try{ parsed = JSON.parse(text); }catch(err){ toast(dict.vaultImportFail); return; }
if (!parsed || !parsed.vaultExport || !parsed.encrypted){ toast(dict.vaultImportFail); return; }
let payload;
try{
const key = await deriveKey(password, b64decode(parsed.kdf.salt));
const plain = await crypto.subtle.decrypt({name:"AES-GCM",iv:b64decode(parsed.cipher.iv)}, key, b64decode(parsed.data));
payload = JSON.parse(new TextDecoder().decode(plain));
}catch(err){ toast(dict.vaultImportFail); return; }
if (!payload || !Array.isArray(payload.files) || payload.files.length > 200){
toast(dict.vaultImportFail); return;
}
let totalBytes = 0;
for (const f of payload.files){
if (!f || !f.meta || typeof f.dataB64 !== "string" || !VAULT_MIMES.has(f.meta.type)
|| typeof f.meta.name !== "string"){ toast(dict.vaultImportFail); return; }
totalBytes += Number(f.meta.size)||0;
if ((Number(f.meta.size)||0) > VAULT_MAX_FILE || totalBytes > VAULT_MAX_IMPORT){
toast(dict.vaultImportTooBig); return;
}
}
await vaultLoadMeta();
const existingIds = new Set(vaultMetaCache.map(m=>m.id));
let imported = 0;
try{
for (const f of payload.files){
const src = f.meta;
if (src.id && existingIds.has(src.id)) continue; // already in vault: skip, no duplicates
const targetProfile = state.profiles.find(pr=>pr.id===src.profileId) || profile();
const meta = { id: String(src.id||uid()),
profileId: targetProfile.id, docId: null,
name: String(src.name).slice(0,200), type: src.type, size: Number(src.size)||0,
addedAt: Number(src.addedAt)||Date.now(),
category: ["assessment","school","medical","consent","other"].includes(src.category) ? src.category : "other",
encrypted: !!src.encrypted, salt: String(src.salt||""), iv: String(src.iv||""),
ocrText: typeof src.ocrText==="string" ? src.ocrText.slice(0,20000) : "" };
const bytes = b64decode(f.dataB64);
const dataRecord = meta.encrypted ? { id: meta.id, cipher: bytes.buffer }
: { id: meta.id, blob: new Blob([bytes], {type: meta.type}) };
const doc = (targetProfile.documents||[]).find(d=>d.id===src.docId);
if (doc){ meta.docId = doc.id; doc.vaultFileId = meta.id; }
await vaultTx(["meta","data"], "readwrite", tx=>{
tx.objectStore("meta").put(meta);
tx.objectStore("data").put(dataRecord);
});
imported++;
}
save();
toast(dict.vaultImportOk.replace("{count}", imported));
await renderVault(); renderDocs();
}catch(err){ toast(dict.vaultQuotaFail); }
}).catch(()=>toast(dict.vaultImportFail));
});

async function vaultDeleteProfile(profileId){
if (!vaultSupported()) return;
try{
await vaultLoadMeta();
const ids = vaultMetaCache.filter(m=>m.profileId===profileId).map(m=>m.id);
if (!ids.length) return;
await vaultTx(["meta","data"], "readwrite", tx=>{
ids.forEach(id=>{ tx.objectStore("meta").delete(id); tx.objectStore("data").delete(id); });
});
vaultMetaCache = vaultMetaCache.filter(m=>m.profileId!==profileId);
}catch(e){}
}
async function vaultClearAll(){
if (!vaultSupported()) return;
try{
await vaultTx(["meta","data"], "readwrite", tx=>{
tx.objectStore("meta").clear();
tx.objectStore("data").clear();
});
vaultMetaCache = [];
}catch(e){}
}

// ---- v1.5: optional on-device OCR (Tesseract.js, Apache-2.0; engine downloads
// only when the parent presses Start; the image never leaves this device) ----
const OCR_ENGINE_URL = "https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.min.js";
const OCR_ENGINE_SRI = "sha384-2BQ3U3OdKOb0Uczxqr41I9UvZkzr4V9Hv8uSzMMZAlmhsFClvdZX5wi5fDCzG+tM";
// tessdata_fast (Apache-2.0), pinned commit; full tessdata chi_tra alone is ~27 MB gz
const OCR_LANG_PATH = "https://cdn.jsdelivr.net/gh/tesseract-ocr/tessdata_fast@87416418657359cb625c412a48b6e1d6d41c29bd";
const OCR_IMAGE_TYPES = new Set(["image/png","image/jpeg","image/webp"]);
const OCR_SIZES_MB = {"chi_tra+eng":11, "chi_sim+eng":11, "eng":8};
// v1.6: PDF.js (Apache-2.0, Mozilla) pinned version; main + worker fetched only
// on demand and SHA-384-verified before use (dynamic import has no SRI attr).
const PDFJS_URL = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs";
const PDFJS_WORKER_URL = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs";
const PDFJS_SRI = "sha384-+0ti2moQlmLN7WZHE2RHIf5lV8hHxhxEalN0il3YZceG26fUPyOkR0hp9daxk1i7";
const PDFJS_WORKER_SRI = "sha384-ToeVvShCxKc6CEvhHeMt0Q8A06pSPDbAlngO9nokrDmh914gk/pYd0N7D0a4Lz2o";
const PDF_OCR_MAX_PAGES = 10;
const PDF_TEXT_MIN_CHARS = 20; // below this a page is treated as scanned -> OCR
let ocrMeta = null, ocrWorker = null, ocrRunning = false, ocrCancelled = false;
let ocrEnginePromise = null, ocrCancelReject = null, ocrCancelPromise = null;
let pdfjsLib = null, pdfjsPromise = null, pdfDoc = null, pdfDocMetaId = null, pdfTotalPages = 0;

function parsePageRange(from, to, total){
const f = Math.floor(Number(from)), tt = Math.floor(Number(to));
if (!Number.isFinite(f) || !Number.isFinite(tt) || f < 1 || tt < f || tt > total) return null;
if (tt - f + 1 > PDF_OCR_MAX_PAGES) return null;
const pages = [];
for (let p = f; p <= tt; p++) pages.push(p);
return pages;
}
function pdfTextFromItems(items){
let out = "";
(items||[]).forEach(it=>{
if (!it || typeof it.str !== "string") return;
out += it.str;
out += it.hasEOL ? "\n" : " ";
});
return out.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}
async function sha384B64(buf){
const digest = await crypto.subtle.digest("SHA-384", buf);
return "sha384-" + b64encode(digest);
}
async function fetchVerifiedBlobUrl(url, sri){
const resp = await fetch(url);
if (!resp.ok) throw new Error("engine-load-fail");
const buf = await resp.arrayBuffer();
if (await sha384B64(buf) !== sri) throw new Error("engine-integrity-fail");
return URL.createObjectURL(new Blob([buf], {type:"text/javascript"}));
}
function pdfLoadLib(){
if (pdfjsLib) return Promise.resolve(pdfjsLib);
if (pdfjsPromise) return pdfjsPromise;
pdfjsPromise = (async ()=>{
const [mainUrl, workerUrl] = await Promise.all([
fetchVerifiedBlobUrl(PDFJS_URL, PDFJS_SRI),
fetchVerifiedBlobUrl(PDFJS_WORKER_URL, PDFJS_WORKER_SRI)]);
const lib = await import(mainUrl);
lib.GlobalWorkerOptions.workerSrc = workerUrl;
pdfjsLib = lib;
return lib;
})().catch(e=>{ pdfjsPromise = null; throw e; });
return pdfjsPromise;
}
async function pdfCloseDoc(){
if (pdfDoc){ const d = pdfDoc; pdfDoc = null; pdfDocMetaId = null; pdfTotalPages = 0;
try{ await d.destroy(); }catch(e){} }
}

function ocrLoadEngine(){
if (window.Tesseract) return Promise.resolve();
if (ocrEnginePromise) return ocrEnginePromise;
ocrEnginePromise = new Promise((resolve, reject)=>{
const s = document.createElement("script");
s.src = OCR_ENGINE_URL; s.integrity = OCR_ENGINE_SRI; s.crossOrigin = "anonymous";
s.onload = ()=>{ if (window.Tesseract) resolve(); else { ocrEnginePromise = null; reject(new Error("no-tesseract")); } };
s.onerror = ()=>{ ocrEnginePromise = null; s.remove(); reject(new Error("engine-load-fail")); };
document.head.appendChild(s);
});
return ocrEnginePromise;
}
function ocrIsPdf(){ return !!ocrMeta && ocrMeta.type === "application/pdf"; }
function ocrUpdateHint(){
const el = $("#ocrHint"); if (!el) return;
const size = OCR_SIZES_MB[$("#ocrLang").value] || 11;
el.textContent = (ocrIsPdf() ? t().pdfOcrHint : t().ocrHint).replace("{size}", size);
}
function ocrSetStatus(msg, pct){
$("#ocrStatus").textContent = msg;
const bar = $("#ocrProgress");
if (typeof pct === "number"){ bar.classList.remove("hidden"); bar.value = Math.max(0, Math.min(100, pct)); }
}
function ocrOpenPanel(meta){
if (profile().demo){ toast(t().vaultDemoNote); return; }
if (!OCR_IMAGE_TYPES.has(meta.type) && meta.type !== "application/pdf") return;
if (pdfDocMetaId !== meta.id) pdfCloseDoc();
ocrMeta = meta;
$("#ocrPanel").classList.remove("hidden");
$("#ocrFileName").textContent = meta.name;
$("#pdfOcrControls").classList.toggle("hidden", !ocrIsPdf());
if (ocrIsPdf() && pdfDocMetaId !== meta.id){
$("#pdfPageInfo").textContent = "";
$("#pdfPassword").value = "";
$("#pdfFrom").value = 1; $("#pdfTo").value = 1;
}
$("#ocrReview").classList.add("hidden");
$("#ocrText").value = meta.ocrText || "";
if (meta.ocrText) $("#ocrReview").classList.remove("hidden");
$("#ocrStatus").textContent = "";
$("#ocrProgress").classList.add("hidden");
ocrUpdateHint();
ocrSetRunningUI(false);
$("#ocrPanel").scrollIntoView({block:"nearest"});
}
async function pdfLoadPages(){
if (ocrRunning || !ocrIsPdf()) return;
const dict = t(); const meta = ocrMeta;
let blob;
try{ blob = await vaultGetBlob(meta); }catch(e){ return; }
ocrRunning = true; ocrCancelled = false; ocrSetRunningUI(true);
ocrSetStatus(dict.pdfLoading, 5);
try{
const lib = await pdfLoadLib();
if (ocrCancelled) throw new Error("cancelled");
await pdfCloseDoc();
const data = new Uint8Array(await blob.arrayBuffer());
const pw = $("#pdfPassword").value || "";
const task = lib.getDocument(pw ? {data, password: pw} : {data});
pdfDoc = await task.promise;
pdfDocMetaId = meta.id;
pdfTotalPages = pdfDoc.numPages;
$("#pdfPageInfo").textContent = dict.pdfPages.replace("{total}", pdfTotalPages);
$("#pdfFrom").value = 1;
$("#pdfTo").value = Math.min(PDF_OCR_MAX_PAGES, pdfTotalPages);
$("#pdfFrom").max = pdfTotalPages; $("#pdfTo").max = pdfTotalPages;
ocrSetStatus("", 100);
$("#ocrProgress").classList.add("hidden");
}catch(e){
await pdfCloseDoc();
$("#ocrProgress").classList.add("hidden");
if (ocrCancelled) ocrSetStatus(dict.ocrCancelled);
else if (e && e.name === "PasswordException")
ocrSetStatus($("#pdfPassword").value ? dict.pdfPasswordWrong : dict.pdfPasswordNeeded);
else if (e && (e.name === "InvalidPDFException" || e.name === "MissingPDFException"))
ocrSetStatus(dict.pdfCorrupt);
else ocrSetStatus(dict.ocrFail);
}finally{
ocrRunning = false; ocrSetRunningUI(false);
}
}
function ocrSetRunningUI(running){
$("#ocrStart").disabled = running || (ocrIsPdf() && pdfDocMetaId !== (ocrMeta && ocrMeta.id));
$("#ocrCancel").classList.toggle("hidden", !running);
$("#ocrLang").disabled = running;
["pdfLoadBtn","pdfFrom","pdfTo","pdfPassword"].forEach(id=>{ const el = $("#"+id); if (el) el.disabled = running; });
}
async function ocrEnsureWorker(dict){
if (ocrWorker) return ocrWorker;
await ocrLoadEngine();
if (ocrCancelled) throw new Error("cancelled");
ocrWorker = await Tesseract.createWorker($("#ocrLang").value, 1, {
langPath: OCR_LANG_PATH, gzip: false,
logger: m=>{
if (ocrCancelled) return;
if (m.status === "loading language traineddata") ocrSetStatus(dict.ocrStatusLang, 10 + Math.round((m.progress||0)*20));
else if (m.status && m.status.includes("core")) ocrSetStatus(dict.ocrStatusCore, 5);
else if (m.status === "recognizing text" && !ocrIsPdf()) ocrSetStatus(dict.ocrStatusRecognizing, 30 + Math.round((m.progress||0)*70));
}});
return ocrWorker;
}
async function pdfProcessPages(dict, pages){
const segments = []; let failed = 0;
for (let i = 0; i < pages.length; i++){
if (ocrCancelled) break;
const pageNo = pages[i];
ocrSetStatus(dict.pdfPageProgress.replace("{page}", i+1).replace("{total}", pages.length),
Math.round(i/pages.length*100));
try{
const page = await pdfDoc.getPage(pageNo);
const tc = await page.getTextContent();
const layerText = pdfTextFromItems(tc.items);
let text, source;
if (layerText.replace(/\s/g, "").length >= PDF_TEXT_MIN_CHARS){
text = layerText; source = dict.pdfSourceText;
}else{
if (ocrCancelled) break;
const base = page.getViewport({scale: 1});
const scale = Math.min(2.5, 2200 / Math.max(base.width, 1));
const viewport = page.getViewport({scale});
const canvas = document.createElement("canvas");
canvas.width = Math.ceil(viewport.width); canvas.height = Math.ceil(viewport.height);
await page.render({canvasContext: canvas.getContext("2d"), viewport}).promise;
if (ocrCancelled) break;
const imgBlob = await new Promise(res=>canvas.toBlob(res, "image/png"));
if (!imgBlob) throw new Error("render-fail");
const worker = await ocrEnsureWorker(dict);
if (ocrCancelled) break;
const { data } = await Promise.race([worker.recognize(imgBlob), ocrCancelPromise]);
text = (data && data.text ? data.text : "").trim();
source = dict.pdfSourceOcr;
}
segments.push("【" + dict.pdfPageHeading.replace("{page}", pageNo).replace("{source}", source) + "】\n" + text);
}catch(e){
if (ocrCancelled) break;
failed++;
segments.push("【" + dict.pdfPageHeading.replace("{page}", pageNo).replace("{source}", dict.pdfPageFail) + "】");
}
}
return { text: segments.join("\n\n"), failed, done: segments.length };
}
async function ocrRun(){
if (ocrRunning || !ocrMeta) return;
const dict = t(); const meta = ocrMeta;
const isPdf = ocrIsPdf();
let pages = null;
if (isPdf){
if (!pdfDoc || pdfDocMetaId !== meta.id){ ocrSetStatus(dict.pdfLoading); return; }
pages = parsePageRange($("#pdfFrom").value, $("#pdfTo").value, pdfTotalPages);
if (!pages){ ocrSetStatus(dict.pdfRangeBad.replace("{total}", pdfTotalPages)); return; }
}
// Encrypted vault files: password decrypts in memory on this device only
let blob = null;
if (!isPdf){ try{ blob = await vaultGetBlob(meta); }catch(e){ return; } }
else if (meta.encrypted){
const pw = vaultRequirePassword(); if (!pw) return;
}
ocrRunning = true; ocrCancelled = false;
ocrSetRunningUI(true);
$("#ocrReview").classList.add("hidden");
ocrSetStatus(dict.ocrStatusEngine, 2);
const cancelPromise = new Promise((_, reject)=>{ ocrCancelReject = reject; });
ocrCancelPromise = cancelPromise;
cancelPromise.catch(()=>{}); // races still see the rejection; avoids unhandled rejection when PDF cancel is flag-only
const job = (async ()=>{
if (isPdf) return pdfProcessPages(dict, pages);
const worker = await ocrEnsureWorker(dict);
if (ocrCancelled){ const w = ocrWorker; ocrWorker = null; try{ await w.terminate(); }catch(e){} throw new Error("cancelled"); }
const { data } = await worker.recognize(blob);
return { text: (data && data.text ? data.text : "").trim(), failed: 0, done: 1 };
})();
// PDF jobs check the cancel flag between pages so finished pages are kept;
// image jobs use the race so Cancel stops a long recognition at once.
try{
const result = isPdf ? await job : await Promise.race([job, cancelPromise]);
const text = result.text || "";
if (text){
$("#ocrText").value = text;
$("#ocrReview").classList.remove("hidden");
}
if (ocrCancelled) ocrSetStatus(dict.ocrCancelled);
else if (!text.replace(/【[^】]*】/g, "").trim()) ocrSetStatus(dict.ocrEmpty, 100);
else if (result.failed) ocrSetStatus(dict.pdfDonePartial.replace("{failed}", result.failed), 100);
else ocrSetStatus(dict.ocrDone, 100);
if (ocrCancelled) $("#ocrProgress").classList.add("hidden");
}catch(e){
ocrSetStatus(ocrCancelled ? dict.ocrCancelled : dict.ocrFail);
$("#ocrProgress").classList.add("hidden");
}finally{
ocrRunning = false; ocrCancelReject = null; ocrCancelPromise = null;
ocrSetRunningUI(false);
if (ocrWorker){ const w = ocrWorker; ocrWorker = null; try{ await w.terminate(); }catch(e){} }
}
}
$("#ocrStart").addEventListener("click", ocrRun);
$("#pdfLoadBtn").addEventListener("click", pdfLoadPages);
$("#ocrCancel").addEventListener("click", ()=>{
ocrCancelled = true;
if (ocrCancelReject) ocrCancelReject(new Error("cancelled"));
if (ocrWorker){ const w = ocrWorker; ocrWorker = null; w.terminate().catch(()=>{}); }
});
$("#ocrClose").addEventListener("click", ()=>{ $("#ocrPanel").classList.add("hidden"); pdfCloseDoc(); $("#pdfPassword").value = ""; });
$("#ocrLang").addEventListener("change", ocrUpdateHint);
async function ocrSave(kind){
const dict = t(); const p = profile();
const text = $("#ocrText").value.trim().slice(0, 20000);
if (!text || !ocrMeta) return;
const doSave = async ()=>{
if (kind === "note"){
const doc = (p.documents||[]).find(d=>d.id===ocrMeta.docId);
if (!doc){ toast(dict.ocrNoLinkedDoc); return; }
doc.ocrNote = text; save(); renderDocs(); toast(dict.ocrSavedNote);
}else{
ocrMeta.ocrText = text;
try{
await vaultTx(["meta"], "readwrite", tx=>{ tx.objectStore("meta").put(ocrMeta); });
const cached = vaultMetaCache.find(m=>m.id===ocrMeta.id);
if (cached) cached.ocrText = text;
toast(dict.ocrSavedIndex);
await renderVault();
}catch(e){ toast(dict.vaultQuotaFail); }
}
};
// Saving OCR text from an encrypted file stores plain text: say so first
if (ocrMeta.encrypted) askConfirm(dict.ocrPlainWarn, doSave); else doSave();
}
$("#ocrSaveNote").addEventListener("click", ()=>ocrSave("note"));
$("#ocrSaveIndex").addEventListener("click", ()=>ocrSave("index"));
$("#ocrCopyText").addEventListener("click", async ()=>{
try{ await navigator.clipboard.writeText($("#ocrText").value); toast(t().copied); }
catch(e){ toast(t().copyFail); }
});

function renderAll(){
applyI18n(); applyPrefs(); renderProfiles(); renderForm(); renderStarters();
renderChecklist(); renderMeetings(); renderReviews(); renderDocs(); renderOnePage(); renderIcsPreview(); renderBackupHealth(); renderVoiceButtons(); renderVault();
}
renderAll();
showSection("home");
checkUpdate();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")){
navigator.serviceWorker.register("sw.js").catch(()=>{});
}
if (location.search.includes("selftest")){
const d = document.createElement("div"); d.id = "selftest";
d.textContent = JSON.stringify({innerWidth: window.innerWidth,
scrollWidth: document.documentElement.scrollWidth,
overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
lang: state.lang, profiles: state.profiles.length});
document.body.appendChild(d);
}

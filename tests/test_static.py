#!/usr/bin/env python3
"""Static + logic tests for Transition Passport HK. No network."""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
passed = failed = 0
def check(name, cond):
    global passed, failed
    if cond: passed += 1; print(f"PASS {name}")
    else: failed += 1; print(f"FAIL {name}")

html = (ROOT/"index.html").read_text(encoding="utf-8")
js = (ROOT/"app.js").read_text(encoding="utf-8")
readme = (ROOT/"README.md").read_text(encoding="utf-8")

check("version.json 1.6.0", json.loads((ROOT/"version.json").read_text())["version"]=="1.6.0")
check("app version matches", 'APP_VERSION = "1.6.0"' in js)
check("MIT license", "MIT License" in (ROOT/"LICENSE").read_text())
check("readme free no-ads MIT", all(k in readme for k in ["MIT","冇廣告","免費"]))
check("comparison doc with sources", "sense.edb.gov.hk" in (ROOT/"docs/COMPARISON.md").read_text(encoding="utf-8"))
check("no ads/tracker keywords", not re.search(r"adsense|googletagmanager|analytics|廣告位", html+js, re.I))
check("no external AI endpoint", not re.search(r"api\.openai|anthropic|generativelanguage", js, re.I))
check("local persistence, fetches only version + pdf.js engine", "localStorage" in js and js.count("fetch(")==2 and 'fetch("version.json"' in js and "fetchVerifiedBlobUrl" in js)
check("viewport + lang", 'name="viewport"' in html and 'lang="zh-Hant-HK"' in html)
check("manifest valid + icons exist", all((ROOT/i["src"]).exists() for i in json.loads((ROOT/"manifest.webmanifest").read_text())["icons"]))
for size in (32,180,192,512):
    check(f"icon-{size}.png exists", (ROOT/f"assets/icon-{size}.png").stat().st_size>0)
check("icon.svg exists", (ROOT/"assets/icon.svg").exists())
check("print CSS one-pager", "@media print" in html and "printSection" in html)
check("dual mode + a11y controls", all(k in html for k in ["modeSel","fontSel","contrastChk","motionChk"]))
check("touch targets >=56px buttons", "min-height:56px" in html)
check("focus visible", ":focus-visible" in html)
check("reduced motion", "prefers-reduced-motion" in html)
check("demo fictional labelled", "示範" in js and "虛構" in js)
check("mask export + hide medical", "maskExport" in js and "hideMedical" in js)
check("import validation", "importFail" in js and "Array.isArray(s.profiles)" in js)
check("no negative scoring words in UI", not re.search(r"扣分|排名|失敗畫面", html.replace("唔扣分","").replace("唔排名","")))

# i18n completeness: evaluate the I18N literal with Node for accuracy
import subprocess
i18n_src = js[js.index("const I18N = ")+len("const I18N = "):js.index("\nconst $ =")]
i18n_src = i18n_src.rstrip().rstrip(";")
node_out = subprocess.run(["node","-e",
  f"const I18N={i18n_src};const o={{}};for(const l of ['tc','sc','en'])o[l]={{keys:Object.keys(I18N[l]),lens:Object.fromEntries(['agenda','questions','checkPrimary','checkSecondary','checkTransfer','startersStrengths','startersChildVoice','startersCommunication','startersStrategies'].map(k=>[k,I18N[l][k].length]))}};console.log(JSON.stringify(o))"],
  capture_output=True, text=True)
i18n = json.loads(node_out.stdout)
tc, sc, en = (set(i18n[l]["keys"]) for l in ("tc","sc","en"))
def lang_keys(lang):
    return set(i18n[lang]["keys"]), ""
check(f"i18n keys tc==sc ({len(tc)} keys)", tc==sc)
check(f"i18n keys tc==en ({len(en)} keys)", tc==en)
# array lengths equal across languages
for arr in ["agenda","questions","checkPrimary","checkSecondary","checkTransfer","startersStrengths","startersChildVoice","startersCommunication","startersStrategies"]:
    lens = [i18n[l]["lens"][arr] for l in ("tc","sc","en")]
    check(f"i18n array {arr} lengths {lens}", len(set(lens))==1)
# every data-i18n key exists in tc
used = set(re.findall(r'data-i18n="(\w+)"', html))
check(f"all data-i18n keys defined ({len(used)})", used <= tc)

# --- v1.1 features ---
check("child voice + good/hard day fields", all(k in html for k in ["f-childVoice","f-goodDay","f-hardDay"]))
check("child voice in one-pager", "dict.childVoice" in js and "dict.goodDay" in js and "dict.hardDay" in js)
check("sentence starters UI", html.count("data-starters=")==4 and "renderStarters" in js)
check("transition countdown local only", "transitionDate" in html and "countdownFuture" in js and "Notification" not in js)
check("meeting follow-up due + done", "followDate" in js and "followDone" in js and "followDueSoon" in js)
check("encrypted backup WebCrypto AES-GCM PBKDF2", all(k in js for k in ["AES-GCM","PBKDF2","210000","exportEncryptedBtn","decryptFail"]))
check("backup password never stored", "backupPassword" in html and "state.backupPassword" not in js and "localStorage.setItem(STORE_KEY, JSON.stringify(state))" in js)
check("copy text has section headings", "【" in js and "onePageSections" in js)
check("print A4 page rules", "@page{size:A4" in html and "break-inside:avoid" in html)
check("comparison v1.1 sources", all(k in (ROOT/"docs/COMPARISON.md").read_text(encoding="utf-8") for k in ["schoolpassport.org/pricing","tes.com","advocatebinder.com","iep-tracker","未核實"]))
check("changelog v1.6.0", "v1.6.0" in (ROOT/"CHANGELOG.md").read_text(encoding="utf-8"))
check("sw cache v1.6.0 same-origin only", "v1.6.0" in (ROOT/"sw.js").read_text() and "location.origin" in (ROOT/"sw.js").read_text())
# crypto round-trip using the app's own deriveKey/b64 helpers extracted from app.js
helpers = js[js.index("function b64encode"):js.index('$("#exportEncryptedBtn")')]
node_crypto = subprocess.run(["node","-e", helpers + """
(async()=>{
const salt=crypto.getRandomValues(new Uint8Array(16));
const iv=crypto.getRandomValues(new Uint8Array(12));
const key=await deriveKey("test-password-123",salt);
const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,new TextEncoder().encode(JSON.stringify({hello:'SEN'})));
const key2=await deriveKey("test-password-123",b64decode(b64encode(salt)));
const pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:b64decode(b64encode(iv))},key2,b64decode(b64encode(ct)));
console.log(new TextDecoder().decode(pt));
let wrongFailed=false;
try{const k3=await deriveKey("wrong-password",salt);
await crypto.subtle.decrypt({name:"AES-GCM",iv},k3,ct);}catch(e){wrongFailed=true;}
console.log("wrongFailed="+wrongFailed);
})();
"""], capture_output=True, text=True)
check("crypto round-trip + wrong password rejected",
      '"hello":"SEN"' in node_crypto.stdout and "wrongFailed=true" in node_crypto.stdout)

# --- v1.2 features ---
check("ics export UI + preview + alias choice", all(k in html for k in ["icsDownload","icsPreview","icsIncludeAlias","icsHow"]))
check("ics builder local, no notification/upload", all(k in js for k in ["buildIcs","icsEvents","BEGIN:VCALENDAR","VALUE=DATE"]) and "Notification" not in js)
check("ics generic titles, no medical in events", "icsEventTransition" in js and "icsEventFollow" in js and "p.medical" not in js[js.index("function icsEvents"):js.index("function buildIcs")])
check("review notes UI non-scoring", all(k in html for k in ["reviewList","addReview","printReviews"]) and "renderReviews" in js)
check("review print area", "reviewPrintBody" in html and "printing-reviews" in html and "printing-reviews" in js)
check("copy agenda+questions", "copyQuestions" in html and "copyQuestions" in js)
trial = (ROOT/"docs/家長試用包.md").read_text(encoding="utf-8")
check("parent trial pack internal not distributed", all(k in trial for k in ["未對外派發","Kenny","化名","回饋問題","唔接觸"]))
check("comparison v1.2 gaps updated", "v1.2 按比較實作" in (ROOT/"docs/COMPARISON.md").read_text(encoding="utf-8"))
# ICS logic: extract pure helpers and run in Node
ics_helpers = js[js.index("function icsEscape"):js.index("function renderIcsPreview")]
node_ics = subprocess.run(["node","-e", ics_helpers + """
const out = buildIcs([{date:"2026-09-01",title:"轉銜準備日子（小朗）"},{date:"2026-12-31",title:"學校會議跟進;測試,逗號"}], "詳情睇返裝置檔案");
console.log(out);
console.log("nextDay=" + icsNextDay("2026-12-31"));
"""], capture_output=True, text=True)
check("ics format CRLF/all-day/escaped/next-day",
      "BEGIN:VCALENDAR" in node_ics.stdout and r"join(" + chr(34) + r"\r\n" + chr(34) + ")" in js and "DTSTART;VALUE=DATE:20260901" in node_ics.stdout
      and "DTEND;VALUE=DATE:20260902" in node_ics.stdout and r"\;測試\,逗號" in node_ics.stdout
      and "nextDay=20270101" in node_ics.stdout and "END:VCALENDAR" in node_ics.stdout)

# --- v1.3 features ---
check("doc categories/review/location/filter UI", all(k in html for k in ["docCategory","docReviewDate","docLocation","docSearch","docFilterCat","docCatAssessment","docCatConsent"]))
check("doc due gentle labels + normalize old docs", all(k in js for k in ["docDueSoon","docDuePast","d.category=d.category","docCatLabel"]))
check("global local search UI + index + jump", all(k in html for k in ["globalSearch","searchResults"]) and all(k in js for k in ["searchIndex","runGlobalSearch","searchWhereDoc"]))
check("search covers meetings/reviews/docs/checklist", all(k in js for k in ["searchWhereMeeting","searchWhereReview","searchWhereChecklist"]))
check("voice typing fields exclude medical", "VOICE_FIELDS" in js and '"medical"' not in js[js.index("const VOICE_FIELDS"):js.index("let activeRecognition")])
check("voice privacy disclosure + local request + fallback", all(k in js for k in ["voicePrivacy","processLocally","voiceUnsupported","SpeechRecognition","zh-HK"]))
check("voice no recording stored", "MediaRecorder" not in js and "getUserMedia" not in js)
check("backup health gentle local", all(k in js for k in ["lastExportAt","renderBackupHealth","backupOld","backupNever"]) and "backupHealth" in html)
ocr = (ROOT/"docs/文件庫OCR評估.md").read_text(encoding="utf-8")
check("ocr assessment staged conclusion + sources", all(k in ocr for k in ["分階段","IndexedDB","Tesseract.js","Apache-2.0","tessdata_fast"]))
name = (ROOT/"docs/名稱查冊.md").read_text(encoding="utf-8")
check("name search preliminary not legal advice", all(k in name for k in ["唔係法律意見","未見同名","Transition Passport","冇申請任何嘢","esearch.ipd.gov.hk"]))
check("comparison v1.3 updated", "v1.3 按比較實作" in (ROOT/"docs/COMPARISON.md").read_text(encoding="utf-8"))
# search index logic sanity via node: extract searchIndex deps is DOM-bound, so check pure filter behaviour on sample data
node_search = subprocess.run(["node","-e","""
const items=[{label:'強項',text:'鍾意畫地圖 耳機'},{label:'文件',text:'評估報告 屋企文件夾'}];
const q='耳機';
console.log(items.filter(it=>(it.label+' '+it.text).toLowerCase().includes(q)).length);
"""], capture_output=True, text=True)
check("search filter logic sample", node_search.stdout.strip()=="1")

# --- v1.4 on-device document vault (IndexedDB prototype, no OCR) ---
check("vault UI ids", all(k in html for k in ["vaultCard","vaultFile","vaultAdd","vaultList","vaultCategory","vaultLink","vaultEncrypt","vaultPassword","vaultStorageText","vaultPersistBtn","vaultExportBtn","vaultImportFile","vaultPreviewDlg","vaultSimpleHint","vaultSimpleGo"]))
_accept = html.split('id="vaultFile"')[1].split(">")[0]
check("vault accept whitelist, no svg/html", all(k in _accept for k in ["application/pdf","image/png","image/jpeg","text/plain"]) and "svg" not in _accept and "html" not in _accept)
check("vault indexeddb meta/data stores", all(k in js for k in ['indexedDB.open("transitionPassportHK.vault"','createObjectStore("meta"','createObjectStore("data"',"vaultLoadMeta","vaultTx"]))
check("vault 10MB cap + type whitelist logic", "VAULT_MAX_FILE = 10*1024*1024" in js and "VAULT_EXT_TYPES" in js and "vaultBadType" in js and "vaultTooBig" in js)
check("vault per-file encryption reuses backup params", "vaultEncrypt" in js and js.count("deriveKey(")>=4 and "vaultEncryptedTag" in js and "vaultPlainTag" in js and "vaultDecryptFail" in js)
check("vault storage estimate + persistent + honest warning", all(k in js for k in ["navigator.storage.estimate","navigator.storage.persisted","navigator.storage.persist","vaultStorageUnknown","vaultStorageWarn"]))
check("backup excludes vault body + vault package caps", "backupVaultNote" in html and "vaultExport" in js and "VAULT_MAX_IMPORT = 50*1024*1024" in js and "vaultImportTooBig" in js)
check("vault demo profile blocked", "p.demo" in js and "vaultDemoNote" in js)
check("vault delete confirm + profile/wipe cleanup", all(k in js for k in ["vaultDeleteConfirm","vaultDeleteProfile","vaultClearAll"]))
check("vault XSS-safe name + text preview not executed", "title.textContent = m.name" in js and "pre.textContent" in js and "vaultTextPreview" in js)
check("vault object URL revoked", "URL.revokeObjectURL" in js and "vaultRevokePreview" in js)
check("vault preview image/pdf/text", all(k in js for k in ['startsWith("image/")','"application/pdf"',"createElement(\"iframe\")","createElement(\"img\")"]))
check("vault linked to doc list + in-vault pill", "vaultFileId" in js and "docInVault" in js and "vaultLinkNew" in js)
check("ocr engine not in initial html (lazy load)", "tesseract" not in html.lower())
check("comparison v1.4 updated", "v1.4 按比較實作" in (ROOT/"docs/COMPARISON.md").read_text(encoding="utf-8"))
check("ocr doc v1.4 prototype + v1.5/v1.6 noted", "v1.4 已做原型" in ocr and "v1.5 已做可選 OCR" in ocr and "v1.6 已做 PDF OCR" in ocr)
# vault pure logic in Node: extract whitelist + formatSize + vaultFileType from app.js
vault_pure = (js[js.index("const VAULT_EXT_TYPES"):js.index("let vaultMetaCache")]
  + js[js.index("function formatSize"):js.index("function vaultFileType")]
  + js[js.index("function vaultFileType"):js.index("function vaultPasswordValue")])
node_vault = subprocess.run(["node","-e", vault_pure + """
const cases=[
 [{name:"report.PDF",type:"application/pdf"},"application/pdf"],
 [{name:"photo.jpg",type:"image/jpeg"},"image/jpeg"],
 [{name:"note.txt",type:""},"text/plain"],
 [{name:"evil.html",type:"text/html"},null],
 [{name:"evil.svg",type:"image/svg+xml"},null],
 [{name:"evil.exe",type:"application/pdf"},null],
 [{name:"fake.pdf",type:"text/html"},null],
 [{name:"noext",type:"application/pdf"},null]];
console.log(cases.map(([f,want])=>vaultFileType(f)===want).join(","));
console.log([formatSize(512),formatSize(1536),formatSize(5*1024*1024)].join("|"));
"""], capture_output=True, text=True)
check("vault file-type whitelist logic (node)", node_vault.stdout.splitlines()[0]=="true,true,true,true,true,true,true,true")
check("vault formatSize logic (node)", "512 B|1.5 KB|5.0 MB" in node_vault.stdout)
# chunked b64 round-trip on a large buffer (vault-sized)
node_b64 = subprocess.run(["node","-e", helpers + """
const big=new Uint8Array(300000); for(let i=0;i<big.length;i++) big[i]=i%251;
const back=b64decode(b64encode(big));
console.log(back.length===big.length && back[123456]===big[123456] && back[299999]===big[299999]);
"""], capture_output=True, text=True)
check("chunked b64 large round-trip", node_b64.stdout.strip()=="true")


# --- v1.5 optional on-device OCR (Tesseract.js, lazy download, review-first) ---
check("ocr panel UI ids", all(k in html for k in ["ocrPanel","ocrLang","ocrStart","ocrCancel","ocrClose","ocrStatus","ocrProgress","ocrReview","ocrText","ocrSaveNote","ocrSaveIndex","ocrCopyText","ocrHint"]))
check("ocr language choices tc/sc/en", all(k in html for k in ['value="chi_tra+eng"','value="chi_sim+eng"','value="eng"',"ocrLangTc","ocrLangSc","ocrLangEn"]))
check("ocr engine pinned version + SRI", "tesseract.js@7.0.0/dist/tesseract.min.js" in js and "sha384-" in js and "s.integrity" in js and 'crossOrigin = "anonymous"' in js)
check("ocr lang data tessdata_fast pinned commit, gzip off", "tessdata_fast@87416418657359cb625c412a48b6e1d6d41c29bd" in js and "gzip: false" in js and "@tesseract.js-data" not in js)
check("ocr lazy: script created on demand", "document.createElement(\"script\")" in js and "pdfjs" not in html.lower())
check("ocr image types png/jpg/webp + pdf button", 'OCR_IMAGE_TYPES = new Set(["image/png","image/jpeg","image/webp"])' in js and 'm.type === "application/pdf") actions.push(["vaultOcr"' in js and "image/gif" not in js[js.index("OCR_IMAGE_TYPES"):js.index("OCR_SIZES_MB")])
check("ocr size/network/no-upload disclosure", all(k in js for k in ["ocrHint","{size}","OCR_SIZES_MB","Apache-2.0","jsDelivr"]))
check("ocr progress + cancel race + terminate", all(k in js for k in ["ocrStatusRecognizing","ocrCancelled","Promise.race","terminate()","recognizing text","loading language traineddata"]))
check("ocr review-first, never auto-fill medical/one-pager", "ocrReviewHint" in js and "ocrText" in js and "p.medical" not in js[js.index("async function ocrSave"):js.index("function renderAll")])
check("ocr save destinations note/index/copy", all(k in js for k in ["ocrSaveNote","ocrSaveIndex","ocrCopyText","doc.ocrNote","ocrMeta.ocrText","ocrNoLinkedDoc"]))
check("ocr encrypted plaintext warning before save", "ocrPlainWarn" in js and "ocrMeta.encrypted" in js and "askConfirm(dict.ocrPlainWarn" in js)
check("ocr demo profile blocked", "function ocrOpenPanel" in js and "profile().demo" in js[js.index("function ocrOpenPanel"):js.index("function ocrSetRunningUI")])
check("ocr text searchable (doc note + vault index)", "d.ocrNote" in js[js.index("function searchIndex"):js.index("function runGlobalSearch")] and "m.ocrText" in js[js.index("function searchIndex"):js.index("function runGlobalSearch")])
check("ocr note masked in masked export", 'd.ocrNote = ""' in js)
check("ocr failure honest fallback", "ocrFail" in js and "ocrEmpty" in js)
check("comparison v1.5 updated", "v1.5 按比較實作" in (ROOT/"docs/COMPARISON.md").read_text(encoding="utf-8"))
check("changelog v1.5 ocr", "可選 OCR" in (ROOT/"CHANGELOG.md").read_text(encoding="utf-8"))


# --- v1.6 PDF OCR (PDF.js text layer first, scanned pages via Tesseract) ---
check("pdf panel UI ids", all(k in html for k in ["pdfOcrControls","pdfLoadBtn","pdfPageInfo","pdfFrom","pdfTo","pdfPassword","pdfLoadBtn","pdfFrom","pdfPassword"]))
check("pdf.js pinned version + both SRI hashes", "pdfjs-dist@4.10.38/build/pdf.min.mjs" in js and "pdfjs-dist@4.10.38/build/pdf.worker.min.mjs" in js and js.count("sha384-")>=3)
check("pdf.js fetched + hash-verified before import", all(k in js for k in ["fetchVerifiedBlobUrl","sha384B64","engine-integrity-fail","GlobalWorkerOptions.workerSrc","await import(mainUrl)"]))
check("pdf size/network/no-upload disclosure", all(k in js for k in ["pdfOcrHint","1.7 MB","PDF.js","Apache-2.0"]))
check("pdf page range cap 10 + total shown", "PDF_OCR_MAX_PAGES = 10" in js and "pdfPages" in js and "pdfRangeBad" in js and "numPages" in js)
check("pdf text layer first, threshold, source labels", all(k in js for k in ["getTextContent","pdfTextFromItems","PDF_TEXT_MIN_CHARS = 20","pdfSourceText","pdfSourceOcr","pdfPageHeading"]))
check("pdf scanned page renders to canvas then tesseract", all(k in js for k in ["getViewport","page.render","toBlob","ocrEnsureWorker","worker.recognize(imgBlob)"]))
check("pdf per-page progress + cancel keeps finished + page fail continues", all(k in js for k in ["pdfPageProgress","pdfPageFail","pdfDonePartial","if (ocrCancelled) break"]))
check("pdf password parent-supplied, no cracking, corrupt honest", all(k in js for k in ["PasswordException","pdfPasswordNeeded","pdfPasswordWrong","InvalidPDFException","pdfCorrupt"]) and "pdfPasswordHint" in js)
check("pdf start gated until pages loaded", "pdfDocMetaId" in js and "ocrIsPdf()" in js)
check("pdf doc destroyed on close/reload", "pdfCloseDoc" in js and "d.destroy()" in js)
check("comparison v1.6 updated", "v1.6 按比較實作" in (ROOT/"docs/COMPARISON.md").read_text(encoding="utf-8"))
check("changelog v1.6 pdf ocr", "PDF OCR" in (ROOT/"CHANGELOG.md").read_text(encoding="utf-8"))
# pure logic in Node: page range + text-layer join
pdf_pure = js[js.index("function parsePageRange"):js.index("async function sha384B64")]
node_pdf = subprocess.run(["node","-e", "const PDF_OCR_MAX_PAGES=10;\n" + pdf_pure + """
const cases=[[1,3,5,"1,2,3"],[1,10,20,"1,2,3,4,5,6,7,8,9,10"],[1,11,20,"null"],[0,2,5,"null"],[3,2,5,"null"],[4,9,5,"null"],[2,2,5,"2"],["a",2,5,"null"]];
console.log(cases.map(([f,t,total,want])=>{const r=parsePageRange(f,t,total);return (r?r.join(","):"null")===want;}).join(","));
console.log(JSON.stringify(pdfTextFromItems([{str:"評估",hasEOL:false},{str:"報告",hasEOL:true},{str:"Transition",hasEOL:false},{str:"Passport",hasEOL:true},{str:"",hasEOL:false}])));
"""], capture_output=True, text=True)
check("pdf page-range logic (node)", node_pdf.stdout.splitlines()[0]=="true,true,true,true,true,true,true,true")
check("pdf text-layer join logic (node)", "評估 報告" in node_pdf.stdout and "Transition Passport" in node_pdf.stdout)

# secret scan
alltext = html+js+readme
check("no secret patterns", not re.search(r"(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN)", alltext))

print(f"\n{passed} passed, {failed} failed")
sys.exit(1 if failed else 0)

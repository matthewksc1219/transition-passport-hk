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

check("version.json 1.0.0", json.loads((ROOT/"version.json").read_text())["version"]=="1.0.0")
check("app version matches", 'APP_VERSION = "1.0.0"' in js)
check("MIT license", "MIT License" in (ROOT/"LICENSE").read_text())
check("readme free no-ads MIT", all(k in readme for k in ["MIT","冇廣告","免費"]))
check("comparison doc with sources", "sense.edb.gov.hk" in (ROOT/"docs/COMPARISON.md").read_text(encoding="utf-8"))
check("no ads/tracker keywords", not re.search(r"adsense|googletagmanager|analytics|廣告位", html+js, re.I))
check("no external AI endpoint", not re.search(r"api\.openai|anthropic|generativelanguage", js, re.I))
check("localStorage only persistence", "localStorage" in js and "fetch(" in js and js.count("fetch(")==1)  # only version check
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
check("no negative scoring words in UI", not re.search(r"扣分|排名|失敗畫面", html.replace("唔扣分","")))

# i18n completeness: evaluate the I18N literal with Node for accuracy
import subprocess
i18n_src = js[js.index("const I18N = ")+len("const I18N = "):js.index("\nconst $ =")]
i18n_src = i18n_src.rstrip().rstrip(";")
node_out = subprocess.run(["node","-e",
  f"const I18N={i18n_src};const o={{}};for(const l of ['tc','sc','en'])o[l]={{keys:Object.keys(I18N[l]),lens:Object.fromEntries(['agenda','questions','checkPrimary','checkSecondary','checkTransfer'].map(k=>[k,I18N[l][k].length]))}};console.log(JSON.stringify(o))"],
  capture_output=True, text=True)
i18n = json.loads(node_out.stdout)
tc, sc, en = (set(i18n[l]["keys"]) for l in ("tc","sc","en"))
def lang_keys(lang):
    return set(i18n[lang]["keys"]), ""
check(f"i18n keys tc==sc ({len(tc)} keys)", tc==sc)
check(f"i18n keys tc==en ({len(en)} keys)", tc==en)
# array lengths equal across languages
for arr in ["agenda","questions","checkPrimary","checkSecondary","checkTransfer"]:
    lens = [i18n[l]["lens"][arr] for l in ("tc","sc","en")]
    check(f"i18n array {arr} lengths {lens}", len(set(lens))==1)
# every data-i18n key exists in tc
used = set(re.findall(r'data-i18n="(\w+)"', html))
check(f"all data-i18n keys defined ({len(used)})", used <= tc)
# secret scan
alltext = html+js+readme
check("no secret patterns", not re.search(r"(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN)", alltext))

print(f"\n{passed} passed, {failed} failed")
sys.exit(1 if failed else 0)

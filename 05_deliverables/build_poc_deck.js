// PoC Evidence Pack - InsecureBankv2 live dynamic assessment
const pptxgen = require("pptxgenjs");
const p = new pptxgen();
p.layout = "LAYOUT_WIDE";
p.title = "InsecureBankv2 - Live PoC Evidence Pack";
const INK="0E1B2A", NAVY="16274A", TEAL="15A79B", HIGH="D7382E", MED="E0902A", LOW="2E9E57", MUTE="6B7A90", MIST="F2F5FA", MIST2="E7EDF6";
const HEAD="Cambria", BODY="Calibri";
const S="D:/mobile-banking-security/06_poc_screenshots/";

p.defineSlideMaster({ title:"D", background:{color:NAVY} });
p.defineSlideMaster({ title:"L", background:{color:"FFFFFF"},
  objects:[{ text:{ text:"InsecureBankv2 - Live PoC Evidence  ·  CONFIDENTIAL", options:{x:0.5,y:7.08,w:9,h:0.3,fontFace:BODY,fontSize:9,color:MUTE,isTextBox:true} } }],
  slideNumber:{x:12.5,y:7.05,w:0.6,h:0.3,fontFace:BODY,fontSize:9,color:MUTE} });

function tb(s,t,o){ s.addText(t,Object.assign({isTextBox:true,fontFace:BODY},o)); }
function head(s,t,k){ if(k) tb(s,k.toUpperCase(),{x:0.5,y:0.32,w:11,h:0.3,fontSize:12,bold:true,color:TEAL,charSpacing:2});
  tb(s,t,{x:0.5,y:0.6,w:12.3,h:0.7,fontFace:HEAD,fontSize:26,bold:true,color:INK}); }
function chip(s,x,y,t,c){ s.addShape(p.ShapeType.roundRect,{x,y,w:1.0,h:0.3,rectRadius:0.14,fill:{color:c},line:{type:"none"}});
  tb(s,t,{x,y:y-0.005,w:1.0,h:0.31,fontSize:10,bold:true,color:"FFFFFF",align:"center",valign:"middle",margin:0}); }
function cap(s,x,y,w,t){ tb(s,t,{x,y,w,h:0.9,fontSize:11.5,color:INK,valign:"top"}); }
function img(s,path,o){ s.addImage(Object.assign({path:S+path, sizing:{type:"contain",w:o.w,h:o.h}},o)); }
function frame(s,x,y,w,h){ s.addShape(p.ShapeType.rect,{x:x-0.03,y:y-0.03,w:w+0.06,h:h+0.06,fill:{color:MIST},line:{color:MIST2,width:1}}); }

// TITLE
(()=>{ const s=p.addSlide({masterName:"D"});
  s.addShape(p.ShapeType.rect,{x:0,y:0,w:13.33,h:0.16,fill:{color:TEAL},line:{type:"none"}});
  tb(s,"LIVE PROOF-OF-CONCEPT EVIDENCE PACK",{x:0.7,y:1.7,w:12,h:0.4,fontSize:14,bold:true,color:TEAL,charSpacing:3});
  tb(s,"InsecureBankv2 — Dynamic Security Assessment",{x:0.68,y:2.2,w:12,h:1.0,fontFace:HEAD,fontSize:38,bold:true,color:"FFFFFF"});
  tb(s,"Executed on a rooted Android 14 emulator and Windows 11 host using the recommended open-source toolchain",{x:0.7,y:3.5,w:12,h:0.5,fontSize:15,color:"C7D5EC"});
  const t=[["Tools","MobSF · QARK · OWASP ZAP · Burp Suite CE · adb/content · host crypto"],["Device","Pixel 8 Pro AVD · Android 14 · rooted (adb root)"],["Evidence","Real Windows + emulator screenshots · 12 findings demonstrated"],["Date","2026-11-16"]];
  let y=4.5; t.forEach(r=>{ tb(s,r[0].toUpperCase(),{x:0.7,y,w:3,h:0.28,fontSize:10,bold:true,color:TEAL,charSpacing:1.5});
    tb(s,r[1],{x:3.2,y:y-0.02,w:9.4,h:0.32,fontSize:12.5,bold:true,color:"FFFFFF"}); y+=0.5; }); })();

// MobSF
(()=>{ const s=p.addSlide({masterName:"L"}); head(s,"MobSF — automated static analysis","Tool 1 · MobSF");
  chip(s,0.5,1.35,"EXECUTED",LOW);
  frame(s,0.5,1.85,8.4,4.7); img(s,"mobsf_appsec_scorecard.png",{x:0.5,y:1.85,w:8.4,h:4.7});
  tb(s,"AppSec Scorecard",{x:9.1,y:1.9,w:3.8,h:0.4,fontFace:HEAD,fontSize:16,bold:true,color:INK});
  s.addText([
    {text:"Security score 14/100-band: 28/100",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:6}},
    {text:"Risk grade F (Critical)",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:6}},
    {text:"7 High findings: Janus, debuggable=true, StrandHogg 2.0 on all 4 exported activities",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:6}},
    {text:"3 user/device trackers detected",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:6}},
  ],{x:9.1,y:2.4,w:3.8,h:3.8,isTextBox:true,fontFace:BODY,fontSize:12.5,color:INK,valign:"top"});
  tb(s,"Full REST scan of InsecureBankv2.apk; JSON + dashboard retained.",{x:9.1,y:5.9,w:3.8,h:0.6,fontSize:10.5,italic:true,color:MUTE}); })();

// QARK
(()=>{ const s=p.addSlide({masterName:"L"}); head(s,"QARK — Android source vulnerability scan","Tool 2 · QARK");
  chip(s,0.5,1.35,"EXECUTED",LOW);
  frame(s,0.5,1.85,8.6,4.7); img(s,"qark_report.png",{x:0.5,y:1.85,w:8.6,h:4.7});
  tb(s,"Confirmed issues",{x:9.3,y:1.9,w:3.6,h:0.4,fontFace:HEAD,fontSize:16,bold:true,color:INK});
  s.addText([
    {text:"World-readable file (MyBroadCastReceiver)",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:5}},
    {text:"Insecure WebView: JS on, file & content access (ViewStatement)",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:5}},
    {text:"Broadcast sent without receiverPermission (ChangePassword)",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:5}},
    {text:"Credentials logged (DoLogin:145)",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:5}},
    {text:"Phone number / IMEI access",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:5}},
  ],{x:9.3,y:2.4,w:3.6,h:4.0,isTextBox:true,fontFace:BODY,fontSize:11.5,color:INK,valign:"top"}); })();

// Drozer 1
(()=>{ const s=p.addSlide({masterName:"L"}); head(s,"Exported ContentProvider — IPC attack surface, data theft & SQL injection","Tool 3 · Exported provider");
  chip(s,0.5,1.35,"EXECUTED",LOW);
  frame(s,0.5,1.85,12.4,5.0); img(s,"drozer_poc.png",{x:0.5,y:1.85,w:12.4,h:5.0});
  tb(s,"adb content query exploited the world-readable provider: data theft, projection SQL-injection schema dump (F-12) and unauthenticated screen launch (F-10).",
     {x:0.5,y:6.92,w:12.4,h:0.35,fontSize:10.5,italic:true,color:MUTE}); })();

// Drozer 2 - auth bypass
(()=>{ const s=p.addSlide({masterName:"L"}); head(s,"Authentication bypass via exported activity","PoC · F-10");
  chip(s,0.5,1.35,"EXECUTED",LOW);
  frame(s,0.5,1.85,2.55,5.0); img(s,"drozer_authbypass_postlogin.png",{x:0.5,y:1.85,w:2.55,h:5.0});
  tb(s,"PostLogin reached with NO login",{x:3.3,y:2.0,w:9.5,h:0.45,fontFace:HEAD,fontSize:17,bold:true,color:INK});
  s.addText([
    {text:"Command: adb shell am start -n com.android.insecurebankv2/.PostLogin",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:8,fontFace:"Courier New",fontSize:11,color:STEEL()}},
    {text:"The transfer / view-statement / change-password menu opens with no authentication (F-10, CWE-926).",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:8}},
    {text:"Any installed app can invoke these exported screens directly, skipping the login server round-trip entirely.",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:8}},
  ],{x:3.3,y:2.6,w:9.5,h:3.5,isTextBox:true,fontFace:BODY,fontSize:13,color:INK,valign:"top"}); })();
function STEEL(){return "4C6FA5";}

// Frida
(()=>{ const s=p.addSlide({masterName:"L"}); head(s,"Hardcoded key & broken crypto — AES-256 reproduction","Tool 4 · Crypto PoC");
  chip(s,0.5,1.35,"EXECUTED",LOW);
  frame(s,0.5,1.85,12.4,4.0); img(s,"frida_poc.png",{x:0.5,y:1.85,w:12.4,h:4.0});
  s.addText([
    {text:"AES-256 key \"This is the super secret key 123\" is hardcoded in CryptoClass.java and extracted directly from source (F-01)",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:5}},
    {text:"Static all-zero IV confirmed (F-02); re-implementing the app's AES on the host reproduces its exact stored ciphertext and decrypts it — every saved password is recoverable (F-08)",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:5}},
  ],{x:0.5,y:6.0,w:12.4,h:1.3,isTextBox:true,fontFace:BODY,fontSize:12.5,color:INK,valign:"top"}); })();

// Broadcast F-11
(()=>{ const s=p.addSlide({masterName:"L"}); head(s,"Exploit chain — exported receiver leaks password via SMS","PoC · F-11");
  chip(s,0.5,1.35,"EXECUTED",HIGH);
  frame(s,0.5,1.95,12.4,3.1); img(s,"broadcast_sms_leak_poc.png",{x:0.5,y:1.95,w:12.4,h:3.1});
  s.addText([
    {text:"A broadcast from any app triggers MyBroadCastReceiver with no permission (CWE-927)",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:5}},
    {text:"The receiver decrypts the stored password with the hardcoded key and sends it by SMS to an attacker-chosen number",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:5}},
    {text:"Captured leak: \"Updated Password from: CustomerPass@2026 to: HACKED_by_attacker\"",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:5,bold:true,color:HIGH}},
  ],{x:0.5,y:5.2,w:12.4,h:1.6,isTextBox:true,fontFace:BODY,fontSize:12.5,color:INK,valign:"top"}); })();

// ZAP
(()=>{ const s=p.addSlide({masterName:"L"}); head(s,"OWASP ZAP — DAST scan & cleartext interception","Tool 5 · OWASP ZAP");
  chip(s,0.5,1.35,"EXECUTED",LOW);
  frame(s,0.5,1.85,7.6,4.9); img(s,"zap_report.png",{x:0.5,y:1.85,w:7.6,h:4.9});
  frame(s,8.3,1.85,4.6,2.6); img(s,"zap_cleartext_login.png",{x:8.3,y:1.85,w:4.6,h:2.6});
  tb(s,"ZAP active scan + cleartext capture",{x:8.3,y:4.7,w:4.6,h:0.35,fontFace:HEAD,fontSize:14,bold:true,color:INK});
  s.addText([
    {text:"ZAP active scan: XSS (High), CSP & anti-clickjacking (Medium), version leak, missing headers",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:5}},
    {text:"Login captured on the wire over plain HTTP: password=Dinesh@123$ (F-04)",options:{bullet:{code:"2022"},breakLine:true,paraSpaceAfter:5,bold:true,color:HIGH}},
  ],{x:8.3,y:5.1,w:4.6,h:1.7,isTextBox:true,fontFace:BODY,fontSize:11,color:INK,valign:"top"}); })();

// Burp
(()=>{ const s=p.addSlide({masterName:"L"}); head(s,"Burp Suite Community — intercepting proxy capture","Tool 6 · Burp Suite CE");
  chip(s,0.5,1.35,"EXECUTED",LOW);
  frame(s,0.5,1.85,12.4,4.7); img(s,"burp_http_history.png",{x:0.5,y:1.85,w:12.4,h:4.7});
  tb(s,"Burp CE v2026.3.3 HTTP history: the app's POST /login intercepted in transit — credentials username=dinesh&password=Dinesh@123$ visible in cleartext (F-04, CWE-319).",
     {x:0.5,y:6.65,w:12.4,h:0.5,fontSize:11,italic:true,color:MUTE}); })();

// App on device
(()=>{ const s=p.addSlide({masterName:"L"}); head(s,"Target app running on the instrumented device","Context");
  const imgs=[["00_overprivileged_permissions.png","Excess permissions (F-24): SMS, Contacts, Call logs, Location"],
              ["01_app_login_screen.png","InsecureBankv2 login screen"],
              ["drozer_agent_server_on.png","drozer agent embedded server (port 31415)"]];
  let x=0.6; imgs.forEach(it=>{ frame(s,x,1.7,3.6,4.3); img(s,it[0],{x,y:1.7,w:3.6,h:4.3});
    tb(s,it[1],{x,y:6.05,w:3.9,h:0.8,fontSize:10.5,color:INK,align:"center"}); x+=4.2; }); })();

// Summary
(()=>{ const s=p.addSlide({masterName:"L"}); head(s,"PoC coverage summary — confidence & limitations","Wrap-up");
  const CV={V:LOW,P:MED,S:TEAL,T:"4C6FA5"};
  const rows=[["Tool","Practical test & result","Findings","Ev#","Confidence","Limitation"],
    ["MobSF","Static scan: 28/100, Grade F, 7 High","F-17,21,23,25","E1","T","Scanner output; not individually exploited"],
    ["QARK","Source scan: WebView, logging, world-readable","F-06,13,26","E2","T","Static source inference"],
    ["Exported provider (adb content)","Data theft + sqlite_master SQLi + auth bypass","F-10,12","E3,E4","V","Provider seeded with test rows, as a login would"],
    ["Crypto PoC (host)","Hardcoded-key extraction; AES reproduces app ciphertext","F-01,02,08","E5","V*","Host reproduction; real-app proof is the broadcast chain (E6)"],
    ["OWASP ZAP","DAST active scan + cleartext login on the wire","F-04","E8,E9","V","Against AndroLabServer test harness, not prod TLS"],
    ["Burp Suite CE","Proxy intercept of POST /login in cleartext","F-04","E7","V","Test-harness backend, not a production endpoint"],
    ["Exploit chain (broadcast)","Exported receiver leaks decrypted password via SMS","F-11","E6","V","SMS needs telephony; logcat line is the proof"]];
  const conf=t=>({"V":CV.V,"V*":CV.V,"P":CV.P,"S":CV.S,"T":CV.T}[t]||CV.T);
  const hdr=()=>({fill:{color:NAVY},color:"FFFFFF",bold:true,fontFace:BODY,fontSize:10.5,valign:"middle",margin:[3,4,3,4]});
  const cell=(bg,b)=>({fill:{color:bg},color:INK,fontFace:BODY,fontSize:10,bold:!!b,valign:"middle",margin:[3,4,3,4]});
  const tbl=rows.map((r,ri)=> r.map((c,ci)=>{
    if(ri===0) return {text:c,options:Object.assign(hdr(),{align:(ci===3||ci===4)?"center":"left"})};
    const bg=ri%2?MIST:"FFFFFF";
    if(ci===4) return {text:c,options:Object.assign(cell(bg),{align:"center",bold:true,color:"FFFFFF",fill:{color:conf(c)}})};
    if(ci===3) return {text:c,options:Object.assign(cell(bg),{align:"center",fontFace:"Courier New",fontSize:9,color:"4C6FA5"})};
    if(ci===5) return {text:c,options:Object.assign(cell(bg),{fontSize:9,italic:true,color:MUTE})};
    return {text:c,options:cell(bg, ci===0)};
  }));
  s.addTable(tbl,{x:0.4,y:1.55,w:12.55,colW:[2.2,3.55,1.35,0.95,1.1,3.4],border:{type:"solid",color:MIST2,pt:1},valign:"middle",rowH:0.62});
  tb(s,"Confidence:  Verified (live)  ·  V* app-corroborated host reproduction  ·  Tool (static scanner).   Ev#: E1-E10 map to the screenshots in 06_poc_screenshots/.   Not executed in this environment: Frida runtime hooks (root-detect / crypto) — documented as procedure.",
     {x:0.4,y:6.35,w:12.55,h:0.7,fontSize:10,italic:true,color:MUTE}); })();

p.writeFile({ fileName: process.argv[2] || "D:/mobile-banking-security/05_deliverables/InsecureBankv2_PoC_Evidence_Pack.pptx" })
 .then(f=>console.log("WROTE",f)).catch(e=>{console.error(e);process.exit(1);});

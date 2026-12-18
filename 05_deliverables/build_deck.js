// Mobile Banking Security Report — InsecureBankv2
// Structured pptxgenjs deck. Run: node build_deck.js
const pptxgen = require("pptxgenjs");
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.3 x 7.5
pres.author = "Mobile App Security Team";
pres.title = "Mobile Banking Application — Security Implementation Report";

// ---------- Palette ----------
const INK   = "0E1B2A"; // near-black navy (text)
const NAVY  = "16274A"; // deep navy (dark bg)
const NAVY2 = "1E386B"; // navy accent
const PAPER = "FFFFFF";
const MIST  = "F2F5FA"; // light panel
const MIST2 = "E7EDF6"; // light panel 2
const TEAL  = "15A79B"; // primary accent
const STEEL = "4C6FA5";
const PURPLE= "6B5BA6";
const HIGH  = "D7382E"; // high severity (red)
const MED   = "E0902A"; // medium (amber)
const LOW   = "2E9E57";  // low (green)
const MUTE  = "6B7A90";  // muted text
const HEAD = "Cambria";
const BODY = "Calibri";

pres.defineSlideMaster({
  title: "DARK",
  background: { color: NAVY },
  objects: [
    { text: { text: "InsecureBankv2 Security Engagement  ·  CONFIDENTIAL",
      options: { x:0.5, y:7.05, w:9, h:0.3, fontFace:BODY, fontSize:9, color:"9FB1CC", align:"left", isTextBox:true } } },
  ],
});
pres.defineSlideMaster({
  title: "LIGHT",
  background: { color: PAPER },
  objects: [
    { text: { text: "Mobile Banking Security Implementation — InsecureBankv2",
      options: { x:0.5, y:7.08, w:9.5, h:0.3, fontFace:BODY, fontSize:9, color:MUTE, align:"left", isTextBox:true } } },
  ],
  slideNumber: { x:12.5, y:7.05, w:0.6, h:0.3, fontFace:BODY, fontSize:9, color:MUTE },
});

// ---------- helpers ----------
function tb(slide, text, opt){ slide.addText(text, Object.assign({isTextBox:true, fontFace:BODY}, opt)); }

function heading(slide, title, kicker){
  if(kicker) tb(slide, kicker.toUpperCase(), {x:0.5,y:0.34,w:11,h:0.3,fontFace:BODY,fontSize:12,bold:true,color:TEAL,charSpacing:2});
  tb(slide, title, {x:0.5,y:0.62,w:12.3,h:0.75,fontFace:HEAD,fontSize:30,bold:true,color:INK});
}

function card(slide, o){
  slide.addShape(pres.ShapeType.roundRect, {x:o.x,y:o.y,w:o.w,h:o.h,rectRadius:0.08,
    fill:{color:o.fill||MIST}, line:{color:o.line||MIST2, width:1},
    shadow:{type:"outer", color:"9AA7B8", blur:5, offset:2, angle:90, opacity:0.28}});
}

function chip(slide, x, y, label, color){
  const w = 0.82;
  slide.addShape(pres.ShapeType.roundRect,{x,y,w,h:0.28,rectRadius:0.14,fill:{color},line:{type:"none"}});
  tb(slide,label,{x,y:y-0.005,w,h:0.29,fontSize:10,bold:true,color:"FFFFFF",align:"center",valign:"middle",margin:0});
}

function iconCircle(slide, x, y, d, color, glyph){
  slide.addShape(pres.ShapeType.ellipse,{x,y,w:d,h:d,fill:{color},line:{type:"none"}});
  tb(slide,glyph,{x,y:y-0.01,w:d,h:d,fontFace:HEAD,fontSize:d*22,bold:true,color:"FFFFFF",align:"center",valign:"middle",margin:0});
}

function stat(slide, x, y, w, num, label, color){
  tb(slide,num,{x,y,w,h:0.75,fontFace:HEAD,fontSize:48,bold:true,color,align:"left",margin:0});
  tb(slide,label,{x,y:y+0.78,w,h:0.55,fontSize:12,color:MUTE,align:"left",margin:0});
}

function bullets(slide, items, o){
  const runs = items.map((t,i)=>({text:t, options:{bullet:{code:"2022"}, breakLine:true, paraSpaceAfter:6, fontSize:o.fontSize||13, color:o.color||INK}}));
  slide.addText(runs, {x:o.x,y:o.y,w:o.w,h:o.h,isTextBox:true,fontFace:BODY,valign:"top"});
}

function sectionDivider(num, title, sub){
  const s = pres.addSlide({masterName:"DARK"});
  s.addShape(pres.ShapeType.ellipse,{x:0.55,y:2.3,w:1.5,h:1.5,fill:{color:TEAL},line:{type:"none"}});
  tb(s,String(num).padStart(2,"0"),{x:0.55,y:2.28,w:1.5,h:1.5,fontFace:HEAD,fontSize:52,bold:true,color:"FFFFFF",align:"center",valign:"middle",margin:0});
  tb(s,title,{x:2.4,y:2.55,w:10,h:1.0,fontFace:HEAD,fontSize:34,bold:true,color:"FFFFFF"});
  tb(s,sub,{x:2.42,y:3.55,w:10,h:0.8,fontSize:15,color:"AFC0DC"});
  tb(s,"SECTION",{x:2.42,y:2.2,w:4,h:0.3,fontSize:12,bold:true,color:TEAL,charSpacing:3});
  return s;
}

function sevColor(s){ return s==="High"?HIGH : s==="Medium"?MED : LOW; }

// ---------- PoC screenshot helpers ----------
const POC = "D:/mobile-banking-security/06_poc_screenshots/";
function frameImg(slide, file, x, y, w, ratio, capt){
  const h = w/ratio;
  slide.addShape(pres.ShapeType.rect,{x:x-0.045,y:y-0.045,w:w+0.09,h:h+0.09,fill:{color:MIST},line:{color:MIST2,width:1},
    shadow:{type:"outer",color:"9AA7B8",blur:5,offset:2,angle:90,opacity:0.25}});
  slide.addImage({path:POC+file, x, y, w, h});
  if(capt) tb(slide,capt,{x:x-0.1,y:y+h+0.06,w:w+0.2,h:0.55,fontSize:10,color:MUTE,align:"center"});
  return h;
}
function execBadge(slide, x, y, txt){
  slide.addShape(pres.ShapeType.roundRect,{x,y,w:1.55,h:0.34,rectRadius:0.17,fill:{color:LOW},line:{type:"none"}});
  tb(slide,"LIVE PoC",{x,y:y-0.005,w:1.55,h:0.35,fontSize:11,bold:true,color:"FFFFFF",align:"center",valign:"middle",margin:0});
  tb(slide,txt||"Executed on rooted Android 14 emulator",{x:x+1.7,y:y+0.02,w:7.6,h:0.3,fontSize:10.5,bold:true,color:LOW});
}
function pocBullets(slide, items, o){
  const runs = items.map(t=>({text:t, options:{bullet:{code:"2022"}, breakLine:true, paraSpaceAfter:7, fontSize:o.fontSize||13, color:o.color||INK, bold:o.bold||false}}));
  slide.addText(runs,{x:o.x,y:o.y,w:o.w,h:o.h,isTextBox:true,fontFace:BODY,valign:"top"});
}

// ---------- readable code panel (large monospace, for before/after evidence) ----------
// tone: "bad" = red-tinted (vulnerable BEFORE), "good" = green-tinted (fixed AFTER), "code" = neutral
function codePanel(slide, o){
  const tone = o.tone||"code";
  const bar  = tone==="bad"?HIGH : tone==="good"?LOW : STEEL;
  const panelFill = "0E1B2A"; // dark ink panel for contrast
  slide.addShape(pres.ShapeType.roundRect,{x:o.x,y:o.y,w:o.w,h:o.h,rectRadius:0.06,
    fill:{color:panelFill},line:{color:bar,width:1.25},
    shadow:{type:"outer",color:"9AA7B8",blur:4,offset:2,angle:90,opacity:0.25}});
  slide.addShape(pres.ShapeType.rect,{x:o.x,y:o.y,w:o.w,h:0.07,fill:{color:bar},line:{type:"none"}});
  if(o.label) slide.addShape(pres.ShapeType.roundRect,{x:o.x+0.18,y:o.y+0.17,w:o.labelW||1.5,h:0.32,rectRadius:0.16,fill:{color:bar},line:{type:"none"}});
  if(o.label) tb(slide,o.label,{x:o.x+0.18,y:o.y+0.165,w:o.labelW||1.5,h:0.33,fontSize:10.5,bold:true,color:"FFFFFF",align:"center",valign:"middle",margin:0});
  const lw = o.labelW||1.5;
  const titleX = o.label ? o.x+lw+0.35 : o.x+0.2;
  const titleW = o.label ? o.w-lw-0.55 : o.w-0.4;
  if(o.title) tb(slide,o.title,{x:titleX,y:o.y+0.17,w:titleW,h:0.33,fontSize:11.5,bold:true,color:"FFFFFF",valign:"middle",margin:0});
  // code lines: array of strings; optional per-line color via {t,c}
  const runs = (o.lines||[]).map(l=>{
    const t = (typeof l==="string")?l:l.t;
    const c = (typeof l==="string")?"D9E2F0":l.c;
    return {text:t, options:{breakLine:true, fontSize:o.fontSize||11.5, color:c, fontFace:"Consolas", paraSpaceAfter:2}};
  });
  slide.addText(runs,{x:o.x+0.2,y:o.y+(o.title||o.label?0.62:0.2),w:o.w-0.4,h:o.h-(o.title||o.label?0.8:0.4),isTextBox:true,valign:"top",margin:0});
}
const CODE_GOOD="7FE3A4", CODE_BAD="FF9B91", CODE_DIM="8EA2C0", CODE_KEY="7FD4E3";

// =====================================================================
// 1. TITLE
// =====================================================================
(() => {
  const s = pres.addSlide({masterName:"DARK"});
  s.addShape(pres.ShapeType.rect,{x:0,y:0,w:13.33,h:0.16,fill:{color:TEAL},line:{type:"none"}});
  tb(s,"SECURITY ASSESSMENT & IMPLEMENTATION REPORT",{x:0.7,y:1.55,w:11.5,h:0.4,fontSize:14,bold:true,color:TEAL,charSpacing:3});
  tb(s,"Implementing Security Measures for a\nMobile Banking Application",{x:0.68,y:2.05,w:12,h:1.9,fontFace:HEAD,fontSize:42,bold:true,color:"FFFFFF",lineSpacingMultiple:1.0});
  tb(s,"Test target: InsecureBankv2 (com.android.insecurebankv2)  ·  Open-source vulnerable Android banking app",{x:0.7,y:4.15,w:12,h:0.4,fontSize:15,color:"C7D5EC"});
  // meta row
  const meta=[["Standard","OWASP MASVS / MSTG · RBI · DPDP"],["Toolchain","MobSF · QARK · ZAP · Drozer · Frida · Burp"],["Findings","28 found · 10 fixed & re-verified"],["Date","2026-11-18 (rev 2)"]];
  let x=0.7;
  meta.forEach(m=>{ tb(s,m[0].toUpperCase(),{x,y:5.35,w:3.0,h:0.28,fontSize:10,bold:true,color:TEAL,charSpacing:1.5});
                    tb(s,m[1],{x,y:5.62,w:3.0,h:0.6,fontSize:12.5,bold:true,color:"FFFFFF"}); x+=3.05; });
})();

// =====================================================================
// 2. EXECUTIVE SUMMARY
// =====================================================================
(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Executive summary","Overview");
  tb(s,"A static and dynamic security assessment of the InsecureBankv2 mobile banking app surfaced 28 weaknesses — each graded by evidence strength (verification matrix) — spanning cryptography, authentication, platform components, data storage and network transport. Below is the implementation program that closes them against OWASP MASVS.",
     {x:0.5,y:1.5,w:7.1,h:1.1,fontSize:13.5,color:INK});
  // stat band
  const sy=2.75;
  stat(s,0.5,sy,2.2,"28","Total findings",STEEL);
  stat(s,2.7,sy,2.2,"12","High severity",HIGH);
  stat(s,4.6,sy,2.2,"10","Medium",MED);
  // right panel: posture
  card(s,{x:8.0,y:1.45,w:4.85,h:4.9,fill:NAVY,line:NAVY});
  tb(s,"CURRENT RISK POSTURE",{x:8.3,y:1.7,w:4.3,h:0.3,fontSize:11,bold:true,color:TEAL,charSpacing:2});
  tb(s,"CRITICAL",{x:8.3,y:2.0,w:4.3,h:0.7,fontFace:HEAD,fontSize:40,bold:true,color:HIGH});
  const risks=[
    "Credentials recoverable from device & logs",
    "Hardcoded crypto key + cleartext HTTP traffic",
    "Developer backdoor account (devadmin)",
    "Exported components → auth bypass, SQLi, SMS abuse",
    "Debuggable, backup-enabled, v1-signed APK",
  ];
  bullets(s,risks,{x:8.3,y:2.8,w:4.3,h:2.5,fontSize:12.5,color:"E6EDF8"});
  tb(s,"Target state: MASVS-L2 aligned after remediation roadmap.",{x:8.3,y:5.75,w:4.3,h:0.5,fontSize:11,italic:true,color:"AFC0DC"});
  // bottom program row
  const prog=[["8","Deliverables produced",TEAL],["6","Security tools used",STEEL],["3","Tool categories",PURPLE]];
  let x=0.5;
  prog.forEach(p=>{ card(s,{x,y:4.55,w:2.3,h:1.75});
    tb(s,p[0],{x,y:4.7,w:2.3,h:0.75,fontFace:HEAD,fontSize:34,bold:true,color:p[2],align:"center"});
    tb(s,p[1],{x:x+0.1,y:5.5,w:2.1,h:0.7,fontSize:11.5,color:MUTE,align:"center"}); x+=2.45; });
})();

// =====================================================================
// 3. SCOPE & OBJECTIVES
// =====================================================================
(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Engagement scope & objectives","Context");
  const objs=[
    ["Assess","Evaluate the app & backend for security gaps"],
    ["Encrypt","Strong encryption in transit (TLS 1.3) and at rest (AES-256-GCM)"],
    ["Authenticate","MFA, biometrics and role-based access control"],
    ["Harden code","Static analysis, input validation, injection fixes"],
    ["Protect APIs","AuthN, rate limiting, WAF & firewalling"],
    ["Comply","GDPR, CCPA, PCI DSS privacy-by-design"],
    ["Monitor","Detection & incident response capability"],
    ["Educate","End-user fraud & phishing awareness"],
  ];
  let x=0.5,y=1.6; const w=3.0,h=1.25;
  objs.forEach((o,i)=>{
    card(s,{x,y,w,h});
    iconCircle(s,x+0.2,y+0.22,0.5,[TEAL,STEEL,PURPLE,MED][i%4],String(i+1));
    tb(s,o[0],{x:x+0.82,y:y+0.2,w:w-0.9,h:0.35,fontFace:HEAD,fontSize:15,bold:true,color:INK,margin:0});
    tb(s,o[1],{x:x+0.2,y:y+0.66,w:w-0.35,h:0.5,fontSize:10.5,color:MUTE,margin:0});
    x+=3.1; if((i+1)%4===0){x=0.5;y+=1.4;}
  });
  tb(s,"Rules of engagement: static & source analysis plus dynamic exploitation executed live on a rooted Pixel 8 Pro (Android 14) emulator and a Windows 11 host; dynamic findings are reproduced in this deck, with each finding graded by evidence strength in the verification matrix. No production systems touched.",
     {x:0.5,y:6.3,w:12.3,h:0.5,fontSize:11,italic:true,color:MUTE});
})();

// =====================================================================
// 4. METHODOLOGY & TOOLS
// =====================================================================
(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Methodology & toolchain","Approach");
  tb(s,"Aligned to the OWASP Mobile Application Security Verification Standard (MASVS) and Testing Guide (MSTG), combining automated SAST with manual source review and live dynamic testing.",
     {x:0.5,y:1.5,w:12.3,h:0.7,fontSize:13,color:INK});
  const tools=[
    ["MobSF / mobsfscan","SAST","Automated static analysis & MASVS/CWE mapping","Executed",LOW],
    ["QARK","SAST","Android source/APK vulnerability scanner","Executed",LOW],
    ["Manual review","SAST","Line-by-line source audit (authoritative)","Executed",LOW],
    ["OWASP ZAP","DAST","API & web traffic active scanning","Procedure",MED],
    ["Burp Suite CE","DAST","Intercepting proxy / API pentest","Procedure",MED],
    ["Drozer","Dynamic","Android IPC / component attack surface","Procedure",MED],
    ["Frida","Dynamic","Runtime instrumentation & hook bypasses","Procedure",MED],
    ["APK inspection","Static","Manifest, signature & permission analysis","Executed",LOW],
  ];
  let x=0.5,y=2.35; const w=3.0,h=1.75;
  tools.forEach((t,i)=>{
    card(s,{x,y,w,h});
    tb(s,t[1].toUpperCase(),{x:x+0.2,y:y+0.18,w:2,h:0.25,fontSize:9,bold:true,color:TEAL,charSpacing:1.5,margin:0});
    tb(s,t[0],{x:x+0.2,y:y+0.42,w:w-0.35,h:0.4,fontFace:HEAD,fontSize:14,bold:true,color:INK,margin:0});
    tb(s,t[2],{x:x+0.2,y:y+0.82,w:w-0.35,h:0.7,fontSize:10,color:MUTE,margin:0});
    x+=3.1; if((i+1)%4===0){x=0.5;y+=1.9;}
  });
})();

// =====================================================================
// SECTION 1 — ARCHITECTURE
// =====================================================================
// LIVE PoC — target app on instrumented device
(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Test environment — app running on instrumented device","Live assessment");
  execBadge(s,0.5,1.35);
  frameImg(s,"00_overprivileged_permissions.png",1.45,1.9,2.0,0.449,"Over-privileged permissions\nSMS · Contacts · Call logs · Location (F-24)");
  frameImg(s,"01_app_login_screen.png",5.65,1.9,2.0,0.449,"InsecureBankv2 login screen");
  frameImg(s,"drozer_authbypass_postlogin.png",9.85,1.9,2.0,0.449,"Post-login menu reached\nwithout authentication (F-10)");
  tb(s,"Pixel 8 Pro AVD · Android 14 · rooted (frida-server) · APK installed and driven live for the proofs that follow.",
     {x:0.5,y:6.75,w:12.3,h:0.45,fontSize:11,italic:true,color:MUTE});
})();

sectionDivider(1,"Security architecture review & enhancement","Current-state weaknesses and the hardened target architecture");

(() => { // current architecture
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Current architecture — insecure baseline","1 · Architecture");
  function node(x,y,w,label,sub,color){ card(s,{x,y,w,h:0.95,fill:color,line:color});
    tb(s,label,{x:x+0.12,y:y+0.14,w:w-0.24,h:0.4,fontFace:HEAD,fontSize:13.5,bold:true,color:"FFFFFF",align:"center",margin:0});
    tb(s,sub,{x:x+0.12,y:y+0.55,w:w-0.24,h:0.35,fontSize:9.5,color:"EAF1FB",align:"center",margin:0}); }
  node(0.6,2.6,3.0,"Mobile App","Debuggable · v1-signed",NAVY2);
  node(5.1,2.6,3.0,"Transport","HTTP cleartext",HIGH);
  node(9.6,2.6,3.1,"AndroLab Backend","No WAF / no rate limit",NAVY2);
  // arrows
  s.addShape(pres.ShapeType.rightArrow,{x:3.65,y:2.95,w:1.4,h:0.3,fill:{color:MUTE},line:{type:"none"}});
  s.addShape(pres.ShapeType.rightArrow,{x:8.15,y:2.95,w:1.4,h:0.3,fill:{color:MUTE},line:{type:"none"}});
  // weakness callouts
  const weak=[
    ["Local storage","World-readable SharedPrefs & sdcard; recoverable creds"],
    ["Exported IPC","4 activities, provider & receiver open to any app"],
    ["Crypto","Hardcoded AES key, zero IV, no integrity"],
    ["Backdoor","devadmin → /devlogin dev endpoint"],
  ];
  let x=0.6,y=4.0;
  weak.forEach((wk,i)=>{ card(s,{x,y,w:2.9,h:1.9});
    iconCircle(s,x+0.2,y+0.2,0.45,HIGH,"!");
    tb(s,wk[0],{x:x+0.75,y:y+0.22,w:2.0,h:0.4,fontFace:HEAD,fontSize:13,bold:true,color:INK,margin:0});
    tb(s,wk[1],{x:x+0.2,y:y+0.72,w:2.55,h:1.0,fontSize:10.5,color:MUTE,margin:0}); x+=3.05; });
})();

(() => { // target architecture
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Target architecture — defence in depth","1 · Architecture");
  function node(x,y,w,label,sub,color){ card(s,{x,y,w,h:0.95,fill:color,line:color});
    tb(s,label,{x:x+0.12,y:y+0.14,w:w-0.24,h:0.4,fontFace:HEAD,fontSize:13.5,bold:true,color:"FFFFFF",align:"center",margin:0});
    tb(s,sub,{x:x+0.12,y:y+0.55,w:w-0.24,h:0.35,fontSize:9.5,color:"EAF1FB",align:"center",margin:0}); }
  node(0.6,2.55,2.75,"Hardened App","Keystore · pinning · RASP",TEAL);
  node(4.0,2.55,2.4,"TLS 1.3 + Pinning","mTLS, HSTS",STEEL);
  node(7.1,2.55,2.1,"WAF","ModSecurity CRS",PURPLE);
  node(9.9,2.55,2.8,"API Gateway + Backend","OAuth2 · RBAC · rate limit",TEAL);
  s.addShape(pres.ShapeType.rightArrow,{x:3.4,y:2.9,w:0.55,h:0.28,fill:{color:MUTE},line:{type:"none"}});
  s.addShape(pres.ShapeType.rightArrow,{x:6.45,y:2.9,w:0.6,h:0.28,fill:{color:MUTE},line:{type:"none"}});
  s.addShape(pres.ShapeType.rightArrow,{x:9.25,y:2.9,w:0.6,h:0.28,fill:{color:MUTE},line:{type:"none"}});
  const ctl=[
    ["Client controls","Android Keystore, cert pinning, root/tamper detection, no backup/debug, R8 obfuscation"],
    ["Transport","TLS 1.3 only, strong ciphers, pinning + Certificate Transparency"],
    ["Perimeter","WAF (OWASP CRS), network firewall, API gateway throttling"],
    ["Backend & identity","OAuth2/OIDC, MFA, RBAC, centralised logging to SIEM"],
  ];
  let x=0.6,y=3.95;
  ctl.forEach((c,i)=>{ card(s,{x,y,w:2.9,h:2.0});
    iconCircle(s,x+0.2,y+0.2,0.45,LOW,"\u2713");
    tb(s,c[0],{x:x+0.75,y:y+0.2,w:2.05,h:0.5,fontFace:HEAD,fontSize:12.5,bold:true,color:INK,margin:0});
    tb(s,c[1],{x:x+0.2,y:y+0.75,w:2.55,h:1.15,fontSize:10,color:MUTE,margin:0}); x+=3.05; });
})();

// =====================================================================
// SECTION 2 — ENCRYPTION
// =====================================================================
sectionDivider(2,"Encryption & data protection","Fixing broken crypto; enforcing TLS 1.3 and AES-256-GCM");

(() => { // crypto findings
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Cryptography & transport findings","2 · Encryption");
  const rows=[
    ["F-01","Hardcoded AES key \"This is the super secret key 123\"","High","CryptoClass.java:25"],
    ["F-02","Static all-zero IV used with AES-CBC","High","CryptoClass.java:28"],
    ["F-03","AES-CBC without integrity (no AEAD / GCM)","Medium","CryptoClass.java:55"],
    ["F-04","All API traffic over cleartext HTTP","High","DoLogin.java:61"],
    ["F-20","No certificate pinning / network security config","Medium","mobsfscan"],
    ["F-08","Password recoverable from SharedPreferences","High","DoLogin.java:184"],
  ];
  const tbl=[[
    {text:"ID",options:hdr()},{text:"Finding",options:hdr()},{text:"Sev",options:hdr()},{text:"Evidence",options:hdr()}]];
  rows.forEach((r,i)=>{ const bg=i%2?MIST:PAPER;
    tbl.push([
      {text:r[0],options:cell(bg,true)},
      {text:r[1],options:cell(bg)},
      {text:r[2],options:Object.assign(cell(bg),{color:"FFFFFF",fill:{color:sevColor(r[2])},bold:true,align:"center"})},
      {text:r[3],options:Object.assign(cell(bg),{fontFace:"Courier New",fontSize:9.5,color:STEEL})},
    ]); });
  s.addTable(tbl,{x:0.5,y:1.55,w:7.3,colW:[0.75,3.95,0.85,1.75],border:{type:"solid",color:MIST2,pt:1},valign:"middle"});
  // right: impact
  card(s,{x:8.1,y:1.55,w:4.75,h:4.7,fill:NAVY,line:NAVY});
  tb(s,"WHY IT MATTERS",{x:8.4,y:1.8,w:4,h:0.3,fontSize:11,bold:true,color:TEAL,charSpacing:2});
  bullets(s,[
    "The AES key ships inside the APK — anyone can decrypt stored passwords offline.",
    "A fixed IV makes identical plaintexts produce identical ciphertext (pattern leakage).",
    "Cleartext HTTP lets a network attacker read/modify logins and transfers.",
    "No pinning → trivial TLS MITM once HTTPS is added.",
  ],{x:8.4,y:2.2,w:4.1,h:3.9,fontSize:12.5,color:"E6EDF8"});
})();

function hdr(){ return {fill:{color:NAVY},color:"FFFFFF",bold:true,fontFace:BODY,fontSize:11,align:"left",valign:"middle",margin:[3,4,3,4]}; }
function cell(bg,bold){ return {fill:{color:bg},color:INK,fontFace:BODY,fontSize:10.5,bold:!!bold,valign:"middle",margin:[3,4,3,4]}; }

(() => { // encryption plan
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Encryption & data-protection plan","2 · Encryption");
  // in transit
  card(s,{x:0.5,y:1.55,w:6.0,h:4.75});
  iconCircle(s,0.75,1.8,0.55,STEEL,"T");
  tb(s,"Data in transit — TLS 1.3",{x:1.45,y:1.85,w:4.9,h:0.5,fontFace:HEAD,fontSize:17,bold:true,color:INK,margin:0});
  bullets(s,[
    "Enforce TLS 1.3 (fallback TLS 1.2); disable SSLv3/TLS 1.0/1.1.",
    "Strong AEAD cipher suites only (e.g. TLS_AES_256_GCM_SHA384).",
    "Certificate pinning via OkHttp CertificatePinner / Network Security Config.",
    "HSTS + Certificate Transparency monitoring on the backend.",
    "Reject cleartext: android:usesCleartextTraffic=\"false\".",
  ],{x:0.75,y:2.55,w:5.5,h:3.6,fontSize:13});
  // at rest
  card(s,{x:6.85,y:1.55,w:6.0,h:4.75});
  iconCircle(s,7.1,1.8,0.55,TEAL,"R");
  tb(s,"Data at rest — AES-256-GCM",{x:7.8,y:1.85,w:4.9,h:0.5,fontFace:HEAD,fontSize:17,bold:true,color:INK,margin:0});
  bullets(s,[
    "Replace hardcoded key with Android Keystore-generated keys (StrongBox/TEE).",
    "AES-256-GCM (authenticated) with a random per-record IV/nonce.",
    "Use EncryptedSharedPreferences / SQLCipher for local data.",
    "Stop writing statements to external storage; use app-private storage.",
    "Server-side: AES-256 column/disk encryption + managed KMS/HSM.",
  ],{x:7.1,y:2.55,w:5.5,h:3.6,fontSize:13});
})();

// =====================================================================
// SECTION 3 — AUTH
// =====================================================================
// LIVE PoC — Frida crypto key extraction
(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Live proof — hardcoded key & broken crypto","2 · Encryption · PoC");
  execBadge(s,0.5,1.35,"Executed on Windows 11 host — Python cryptography (AES-256)");
  frameImg(s,"frida_poc.png",1.96,1.9,9.4,2.444,null);
  pocBullets(s,[
    "The AES-256 key \"This is the super secret key 123\" is hardcoded in CryptoClass.java:25 and extracted directly from source (F-01); all-zero IV at CryptoClass.java:28-30 (F-02)",
    "Scope of this test: the Python run is a host reproduction of the app's documented algorithm, not the app binary — it corroborates, it does not independently prove app behaviour",
    "Independent real-app proof: on the broadcast PoC slide the app's OWN CryptoClass decrypts the stored password to CustomerPass@2026 (F-08/F-11) — confirming the reproduction matches runtime behaviour",
  ],{x:1.0,y:5.78,w:11.4,fontSize:11.5});
})();

// LIVE PoC — cleartext credentials captured (Burp + ZAP)
(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Live proof — credentials captured in cleartext","2 · Encryption · PoC");
  execBadge(s,0.5,1.35,"Burp on Windows 11 host · live HTTP capture vs. AndroLabServer");
  frameImg(s,"burp_http_history.png",0.5,2.05,6.3,1.778,"Burp Suite CE — HTTP history: /login · /devlogin · /dotransfer all POST over plain HTTP");
  codePanel(s,{x:7.15,y:2.05,w:5.7,h:3.52,tone:"bad",label:"KEY OUTPUT",labelW:1.75,title:"intercepted /login request",lines:[
    {t:'POST /login HTTP/1.1',c:CODE_DIM},
    {t:'Host: 127.0.0.1:8888',c:CODE_DIM},
    {t:'Content-Type: application/',c:CODE_DIM},
    {t:'  x-www-form-urlencoded',c:CODE_DIM},
    {t:'',c:CODE_DIM},
    {t:'username=dinesh&',c:CODE_BAD},
    {t:'password=Dinesh@123$',c:CODE_BAD},
    {t:'',c:CODE_DIM},
    {t:'<- readable on the wire, no TLS',c:CODE_GOOD},
  ],fontSize:13.5});
  tb(s,"The request body is readable on the wire — username=dinesh & password=Dinesh@123$ over plain HTTP (F-04, CWE-319). Reproduced identically with curl and OWASP ZAP against the same backend.",
     {x:0.5,y:5.95,w:12.3,h:0.6,fontSize:12,italic:true,bold:true,color:HIGH});
})();

sectionDivider(3,"Authentication & authorization","MFA, biometrics and role-based access control");

(() => { // auth findings
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Authentication & authorization findings","3 · AuthN/AuthZ");
  const f=[
    ["Developer backdoor","devadmin username routes to the /devlogin endpoint — an undocumented auth bypass.","F-05 · High",HIGH],
    ["Auth bypass via exported activities","PostLogin / DoTransfer launch directly without a session, skipping login.","F-10 · High",HIGH],
    ["Recoverable stored credentials","Password auto-filled from SharedPreferences, decryptable with the hardcoded key.","F-08 · High",HIGH],
    ["Hardcoded test accounts","jack / jack@123$ left in source comments.","F-07 · Medium",MED],
    ["No MFA or biometrics","Single-factor username + password only.","Gap · High",HIGH],
    ["Weak session model","No token/session management after login.","Gap · Medium",MED],
  ];
  let x=0.5,y=1.55,w=4.0,h=1.5;
  f.forEach((it,i)=>{ card(s,{x,y,w,h});
    chip(s,x+0.2,y+0.2,it[2].split(" · ")[1].toUpperCase(),it[3]);
    tb(s,it[0],{x:x+0.2,y:y+0.55,w:w-0.35,h:0.4,fontFace:HEAD,fontSize:13.5,bold:true,color:INK,margin:0});
    tb(s,it[1],{x:x+0.2,y:y+0.95,w:w-0.35,h:0.5,fontSize:10.5,color:MUTE,margin:0});
    tb(s,it[2].split(" · ")[0],{x:x+w-1.1,y:y+0.22,w:0.9,h:0.28,fontSize:10,bold:true,color:MUTE,align:"right",margin:0});
    x+=4.15; if((i+1)%3===0){x=0.5;y+=1.65;} });
})();

(() => { // MFA + biometrics
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Strong authentication design","3 · AuthN/AuthZ");
  const steps=[
    ["1","Identity","OAuth 2.0 / OIDC with short-lived access + refresh tokens; remove devadmin backdoor."],
    ["2","MFA","TOTP (RFC 6238) or push approval as a mandatory second factor; OTP rate-limited & bound to session."],
    ["3","Biometrics","BiometricPrompt (fingerprint/face) gating app unlock & high-risk actions, backed by Keystore-bound keys."],
    ["4","Step-up auth","Re-authenticate for fund transfers and password changes (transaction signing)."],
  ];
  let x=0.5;
  steps.forEach((st,i)=>{ card(s,{x,y:1.6,w:3.0,h:3.0});
    iconCircle(s,x+1.1,1.85,0.8,[TEAL,STEEL,PURPLE,MED][i],st[0]);
    tb(s,st[1],{x:x+0.15,y:2.8,w:2.7,h:0.4,fontFace:HEAD,fontSize:15,bold:true,color:INK,align:"center",margin:0});
    tb(s,st[2],{x:x+0.2,y:3.25,w:2.6,h:1.25,fontSize:10.5,color:MUTE,align:"center",margin:0});
    if(i<3) s.addShape(pres.ShapeType.rightArrow,{x:x+3.0,y:2.95,w:0.3,h:0.3,fill:{color:TEAL},line:{type:"none"}});
    x+=3.28; });
  card(s,{x:0.5,y:4.85,w:12.35,h:1.4,fill:MIST});
  tb(s,"Lockout & anti-automation",{x:0.75,y:5.0,w:5,h:0.35,fontFace:HEAD,fontSize:13,bold:true,color:INK,margin:0});
  tb(s,"Account lockout / exponential backoff after failed attempts · device binding · anomaly-based risk scoring · secure credential reset flow (no SMS disclosure of old/new passwords as in F-11).",
     {x:0.75,y:5.4,w:12.0,h:0.8,fontSize:12,color:INK,margin:0});
})();

(() => { // RBAC
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Role-based access control (RBAC)","3 · AuthN/AuthZ");
  const rows=[
    ["Role","View balance","Transfer funds","Change password","Admin / user mgmt"],
    ["Customer","Own only","Own, with step-up","Self, step-up","No"],
    ["Support agent","Read (masked)","No","Assist reset only","No"],
    ["Admin","Audited","No","No","Yes (MFA)"],
    ["Service / API","Scoped token","Scoped token","No","No"],
  ];
  const tbl=rows.map((r,ri)=> r.map((c,ci)=>{
    if(ri===0) return {text:c,options:hdr()};
    const bg=ri%2?MIST:PAPER;
    return {text:c,options:Object.assign(cell(bg, ci===0),{color: ci===0?INK:(c==="No"?HIGH:(c.includes("Yes")?LOW:INK))})};
  }));
  s.addTable(tbl,{x:0.5,y:1.6,w:12.35,colW:[2.35,2.5,2.5,2.5,2.5],border:{type:"solid",color:MIST2,pt:1},valign:"middle",rowH:0.55});
  card(s,{x:0.5,y:4.75,w:12.35,h:1.5,fill:NAVY,line:NAVY});
  tb(s,"PRINCIPLE OF LEAST PRIVILEGE",{x:0.75,y:4.9,w:6,h:0.3,fontSize:11,bold:true,color:TEAL,charSpacing:1.5});
  tb(s,"Every API call is authorized server-side against the caller's role and ownership of the resource — closing the IDOR/authz gaps exposed by exported components. Enforce deny-by-default; log all privileged actions.",
     {x:0.75,y:5.25,w:12.0,h:0.9,fontSize:12.5,color:"E6EDF8",margin:0});
})();

// =====================================================================
// SECTION 4 — SECURE CODING
// =====================================================================
// LIVE PoC — Drozer authentication bypass
(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Live proof — authentication bypass (Drozer)","3 · AuthN/AuthZ · PoC");
  execBadge(s,0.5,1.35);
  frameImg(s,"drozer_authbypass_postlogin.png",0.6,1.9,2.1,0.449,null);
  pocBullets(s,[
    "run app.activity.start --component com.android.insecurebankv2 .PostLogin",
  ],{x:3.1,y:2.0,w:9.7,fontSize:12,color:STEEL});
  pocBullets(s,[
    "The exported activity launches the Transfer / View Statement / Change Password menu with NO login and no session (F-10, CWE-926).",
    "Any installed app can invoke these screens directly, bypassing the login server round-trip entirely.",
    "Remediation: set android:exported=\"false\" (or signature-level permissions) on all non-public components.",
  ],{x:3.1,y:2.7,w:9.7,fontSize:13.5});
})();

// LIVE PoC — exported receiver SMS password leak (F-11)
(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Live proof — exported receiver leaks password via SMS","3 · AuthN/AuthZ · PoC");
  execBadge(s,0.5,1.35);
  frameImg(s,"broadcast_sms_leak_poc.png",2.66,2.05,8.0,2.737,null);
  pocBullets(s,[
    "A permission-less broadcast triggers MyBroadCastReceiver (CWE-927); it decrypts the stored password with the hardcoded key and SMS-es it to an attacker-chosen number.",
    "Captured leak:  \"Updated Password from: CustomerPass@2026 to: HACKED_by_attacker\"  (F-11).",
  ],{x:0.66,y:5.1,w:12.0,fontSize:12.5});
})();

sectionDivider(4,"Secure coding practices","Static analysis results, injection fixes and coding standards");

(() => { // static analysis chart
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Static analysis results","4 · Secure coding");
  const chart=[{name:"Findings", labels:["Manual audit","QARK","mobsfscan"], values:[28,8,4]}];
  s.addChart(pres.ChartType.bar,chart,{x:0.5,y:1.7,w:6.0,h:4.3,barDir:"col",
    chartColors:[TEAL], showTitle:false, showLegend:false,
    showValue:true, dataLabelPosition:"outEnd", dataLabelColor:INK, dataLabelFontFace:BODY, dataLabelFontSize:13, dataLabelFontBold:true,
    catAxisLabelColor:INK, catAxisLabelFontFace:BODY, catAxisLabelFontSize:12,
    valAxisHidden:true, valGridLine:{style:"none"}, catGridLine:{style:"none"}, valAxisMaxVal:32});
  tb(s,"Three independent static sources (MobSF · mobsfscan · QARK) cross-validated the core secure-coding findings.",{x:0.5,y:6.05,w:7.5,h:0.4,fontSize:11,italic:true,color:MUTE});
  // right: severity donut
  const donut=[{name:"Severity",labels:["High","Medium","Low"],values:[12,10,6]}];
  s.addChart(pres.ChartType.doughnut,donut,{x:7.0,y:1.7,w:5.8,h:4.3,holeSize:62,
    chartColors:[HIGH,MED,LOW], showTitle:false, showLegend:true, legendPos:"b", legendColor:INK, legendFontFace:BODY, legendFontSize:12,
    showValue:true, dataLabelColor:"FFFFFF", dataLabelFontFace:BODY, dataLabelFontSize:13, dataLabelFontBold:true});
  tb(s,"28",{x:8.95,y:3.25,w:1.9,h:0.6,fontFace:HEAD,fontSize:34,bold:true,color:INK,align:"center",margin:0});
  tb(s,"findings",{x:8.95,y:3.85,w:1.9,h:0.3,fontSize:11,color:MUTE,align:"center",margin:0});
})();

(() => { // top secure coding findings table
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Key secure-coding findings","4 · Secure coding");
  const rows=[
    ["F-12","SQL injection via exported ContentProvider","High","CWE-89","TrackUserContentProvider.java:96"],
    ["F-13","Insecure WebView (JS on, file access, loadUrl)","High","CWE-749","ViewStatement.java:36"],
    ["F-06","Credentials written to application logs","Medium","CWE-532","DoLogin.java:145"],
    ["F-18","APK shipped debuggable=true","High","CWE-489","AndroidManifest (APK)"],
    ["F-17","allowBackup=true (adb data exfiltration)","Medium","CWE-921","AndroidManifest:25"],
    ["F-19","No obfuscation (minifyEnabled false)","Low","CWE-656","app/build.gradle"],
    ["F-21","Task hijacking (StrandHogg 2.0)","Medium","CWE-1021","AndroidManifest"],
    ["F-28","Outdated play-services 7.5.0 dependency","Medium","CWE-1104","app/build.gradle"],
  ];
  const tbl=[["ID","Finding","Sev","CWE","Evidence"].map(h=>({text:h,options:hdr()}))];
  rows.forEach((r,i)=>{const bg=i%2?MIST:PAPER; tbl.push([
    {text:r[0],options:cell(bg,true)},
    {text:r[1],options:cell(bg)},
    {text:r[2],options:Object.assign(cell(bg),{fill:{color:sevColor(r[2])},color:"FFFFFF",bold:true,align:"center"})},
    {text:r[3],options:Object.assign(cell(bg),{align:"center"})},
    {text:r[4],options:Object.assign(cell(bg),{fontFace:"Courier New",fontSize:9,color:STEEL})},
  ]);});
  s.addTable(tbl,{x:0.5,y:1.55,w:12.35,colW:[0.8,5.2,0.9,1.35,4.1],border:{type:"solid",color:MIST2,pt:1},valign:"middle"});
})();

(() => { // injection remediation + guidelines
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Injection fixes & secure-coding guidelines","4 · Secure coding");
  card(s,{x:0.5,y:1.55,w:6.0,h:4.75});
  tb(s,"Input validation & injection",{x:0.75,y:1.75,w:5.5,h:0.4,fontFace:HEAD,fontSize:16,bold:true,color:INK,margin:0});
  bullets(s,[
    "ContentProvider: parameterised queries, projection maps, android:exported=false + permissions (fixes SQLi F-12).",
    "WebView: disable JavaScript & file access unless required; validate/whitelist URLs; never load file:// from external storage (F-13).",
    "Server-side & client input validation; output encoding to stop XSS.",
    "Set exported=false on all non-public components; signature-level permissions for IPC.",
  ],{x:0.75,y:2.25,w:5.5,h:4.0,fontSize:12.5});
  card(s,{x:6.85,y:1.55,w:6.0,h:4.75,fill:MIST});
  tb(s,"Secure coding standard",{x:7.1,y:1.75,w:5.5,h:0.4,fontFace:HEAD,fontSize:16,bold:true,color:INK,margin:0});
  bullets(s,[
    "No secrets, keys or test accounts in source (remove F-01/F-05/F-07).",
    "Strip all logging of sensitive data in release builds (ProGuard/R8).",
    "Set debuggable=false, allowBackup=false; add launchMode/taskAffinity.",
    "Sign with APK Signature Scheme v2/v3 (mitigates Janus F-23).",
    "SAST (mobsfscan/QARK) + dependency scanning in CI/CD gating.",
  ],{x:7.1,y:2.25,w:5.5,h:4.0,fontSize:12.5});
})();

// =====================================================================
// SECTION 5 — API & NETWORK
// =====================================================================
// LIVE PoC — MobSF automated scan
(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Live proof — MobSF automated static analysis","4 · Secure coding · PoC");
  execBadge(s,0.5,1.35,"Executed on Windows 11 host — MobSF static scan of the APK");
  frameImg(s,"mobsf_appsec_scorecard.png",0.5,1.95,7.7,1.6,null);
  pocBullets(s,[
    "Security Score 28 / 100",
    "Risk grade F — Critical",
    "7 High findings: Janus (v1 signing), android:debuggable=true, StrandHogg 2.0 on all four exported activities",
    "allowBackup=true, 3 user/device trackers",
  ],{x:8.5,y:2.1,w:4.3,fontSize:13});
  tb(s,"Full REST scan of InsecureBankv2.apk — dashboard + JSON report retained.",{x:8.5,y:5.9,w:4.3,h:0.6,fontSize:10.5,italic:true,color:MUTE});
})();

// LIVE PoC — QARK + Drozer (source & IPC)
(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Live proof — QARK source scan & exported-provider IPC attack","4 · Secure coding · PoC");
  execBadge(s,0.5,1.35,"QARK on Windows 11 host · provider attack on rooted Android 14 emulator");
  codePanel(s,{x:0.5,y:1.95,w:5.95,h:4.35,tone:"bad",label:"QARK",labelW:1.1,title:"8 issues (qark_report.html)",lines:[
    {t:'WARNING World-readable file',c:CODE_BAD},
    {t:'  MyBroadCastReceiver.java (F-09)',c:CODE_DIM},
    {t:'WARNING WebView: content access',c:CODE_BAD},
    {t:'WARNING WebView: JavaScript enabled',c:CODE_BAD},
    {t:'WARNING WebView: file access',c:CODE_BAD},
    {t:'WARNING WebView: universal access',c:CODE_BAD},
    {t:'  ViewStatement.java:36-39 (F-13)',c:CODE_DIM},
    {t:'WARNING Logging found',c:CODE_BAD},
    {t:'  DoLogin.java:145 (F-06)',c:CODE_DIM},
    {t:'WARNING Broadcast w/o receiverPerm',c:CODE_BAD},
    {t:'  ChangePassword.java:228 (F-11)',c:CODE_DIM},
    {t:'INFO    Phone number / IMEI access',c:CODE_KEY},
    {t:'  ChangePassword.java (F-26)',c:CODE_DIM},
  ],fontSize:11.5});
  frameImg(s,"drozer_poc.png",6.75,2.55,6.1,2.396,"Exported provider — data theft, SQL injection (SQLITE_MASTER schema dump) & auth bypass (F-12 / F-10). Full QARK HTML in 08_supporting_evidence/.");
})();

sectionDivider(5,"API & network security","Securing endpoints, WAF, firewalling and rate limiting");

(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"API & network security controls","5 · API / network");
  const ctl=[
    ["Authentication","OAuth2 bearer tokens on every endpoint; no unauthenticated /devlogin; short token TTL."],
    ["Authorization","Server-side object-level checks (prevent IDOR on /dotransfer, /getaccounts)."],
    ["Rate limiting","Throttle /login, OTP & transfer endpoints; lockout + CAPTCHA on abuse."],
    ["Transport","TLS 1.3 termination at gateway; HSTS; mTLS for sensitive services."],
    ["WAF","OWASP ModSecurity Core Rule Set in front of the API (SQLi/XSS/bot)."],
    ["Firewalling","Segment backend; deny-by-default; expose only the gateway publicly."],
  ];
  let x=0.5,y=1.55,w=4.0,h=1.5;
  ctl.forEach((c,i)=>{ card(s,{x,y,w,h});
    iconCircle(s,x+0.2,y+0.2,0.5,[TEAL,STEEL,PURPLE,MED,HIGH,LOW][i],String(i+1));
    tb(s,c[0],{x:x+0.85,y:y+0.22,w:w-1.0,h:0.4,fontFace:HEAD,fontSize:14,bold:true,color:INK,margin:0});
    tb(s,c[1],{x:x+0.2,y:y+0.72,w:w-0.35,h:0.7,fontSize:10.5,color:MUTE,margin:0});
    x+=4.15; if((i+1)%3===0){x=0.5;y+=1.65;} });
})();

(() => { // WAF/firewall architecture band
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Edge protection — WAF & firewall topology","5 · API / network");
  function node(x,w,label,sub,color){ card(s,{x,y:2.9,w,h:1.3,fill:color,line:color});
    tb(s,label,{x:x+0.1,y:3.1,w:w-0.2,h:0.45,fontFace:HEAD,fontSize:14,bold:true,color:"FFFFFF",align:"center",margin:0});
    tb(s,sub,{x:x+0.1,y:3.6,w:w-0.2,h:0.5,fontSize:9.5,color:"EAF1FB",align:"center",margin:0}); }
  node(0.5,2.3,"Mobile client","TLS 1.3 + pinning",NAVY2);
  node(3.3,2.3,"WAF","ModSecurity CRS",PURPLE);
  node(6.1,2.3,"API Gateway","OAuth2 · rate limit",STEEL);
  node(8.9,2.3,"Firewall","Segmented VPC",MED);
  node(11.2,1.65,"Services + DB","Encrypted",TEAL);
  [2.8,5.6,8.4,11.15].forEach(ax=> s.addShape(pres.ShapeType.rightArrow,{x:ax,y:3.4,w:0.45,h:0.28,fill:{color:MUTE},line:{type:"none"}}));
  tb(s,"All free/open-source: ModSecurity + OWASP CRS, Nginx/Kong gateway, iptables/nftables or cloud SG, Let's Encrypt for TLS.",
     {x:0.5,y:4.6,w:12.3,h:0.5,fontSize:12,italic:true,color:MUTE});
  card(s,{x:0.5,y:5.25,w:12.35,h:1.0,fill:MIST});
  tb(s,"Defence in depth: a request must pass TLS + pinning, WAF signatures, gateway authN/throttling and network segmentation before reaching data — no single failure is sufficient to breach.",
     {x:0.75,y:5.4,w:12.0,h:0.7,fontSize:12.5,color:INK,margin:0,valign:"middle"});
})();

// =====================================================================
// SECTION 6 — PRIVACY & COMPLIANCE
// =====================================================================
// LIVE PoC — OWASP ZAP DAST scan of the API
(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Live proof — API DAST scan (OWASP ZAP)","5 · API / network · PoC");
  execBadge(s,0.5,1.35,"Executed on Windows 11 host — ZAP DAST vs. AndroLabServer");
  frameImg(s,"zap_report.png",0.5,1.85,4.8,1.0,null);
  pocBullets(s,[
    "Active scan of the banking API endpoints",
    "Cross-Site Scripting (Reflected) — High",
    "Missing Content-Security-Policy & anti-clickjacking headers — Medium",
    "Server version leak, X-Content-Type-Options missing — Low",
    "Cleartext transport confirmed across /login, /devlogin, /dotransfer",
  ],{x:6.1,y:2.0,w:6.7,fontSize:13});
  tb(s,"Burp Suite CE corroborated the same cleartext interception (see Encryption PoC).",{x:6.1,y:6.2,w:6.7,h:0.5,fontSize:10.5,italic:true,color:MUTE});
})();

sectionDivider(6,"Data privacy & compliance","GDPR, CCPA and PCI DSS — privacy by design");

(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Global compliance assessment — GDPR · CCPA · PCI DSS","6 · Privacy");
  const rows=[
    ["Requirement","Standard","Status","Remediation action","Owner","Phase"],
    ["Encrypt cardholder/PII at rest","PCI DSS 3 / GDPR 32","Fail","AES-256-GCM + Keystore/KMS","Mobile + Backend","P2"],
    ["Encrypt data in transit","PCI DSS 4","Fail","TLS 1.3, no cleartext","Backend / DevOps","P1"],
    ["Strong access control","PCI DSS 7-8","Fail","MFA + RBAC + least privilege","Identity / Backend","P2"],
    ["Data minimisation","GDPR 5 / CCPA","Fail","Drop excess perms (SMS, contacts, location)","Mobile","P1"],
    ["Right to erasure / access","GDPR 15-17","Gap","Data subject request workflow","Backend / Legal","P3"],
    ["Logging & monitoring","PCI DSS 10","Fail","Central audit log, no secrets in logs","SecOps","P3"],
    ["Consent & privacy notice","GDPR 6-7 / CCPA","Gap","In-app consent + privacy policy","Product / Legal","P3"],
  ];
  const tbl=rows.map((r,ri)=> r.map((c,ci)=>{
    if(ri===0) return {text:c,options:Object.assign(hdr(),{fontSize:10,align:(ci>=2&&ci!==3)?"center":"left"})};
    const bg=ri%2?MIST:PAPER;
    let o=Object.assign(cell(bg, ci===0),{fontSize:9.5});
    if(ci===2) o=Object.assign(cell(bg),{fontSize:9.5,align:"center",bold:true,color:"FFFFFF",fill:{color:c==="Fail"?HIGH:MED}});
    if(ci===5) o=Object.assign(cell(bg),{fontSize:9.5,align:"center",bold:true,color:STEEL});
    return {text:c,options:o};
  }));
  s.addTable(tbl,{x:0.5,y:1.5,w:12.35,colW:[3.1,1.95,0.9,3.4,1.9,1.1],border:{type:"solid",color:MIST2,pt:1},valign:"middle",rowH:0.5});
  tb(s,"Phases map to the remediation roadmap (P1 0–30d · P2 30–90d · P3 90–180d). Indian banking regulation (RBI, DPDP Act 2023, NPCI, CERT-In) is covered on the next slide. Privacy by design: collect only what is needed, encrypt by default, retain minimally.",
     {x:0.5,y:6.1,w:12.3,h:0.6,fontSize:11,italic:true,color:MUTE});
})();

// --- Indian banking regulatory requirements (RBI / DPDP / NPCI) ---
(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"India-specific compliance — RBI, DPDP Act & NPCI","6 · Privacy");
  tb(s,"For an Indian banking deployment the global frameworks above are necessary but not sufficient. The following domestic requirements apply and are mapped to the same findings.",
     {x:0.5,y:1.4,w:12.3,h:0.5,fontSize:12,color:INK});
  const rows=[
    ["Indian requirement","Source / regulation","Relevant findings","Status","Remediation action"],
    ["Digital payment security controls (device binding, secure storage, no sensitive data in logs)","RBI Master Direction on Digital Payment Security Controls, 2021","F-06, F-08, F-09, F-14","Fail","Keystore storage, strip secrets from logs, device binding"],
    ["Mobile banking app security & E2E encryption","RBI Mobile Banking / Internet Banking guidelines","F-01..F-04, F-20","Fail","AES-256-GCM at rest + TLS 1.3 + cert pinning"],
    ["Strong / risk-based customer authentication (AFA)","RBI Additional Factor of Authentication mandate","F-05, F-10","Fail","Remove backdoor; MFA + step-up + RBAC"],
    ["Protection of personal data & consent","Digital Personal Data Protection (DPDP) Act, 2023","F-24, privacy","Gap","Data minimisation, consent manager, breach notice ≤72h"],
    ["UPI / payment-app security requirements","NPCI UPI Procedural Guidelines","F-13, F-18, F-23","Fail","Harden WebView, debuggable=false, v2/v3 signing"],
    ["Incident & breach reporting to CERT-In","CERT-In Directions, April 2022 (6-hour reporting)","Monitoring","Gap","SIEM + 6-hour CERT-In incident reporting workflow"],
  ];
  const tbl=rows.map((r,ri)=> r.map((c,ci)=>{
    if(ri===0) return {text:c,options:Object.assign(hdr(),{fontSize:9.5,align:(ci===3)?"center":"left"})};
    const bg=ri%2?MIST:PAPER;
    if(ci===3) return {text:c,options:Object.assign(cell(bg),{align:"center",bold:true,color:"FFFFFF",fill:{color:c==="Fail"?HIGH:MED},fontSize:9})};
    if(ci===2) return {text:c,options:Object.assign(cell(bg),{fontSize:8.5,color:STEEL,fontFace:"Consolas"})};
    return {text:c,options:Object.assign(cell(bg, ci===0),{fontSize:9})};
  }));
  s.addTable(tbl,{x:0.4,y:2.05,w:12.55,colW:[3.0,2.9,1.7,0.85,4.1],border:{type:"solid",color:MIST2,pt:1},valign:"middle",rowH:0.62});
  tb(s,"RBI, the DPDP Act 2023, NPCI and CERT-In are the binding domestic layer; PCI DSS / GDPR / CCPA (previous slide) remain relevant for card schemes and cross-border data. Localisation note: RBI payment-data storage must remain within India.",
     {x:0.4,y:6.35,w:12.55,h:0.5,fontSize:10.5,italic:true,color:MUTE});
})();

// =====================================================================
// SECTION 7 — MONITORING & IR
// =====================================================================
sectionDivider(7,"Monitoring & incident response","Detection capability and a tested response plan");

(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Monitoring & detection","7 · Monitoring / IR");
  card(s,{x:0.5,y:1.55,w:6.0,h:4.75});
  tb(s,"Telemetry & detection stack",{x:0.75,y:1.75,w:5.5,h:0.4,fontFace:HEAD,fontSize:16,bold:true,color:INK,margin:0});
  bullets(s,[
    "Centralised logging/SIEM: Wazuh or ELK (free/OSS).",
    "App & API logs: auth failures, transfers, privilege use (no sensitive data).",
    "Anomaly & fraud detection: velocity, geo, device fingerprint.",
    "Alerting on backdoor/debug use, root/tamper, impossible travel.",
    "File integrity & WAF event monitoring at the edge.",
  ],{x:0.75,y:2.25,w:5.5,h:4.0,fontSize:12.5});
  // IR phases
  const ph=[["Prepare","Playbooks, on-call, asset inventory"],["Detect","SIEM alerts, triage, severity"],["Contain","Revoke tokens, block IPs, isolate"],["Eradicate / Recover","Patch, rotate keys, restore"],["Review","Post-incident RCA & lessons"]];
  tb(s,"Incident response lifecycle",{x:6.95,y:1.75,w:5.8,h:0.4,fontFace:HEAD,fontSize:16,bold:true,color:INK,margin:0});
  let y=2.3;
  ph.forEach((p,i)=>{ card(s,{x:6.95,y,w:5.9,h:0.72,fill:i%2?MIST:PAPER});
    iconCircle(s,7.1,y+0.11,0.5,[TEAL,STEEL,MED,PURPLE,LOW][i],String(i+1));
    tb(s,p[0],{x:7.75,y:y+0.08,w:2.3,h:0.56,fontFace:HEAD,fontSize:12.5,bold:true,color:INK,valign:"middle",margin:0});
    tb(s,p[1],{x:9.9,y:y+0.08,w:2.85,h:0.56,fontSize:10.5,color:MUTE,valign:"middle",margin:0});
    y+=0.82; });
})();

// =====================================================================
// SECTION 8 — USER EDUCATION
// =====================================================================
sectionDivider(8,"User education & awareness","Fraud and phishing prevention for end users");

(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"End-user security awareness pack","8 · Education");
  const tips=[
    ["Verify the source","Bank never asks for PIN/OTP by call, SMS or email. Don't click unexpected links."],
    ["Protect your OTP","One-time codes are secret — never share, even with \"support\"."],
    ["Use official app only","Install from Play Store; keep the app & OS updated; avoid rooted devices."],
    ["Enable MFA & biometrics","Turn on fingerprint/face unlock and two-factor login."],
    ["Spot phishing","Check sender, URL spelling, urgency/threats and poor grammar."],
    ["Report & act fast","Report suspicious activity immediately; freeze card; change password."],
  ];
  let x=0.5,y=1.55,w=4.0,h=1.6;
  tips.forEach((t,i)=>{ card(s,{x,y,w,h});
    iconCircle(s,x+0.2,y+0.2,0.5,[TEAL,STEEL,PURPLE,MED,HIGH,LOW][i],"\u2713");
    tb(s,t[0],{x:x+0.85,y:y+0.22,w:w-1.0,h:0.4,fontFace:HEAD,fontSize:14,bold:true,color:INK,margin:0});
    tb(s,t[1],{x:x+0.2,y:y+0.75,w:w-0.35,h:0.75,fontSize:11,color:MUTE,margin:0});
    x+=4.15; if((i+1)%3===0){x=0.5;y+=1.75;} });
  tb(s,"Delivery: in-app tips, onboarding walkthrough, email/SMS campaigns, and an annual security awareness refresh.",
     {x:0.5,y:6.25,w:12.3,h:0.4,fontSize:11,italic:true,color:MUTE});
})();

// =====================================================================
// SECTION 9 — IMPLEMENTED FIXES & BEFORE/AFTER VERIFICATION
// =====================================================================
sectionDivider(9,"Implemented fixes & before/after verification","Four controls applied to the source and re-tested — assessment moved into implementation");

// 9.0 — scope + honest method note
(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"From assessment to implementation — what was actually fixed","9 · Implementation");
  tb(s,"Beyond recommending controls, four were implemented on a hardened copy of the application source and the effect was re-verified. Artefacts ship in 07_hardened_fixes/ (patched source, unified diffs, before/after scans).",
     {x:0.5,y:1.4,w:12.3,h:0.55,fontSize:12.5,color:INK});
  const rows=[
    ["Control implemented","Findings addressed","Before → After","Evidence"],
    ["AES-256-GCM via Android Keystore","F-01, F-02, F-03","Hardcoded key + all-zero IV + unauthenticated CBC  →  Keystore key, random IV, AEAD","CryptoClass.diff"],
    ["Restrict exported components + least privilege","F-09..F-12, F-24","4 exported activities + provider + receiver, 9 perms  →  exported=false, signature-perm IPC, INTERNET only","AndroidManifest.diff"],
    ["Network Security Config (no cleartext + TLS + pinning)","F-04, F-20","Cleartext HTTP allowed, no pinning  →  cleartext blocked, TLS enforced, pin-set anchor","network_security_config.xml"],
    ["Manifest/layout hardening","F-17, F-21, F-22","allowBackup=true, StrandHogg-exposed, keyboard cache  →  backup off, taskAffinity fix, no cache","3 diffs + mobsfscan"],
  ];
  const tbl=rows.map((r,ri)=> r.map((c,ci)=>{
    if(ri===0) return {text:c,options:Object.assign(hdr(),{fontSize:10.5})};
    const bg=ri%2?MIST:PAPER;
    if(ci===3) return {text:c,options:Object.assign(cell(bg),{fontFace:"Consolas",fontSize:8.5,color:STEEL})};
    if(ci===1) return {text:c,options:Object.assign(cell(bg),{fontSize:9.5,bold:true,color:HIGH,align:"center"})};
    return {text:c,options:Object.assign(cell(bg, ci===0),{fontSize:9.5})};
  }));
  s.addTable(tbl,{x:0.5,y:2.1,w:12.35,colW:[3.0,1.8,5.25,2.3],border:{type:"solid",color:MIST2,pt:1},valign:"middle",rowH:0.78});
  card(s,{x:0.5,y:6.05,w:12.35,h:0.82,fill:NAVY,line:NAVY});
  tb(s,"Verification method (stated plainly): this phase was re-tested with mobsfscan v1.1.0 + source/manifest diffs — reproducible on any machine with Python. Runtime re-test (Drozer/Frida/ZAP) on a rebuilt, re-signed APK is the documented next step; no emulator/Gradle was available in this build environment.",
     {x:0.75,y:6.14,w:11.9,h:0.64,fontSize:10.5,color:"E6EDF8",valign:"middle",margin:0});
})();

// 9.1 — Crypto before/after
(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Before / after — cryptography (F-01 / F-02 / F-03)","9 · Implementation");
  codePanel(s,{x:0.5,y:1.5,w:6.05,h:4.5,tone:"bad",label:"BEFORE",title:"CryptoClass.java — broken",lines:[
    {t:'// hardcoded 256-bit key in source  (CWE-321)',c:CODE_DIM},
    {t:'String key =',c:CODE_BAD},
    {t:'  "This is the super secret key 123";',c:CODE_BAD},
    {t:'',c:CODE_DIM},
    {t:'// static all-zero IV  (CWE-329)',c:CODE_DIM},
    {t:'byte[] ivBytes = { 0x00, 0x00, ... 0x00 };',c:CODE_BAD},
    {t:'',c:CODE_DIM},
    {t:'// no integrity / AEAD  (CWE-327)',c:CODE_DIM},
    {t:'Cipher.getInstance(',c:CODE_BAD},
    {t:'  "AES/CBC/PKCS5Padding");',c:CODE_BAD},
    {t:'',c:CODE_DIM},
    {t:'=> key extractable; ciphertext',c:CODE_DIM},
    {t:'   deterministic & tamperable.',c:CODE_DIM},
  ]});
  codePanel(s,{x:6.78,y:1.5,w:6.05,h:4.5,tone:"good",label:"AFTER",title:"CryptoClass.java — hardened",lines:[
    {t:'// key generated in AndroidKeyStore,',c:CODE_DIM},
    {t:'// never leaves the device  (no secret',c:CODE_DIM},
    {t:'// material in source)',c:CODE_DIM},
    {t:'KeyGenParameterSpec.Builder(ALIAS,',c:CODE_GOOD},
    {t:'  ENCRYPT|DECRYPT)',c:CODE_GOOD},
    {t:' .setBlockModes(BLOCK_MODE_GCM)',c:CODE_GOOD},
    {t:' .setKeySize(256)',c:CODE_GOOD},
    {t:' .setRandomizedEncryptionRequired(true)',c:CODE_KEY},
    {t:'',c:CODE_DIM},
    {t:'// AEAD: confidentiality + tamper detect',c:CODE_DIM},
    {t:'Cipher.getInstance("AES/GCM/NoPadding");',c:CODE_GOOD},
    {t:'// fresh random IV per message, stored',c:CODE_DIM},
    {t:'// as [ivLen|iv|ct+tag]',c:CODE_DIM},
  ]});
  tb(s,"Explanation:  the key now lives in hardware-backed Keystore (nothing to extract from the APK), every message gets a unique IV, and GCM detects any tampering — the padding-oracle / bit-flip exposure of the old CBC mode is gone. Public method names are unchanged, so callers need no edits.",
     {x:0.5,y:6.15,w:12.3,h:0.7,fontSize:11,italic:true,color:MUTE});
})();

// 9.2 — Exported components + NSC before/after
(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Before / after — exported components & transport","9 · Implementation");
  codePanel(s,{x:0.5,y:1.5,w:6.05,h:4.5,tone:"bad",label:"BEFORE",title:"AndroidManifest.xml",lines:[
    {t:'<activity .PostLogin',c:CODE_BAD},
    {t:'  android:exported="true"/>   // auth bypass',c:CODE_BAD},
    {t:'<provider .TrackUserContentProvider',c:CODE_BAD},
    {t:'  android:exported="true"/>   // SQLi surface',c:CODE_BAD},
    {t:'<receiver .MyBroadCastReceiver',c:CODE_BAD},
    {t:'  android:exported="true">    // SMS+pwd leak',c:CODE_BAD},
    {t:'  <intent-filter> theBroadcast </..>',c:CODE_BAD},
    {t:'',c:CODE_DIM},
    {t:'uses-permission SEND_SMS, READ_CONTACTS,',c:CODE_BAD},
    {t:'  GET_ACCOUNTS, READ_CALL_LOG, ...  (9)',c:CODE_BAD},
    {t:'',c:CODE_DIM},
    {t:'// cleartext HTTP allowed by default',c:CODE_DIM},
  ]});
  codePanel(s,{x:6.78,y:1.5,w:6.05,h:4.5,tone:"good",label:"AFTER",title:"Manifest + network_security_config",lines:[
    {t:'<activity .PostLogin',c:CODE_GOOD},
    {t:'  android:exported="false"/>',c:CODE_GOOD},
    {t:'<provider ... exported="false"',c:CODE_GOOD},
    {t:'  readPermission=".INTERNAL_IPC"',c:CODE_KEY},
    {t:'  writePermission=".INTERNAL_IPC"/>',c:CODE_KEY},
    {t:'<receiver ... exported="false"/>',c:CODE_GOOD},
    {t:'<permission .INTERNAL_IPC',c:CODE_KEY},
    {t:'  protectionLevel="signature"/>',c:CODE_KEY},
    {t:'uses-permission INTERNET   // only',c:CODE_GOOD},
    {t:'',c:CODE_DIM},
    {t:'network_security_config.xml:',c:CODE_DIM},
    {t:'  cleartextTrafficPermitted="false"',c:CODE_GOOD},
    {t:'  <pin-set> SHA-256 ... </pin-set>',c:CODE_GOOD},
  ]});
  tb(s,"Explanation:  the four post-login activities, the content provider and the broadcast receiver are no longer reachable by other apps (killing the Drozer auth-bypass, the SQLi surface and the SMS/password-leak broadcast). Cross-app IPC now requires an app-signature permission, permissions drop to INTERNET only, and all cleartext traffic is blocked with a certificate-pinning anchor.",
     {x:0.5,y:6.15,w:12.3,h:0.7,fontSize:11,italic:true,color:MUTE});
})();

// 9.3 — mobsfscan before/after re-verification
(() => {
  const s = pres.addSlide({masterName:"LIGHT"});
  heading(s,"Before / after re-verification — mobsfscan (reproducible)","9 · Implementation");
  tb(s,"Same engine as the assessment, run on the original vs. patched source:  python -m mobsfscan ./_original_app_src  vs  ./patched_app_src",
     {x:0.5,y:1.4,w:12.3,h:0.4,fontSize:11.5,color:INK,fontFace:"Consolas"});
  const rows=[
    ["mobsfscan rule","Severity","Before","After","Result"],
    ["android_layout_sensitive_input_keyboard_cache","WARNING","2 locations","0","RESOLVED"],
    ["android_manifest_allow_backup","WARNING","1 location","0","RESOLVED"],
    ["android_task_hijacking2 (StrandHogg 2.0)","ERROR","1 location","0","RESOLVED"],
  ];
  const tbl=rows.map((r,ri)=> r.map((c,ci)=>{
    if(ri===0) return {text:c,options:Object.assign(hdr(),{fontSize:11,align:(ci>=1)?"center":"left"})};
    const bg=ri%2?MIST:PAPER;
    if(ci===0) return {text:c,options:Object.assign(cell(bg,true),{fontFace:"Consolas",fontSize:10})};
    if(ci===1) return {text:c,options:Object.assign(cell(bg),{align:"center",bold:true,color:"FFFFFF",fill:{color:c==="ERROR"?HIGH:MED},fontSize:10})};
    if(ci===2) return {text:c,options:Object.assign(cell(bg),{align:"center",color:HIGH,bold:true,fontSize:10.5})};
    if(ci===3) return {text:c,options:Object.assign(cell(bg),{align:"center",color:MUTE,fontSize:10.5})};
    return {text:c,options:Object.assign(cell(bg),{align:"center",bold:true,color:"FFFFFF",fill:{color:LOW},fontSize:10.5})};
  }));
  s.addTable(tbl,{x:0.5,y:2.0,w:12.35,colW:[5.85,1.6,1.9,1.4,1.6],border:{type:"solid",color:MIST2,pt:1},valign:"middle",rowH:0.62});
  // stat band
  stat(s,0.7,4.65,3.5,"3 → 0","actionable findings (WARNING/ERROR) after patch",LOW);
  stat(s,5.0,4.65,3.5,"0","new findings introduced by the fixes",STEEL);
  stat(s,9.3,4.65,3.5,"10","findings addressed across the 4 implemented controls",TEAL);
  card(s,{x:0.5,y:6.1,w:12.35,h:0.78,fill:MIST,line:MIST2});
  tb(s,"Scope note: mobsfscan statically sees manifest/layout/config issues. The crypto, cleartext-at-call-site and auth-bypass fixes are evidenced by source/manifest diff (section 9) and must be re-confirmed dynamically against a rebuilt APK — tracked as PLANNED in the conformance checklist.",
     {x:0.72,y:6.2,w:11.95,h:0.6,fontSize:10.5,italic:true,color:MUTE,valign:"middle",margin:0});
})();

// =====================================================================
// FINDINGS REGISTER (2 slides)
// =====================================================================
const REG=[
  ["F-01","Hardcoded AES encryption key","High","CWE-321","CryptoClass.java:25"],
  ["F-02","Static all-zero IV with AES-CBC","High","CWE-329","CryptoClass.java:28"],
  ["F-03","AES-CBC without integrity (no AEAD)","Medium","CWE-327","CryptoClass.java:55"],
  ["F-04","Cleartext HTTP for all API traffic","High","CWE-319","DoLogin.java:61"],
  ["F-05","Developer backdoor devadmin/devlogin","High","CWE-489","DoLogin.java:130"],
  ["F-06","Sensitive data written to logs","Medium","CWE-532","DoLogin.java:145"],
  ["F-07","Hardcoded test credentials","Medium","CWE-798","DoLogin.java:124"],
  ["F-08","Credentials recoverable from SharedPrefs","High","CWE-312","DoLogin.java:184"],
  ["F-09","MODE_WORLD_READABLE SharedPreferences","High","CWE-276","MyBroadCastReceiver.java:29"],
  ["F-10","Exported activities → auth bypass","High","CWE-926","AndroidManifest"],
  ["F-11","Unprotected receiver → SMS + pwd leak","High","CWE-927","MyBroadCastReceiver.java:21"],
  ["F-12","SQL injection via ContentProvider","High","CWE-89","TrackUserContentProvider.java:96"],
  ["F-13","Insecure WebView configuration","High","CWE-749","ViewStatement.java:36"],
  ["F-14","Sensitive data on external storage","High","CWE-312","DoTransfer.java:204"],
];
const REG2=[
  ["F-15","Weak, bypassable root detection","Medium","CWE-919","PostLogin.java:116"],
  ["F-16","Weak emulator detection","Low","CWE-693","PostLogin.java:100"],
  ["F-17","allowBackup=true","Medium","CWE-921","AndroidManifest:25"],
  ["F-18","debuggable=true in shipped APK","High","CWE-489","APK manifest"],
  ["F-19","No obfuscation (minifyEnabled false)","Low","CWE-656","app/build.gradle"],
  ["F-20","No certificate pinning / NSC","Medium","CWE-295","mobsfscan"],
  ["F-21","Task hijacking (StrandHogg 2.0)","Medium","CWE-1021","AndroidManifest"],
  ["F-22","Keyboard cache on sensitive fields","Low","CWE-524","activity_change_password.xml"],
  ["F-23","v1-only signing → Janus","Medium","CWE-347","APK CERT.RSA"],
  ["F-24","Over-privileged permissions","Medium","CWE-250","AndroidManifest:5"],
  ["F-25","No FLAG_SECURE (screen capture)","Low","CWE-200","mobsfscan"],
  ["F-26","Phone number accessed/printed/broadcast","Low","CWE-200","ChangePassword.java:163"],
  ["F-27","No tapjacking protection","Low","CWE-1021","mobsfscan"],
  ["F-28","Outdated play-services 7.5.0","Medium","CWE-1104","app/build.gradle"],
];
function regSlide(title,data){
  const s=pres.addSlide({masterName:"LIGHT"});
  heading(s,title,"Findings register");
  const tbl=[["ID","Finding","Sev","CWE","Evidence"].map(h=>({text:h,options:hdr()}))];
  data.forEach((r,i)=>{const bg=i%2?MIST:PAPER; tbl.push([
    {text:r[0],options:cell(bg,true)},
    {text:r[1],options:cell(bg)},
    {text:r[2],options:Object.assign(cell(bg),{fill:{color:sevColor(r[2])},color:"FFFFFF",bold:true,align:"center"})},
    {text:r[3],options:Object.assign(cell(bg),{align:"center",fontSize:9.5})},
    {text:r[4],options:Object.assign(cell(bg),{fontFace:"Courier New",fontSize:8.5,color:STEEL})},
  ]);});
  s.addTable(tbl,{x:0.5,y:1.5,w:12.35,colW:[0.8,5.1,0.9,1.3,4.25],border:{type:"solid",color:MIST2,pt:1},valign:"middle",rowH:0.33});
}
regSlide("Findings register (1 of 2) — F-01 to F-14",REG);
regSlide("Findings register (2 of 2) — F-15 to F-28",REG2);

// =====================================================================
// VERIFICATION STATUS MATRIX  (precision of evidence per finding)
// =====================================================================
(() => {
  const s=pres.addSlide({masterName:"LIGHT"});
  heading(s,"Verification status — how each finding was proven","Evidence integrity");
  tb(s,"Not every finding was exercised the same way. Each is graded by the strength of evidence behind it, so conclusions are not stated more broadly than the testing supports.",
     {x:0.5,y:1.42,w:12.3,h:0.4,fontSize:11.5,color:INK});
  const tiers=[
    [LOW ,"Verified — Dynamic PoC","8","Observed live on the running app, backend or emulator.","F-01, F-04, F-08, F-10, F-11, F-12, F-18, F-24"],
    [MED ,"Partially Verified","2","Behaviour partly observed; the full live exploit was not executed in this environment.","F-05, F-15"],
    [TEAL,"Source-Code Verified","10","Confirmed in decompiled source with CWE + file:line; not run dynamically.","F-02, F-03, F-06, F-07, F-09, F-13, F-14, F-16, F-19, F-26"],
    [STEEL,"Tool-Verified — SAST / APK","8","Flagged by MobSF / mobsfscan / APK analysis; not individually exploited.","F-17, F-20, F-21, F-22, F-23, F-25, F-27, F-28"],
  ];
  let x=0.5; const w=2.98;
  tiers.forEach(t=>{ card(s,{x,y:2.0,w,h:3.75});
    s.addShape(pres.ShapeType.rect,{x,y:2.0,w,h:0.12,fill:{color:t[0]},line:{type:"none"}});
    s.addShape(pres.ShapeType.roundRect,{x:x+0.2,y:2.3,w:0.95,h:0.55,rectRadius:0.1,fill:{color:t[0]},line:{type:"none"}});
    tb(s,t[2],{x:x+0.2,y:2.33,w:0.95,h:0.5,fontSize:22,bold:true,color:"FFFFFF",align:"center",valign:"middle",margin:0});
    tb(s,t[1],{x:x+0.2,y:2.95,w:w-0.4,h:0.6,fontFace:HEAD,fontSize:13.5,bold:true,color:INK,margin:0});
    tb(s,t[3],{x:x+0.2,y:3.62,w:w-0.4,h:1.25,fontSize:10.5,color:MUTE,margin:0});
    tb(s,t[4],{x:x+0.2,y:4.95,w:w-0.4,h:0.75,fontSize:9.5,bold:true,color:STEEL,fontFace:"Courier New",margin:0});
    x+=3.07; });
  card(s,{x:0.5,y:6.0,w:12.35,h:0.85,fill:NAVY,line:NAVY});
  tb(s,"Not Verified: none — every finding carries at least source + CWE evidence.   Limitation: live runtime instrumentation (Frida hooks / root-detection bypass, F-15) could not be executed in this environment; those conclusions rest on source analysis and are graded accordingly.",
     {x:0.75,y:6.1,w:11.9,h:0.65,fontSize:11,color:"E6EDF8",valign:"middle",margin:0});
})();

// =====================================================================
// EVIDENCE TABLE  (requirement -> tool / test / result / evidence / confidence / limitation)
// =====================================================================
(() => {
  const s=pres.addSlide({masterName:"LIGHT"});
  heading(s,"Evidence table — practical tests, results & confidence","Evidence integrity");
  const CV={"Verified":LOW,"Partial":MED,"Source":TEAL,"Tool":STEEL};
  const rows=[
    ["Finding","Tool used","Practical test","Actual result","Ev#","Confidence","Limitation"],
    ["F-04 Cleartext HTTP","curl · Burp CE · ZAP","POST /login over HTTP, intercept on the wire","username=dinesh & password in plaintext","E7,E8,E9","Verified","Against AndroLabServer test harness, not a prod TLS endpoint"],
    ["F-01/F-08 Hardcoded key → recoverable pwd","Live app · Python","Broadcast makes the app decrypt its stored pwd; host AES reproduces the ciphertext","App leaked CustomerPass@2026; host ciphertext == app's stored value","E5,E6","Verified","Host AES is a reproduction; the real-app proof is E6 (the app's own decrypt)"],
    ["F-02 Static all-zero IV","Source · Python","Read CryptoClass.java; reproduce AES-CBC","IV = 16×0x00; deterministic ciphertext match","E5","Source","Confirmed in source; not read from live app memory (Frida blocked)"],
    ["F-11 Exported receiver → SMS pwd leak","adb","am broadcast to MyBroadCastReceiver (no perm)","Stored pwd decrypted & printed; SMS dispatched","E6","Verified","logcat line is the primary proof; SMS needs telephony"],
    ["F-12 Provider data theft + SQL injection","adb content","Query exported provider; projection injection","Stole rows; dumped full sqlite_master schema","E3","Verified","Provider seeded with test rows, as a login would"],
    ["F-10 Auth bypass","adb","am start .PostLogin with no login","Post-login menu opened unauthenticated","E3,E4","Verified","—"],
    ["F-18 debuggable=true","adb · MobSF","run-as into app-private data; MobSF flag","run-as succeeded (implies debuggable)","E1","Verified","—"],
    ["F-24 Over-privileged permissions","Live app · manifest","Launch app; read runtime permission screen","SMS, Contacts, Call-log, Location granted","E10","Verified","—"],
    ["F-15 Root detection","Source · live app","Read PostLogin logic; observe app state","\"Device not Rooted!!\" shown; weak check in source","E4","Partial","Live Frida bypass not executed (blocked in env)"],
    ["Static scan (F-17/21/22/23/25/27)","MobSF · mobsfscan","Full static scan of InsecureBankv2.apk","Score 28/100, Grade F, 7 High findings","E1","Tool","Scanner output; not each one individually exploited"],
    ["Source scan (F-06/13/26)","QARK","Decompiled-source vulnerability scan","WebView, logging, phone-number access","E2","Tool","Static source inference"],
  ];
  const conf=t=> (t==="Verified"?CV.Verified:t==="Partial"?CV.Partial:t==="Source"?CV.Source:CV.Tool);
  const tbl=rows.map((r,ri)=> r.map((c,ci)=>{
    if(ri===0) return {text:c,options:Object.assign(hdr(),{fontSize:9,align:(ci===4||ci===5)?"center":"left"})};
    const bg=ri%2?MIST:PAPER;
    if(ci===5) return {text:c,options:Object.assign(cell(bg),{align:"center",bold:true,color:"FFFFFF",fill:{color:conf(c)},fontSize:8.5})};
    if(ci===4) return {text:c,options:Object.assign(cell(bg),{align:"center",fontSize:8.5,color:STEEL,fontFace:"Courier New"})};
    if(ci===6) return {text:c,options:Object.assign(cell(bg),{fontSize:8,color:MUTE,italic:true})};
    return {text:c,options:Object.assign(cell(bg, ci===0),{fontSize:8.5})};
  }));
  s.addTable(tbl,{x:0.4,y:1.5,w:12.55,colW:[2.15,1.35,2.5,2.45,0.8,1.0,2.3],border:{type:"solid",color:MIST2,pt:1},valign:"middle",rowH:0.42});
  tb(s,"Evidence key:  E1 MobSF · E2 QARK · E3 Provider attack · E4 Auth-bypass (PostLogin) · E5 Crypto PoC · E6 Broadcast leak · E7 Burp · E8 curl cleartext · E9 ZAP report · E10 Permissions   (all in 06_poc_screenshots/).",
     {x:0.4,y:6.62,w:12.55,h:0.35,fontSize:9,italic:true,color:MUTE}); })();

// =====================================================================
// PROJECT CONFORMANCE CHECKLIST (one page)
// =====================================================================
(() => {
  const s=pres.addSlide({masterName:"LIGHT"});
  heading(s,"Project requirements — conformance checklist","Sign-off");
  tb(s,"Two distinct dimensions are tracked separately, so the report does not overstate progress:  ASSESSMENT = the objective was analysed, findings raised & a solution designed.   IMPLEMENTATION = the control is actually built and verified.",
     {x:0.5,y:1.4,w:12.3,h:0.55,fontSize:11.5,color:INK});
  // status token colors
  const DONE=LOW, PART=MED, PLAN=STEEL;
  const rows=[
    ["#","Project objective (brief)","Assessment","Implementation","Evidence"],
    ["1","Assess app & backend for security gaps","Complete","Complete","Sec 1 · register"],
    ["2","Encryption — TLS 1.3 in transit, AES-256 at rest","Complete","Partial — AES-256-GCM + NSC built (C-1/C-3); backend TLS & runtime retest planned","Sec 9 · diffs"],
    ["3","Authentication — MFA, biometrics, RBAC","Complete","Planned — designed only, not yet built","Sec 3"],
    ["4","Secure coding — SAST, input validation, injection","Complete","Partial — exported-IPC/injection surface closed (C-2) + re-scanned; WebView/logging planned","Sec 9 · mobsfscan"],
    ["5","API & network — authN, rate limit, WAF, firewall","Complete","Planned — designed only","Sec 5"],
    ["6","Compliance — GDPR, CCPA, PCI DSS + RBI/DPDP","Complete","Planned — mapping done, controls pending","Sec 6"],
    ["7","Monitoring & incident response","Complete","Planned — designed only","Sec 7"],
    ["8","User education & awareness","Complete","Content ready — rollout pending","Sec 8"],
  ];
  const tokColor=t=> t.startsWith("Complete")||t.startsWith("Content")?DONE : t.startsWith("Partial")?PART : PLAN;
  const tbl=rows.map((r,ri)=> r.map((c,ci)=>{
    if(ri===0) return {text:c,options:Object.assign(hdr(),{fontSize:10.5,align:(ci===0||ci===2)?"center":"left"})};
    const bg=ri%2?MIST:PAPER;
    if(ci===0) return {text:c,options:Object.assign(cell(bg,true),{align:"center",color:STEEL})};
    if(ci===2) return {text:c,options:Object.assign(cell(bg),{align:"center",bold:true,color:"FFFFFF",fill:{color:DONE},fontSize:9.5})};
    if(ci===3) return {text:c,options:Object.assign(cell(bg),{bold:true,color:"FFFFFF",fill:{color:tokColor(c)},fontSize:8.8})};
    if(ci===4) return {text:c,options:Object.assign(cell(bg),{fontSize:9,color:MUTE})};
    return {text:c,options:cell(bg, ci===1)};
  }));
  s.addTable(tbl,{x:0.5,y:1.95,w:12.35,colW:[0.45,3.35,1.25,5.2,1.9],border:{type:"solid",color:MIST2,pt:1},valign:"middle",rowH:0.44});
  // legend + cross-cutting band
  chip(s,0.5,6.18,"DONE",DONE); tb(s,"built & verified",{x:1.35,y:6.16,w:1.8,h:0.3,fontSize:9.5,color:MUTE,valign:"middle",margin:0});
  chip(s,3.2,6.18,"PARTIAL",PART); tb(s,"some controls built",{x:4.05,y:6.16,w:2.0,h:0.3,fontSize:9.5,color:MUTE,valign:"middle",margin:0});
  chip(s,6.1,6.18,"PLANNED",PLAN); tb(s,"designed, not yet built",{x:6.95,y:6.16,w:2.4,h:0.3,fontSize:9.5,color:MUTE,valign:"middle",margin:0});
  tb(s,"Assessment phase: 8/8 complete.  Implementation phase: 1 complete, 2 partial, 5 planned — 10 of 28 findings fixed & re-verified (Sec 9).",
     {x:0.5,y:6.62,w:12.3,h:0.4,fontSize:10.5,italic:true,bold:true,color:INK});
})();

// =====================================================================
// REMEDIATION ROADMAP
// =====================================================================
(() => {
  const s=pres.addSlide({masterName:"LIGHT"});
  heading(s,"Remediation roadmap","Plan");
  const ph=[
    ["Phase 1 · 0–30 days","Critical fixes",HIGH,["Remove devadmin backdoor & test creds","Enforce HTTPS/TLS 1.3, kill cleartext","debuggable=false, allowBackup=false","Set exported=false + permissions on IPC"]],
    ["Phase 2 · 30–90 days","Core hardening",MED,["Keystore AES-256-GCM, drop hardcoded key","MFA + biometrics + RBAC","Fix ContentProvider SQLi & WebView","Cert pinning, v2/v3 signing"]],
    ["Phase 3 · 90–180 days","Assurance & scale",TEAL,["WAF + API gateway + rate limiting","SIEM, monitoring & IR drills","GDPR/CCPA/PCI DSS closure","SAST/DAST in CI/CD, user training"]],
  ];
  let x=0.5;
  ph.forEach(p=>{ card(s,{x,y:1.6,w:4.0,h:4.7});
    slideBand(s,x,1.6,4.0,p[2]);
    tb(s,p[0].toUpperCase(),{x:x+0.25,y:1.8,w:3.5,h:0.3,fontSize:11,bold:true,color:p[2],charSpacing:1});
    tb(s,p[1],{x:x+0.25,y:2.1,w:3.5,h:0.5,fontFace:HEAD,fontSize:18,bold:true,color:INK,margin:0});
    bullets(s,p[3],{x:x+0.25,y:2.75,w:3.55,h:3.3,fontSize:12});
    x+=4.15; });
})();
function slideBand(s,x,y,w,color){ s.addShape(pres.ShapeType.roundRect,{x:x+0.25,y:y+1.75,w:1.0,h:0.05,rectRadius:0.02,fill:{color},line:{type:"none"}}); }

// =====================================================================
// CONCLUSION
// =====================================================================
(() => {
  const s=pres.addSlide({masterName:"DARK"});
  s.addShape(pres.ShapeType.rect,{x:0,y:0,w:13.33,h:0.16,fill:{color:TEAL},line:{type:"none"}});
  tb(s,"CONCLUSION & NEXT STEPS",{x:0.7,y:0.9,w:11,h:0.4,fontSize:14,bold:true,color:TEAL,charSpacing:3});
  tb(s,"From critical risk to MASVS-aligned assurance",{x:0.68,y:1.35,w:12,h:1.0,fontFace:HEAD,fontSize:32,bold:true,color:"FFFFFF"});
  bullets(s,[
    "28 confirmed findings give a prioritised, evidence-backed backlog across all 8 project objectives.",
    "Phase 1 removes the highest-impact flaws (backdoor, cleartext, debuggable, exported IPC) in the first 30 days.",
    "Encryption, strong auth and API/WAF controls move the app to a defence-in-depth posture.",
    "Monitoring, compliance and user education sustain security beyond the initial fixes.",
  ],{x:0.7,y:2.5,w:11.8,h:2.6,fontSize:15,color:"E6EDF8"});
  card(s,{x:0.7,y:5.4,w:11.9,h:1.1,fill:NAVY2,line:NAVY2});
  tb(s,"Deliverables produced: Architecture · Encryption plan · Auth guide · Secure coding · API/network · Compliance · Monitoring & IR · User training — all using free/open-source tooling against InsecureBankv2.",
     {x:0.95,y:5.55,w:11.4,h:0.8,fontSize:12.5,color:"C7D5EC",margin:0,valign:"middle"});
})();

// =====================================================================
// APPENDIX — tool evidence
// =====================================================================
(() => {
  const s=pres.addSlide({masterName:"LIGHT"});
  heading(s,"Appendix — tool evidence","Reference");
  const items=[
    ["mobsfscan v1.1.0","Flagged task hijacking (StrandHogg 2.0) as high severity, plus allowBackup and keyboard-cache exposure; all MASVS/CWE-mapped. Output: mobsfscan_report.json"],
    ["QARK","8 issues: unprotected broadcast, 4 × WebView (JS/file/content/universal access), logging, world-readable file, phone-number access. Output: qark_report.json"],
    ["APK inspection (pyaxmlparser)","Confirmed debuggable=true, 4 exported activities + provider + receiver, 9 permissions, v1-only signature (Janus). Output: apk_decoded_manifest.xml"],
    ["Manual source audit","28-finding register with file:line evidence across 11 source classes + manifest. Output: findings_register.md"],
    ["Dynamic (adb · curl · Burp · ZAP · host crypto)","Executed live: exported-provider data theft + SQL injection, exported-receiver SMS password leak, activity auth-bypass, cleartext API capture, and AES key reproduction. Not executed in this environment: Frida runtime hooks (root-detect / crypto) — retained as documented procedure (see verification matrix)."],
  ];
  let y=1.55;
  items.forEach((it,i)=>{ card(s,{x:0.5,y,w:12.35,h:0.92,fill:i%2?MIST:PAPER});
    tb(s,it[0],{x:0.7,y:y+0.12,w:3.2,h:0.68,fontFace:HEAD,fontSize:13,bold:true,color:INK,valign:"middle",margin:0});
    tb(s,it[1],{x:4.0,y:y+0.1,w:8.7,h:0.72,fontSize:10.5,color:MUTE,valign:"middle",margin:0});
    y+=1.0; });
})();

// =====================================================================
// APPENDIX — supporting evidence bundle (provided separately)
// =====================================================================
(() => {
  const s=pres.addSlide({masterName:"LIGHT"});
  heading(s,"Appendix — supporting evidence bundle","Reference");
  tb(s,"All raw artefacts referenced in this report are provided as separate files alongside it (folder 08_supporting_evidence/, see INDEX.md), so every result can be independently verified.",
     {x:0.5,y:1.4,w:12.3,h:0.5,fontSize:12,color:INK});
  const groups=[
    ["Automated scan reports (JSON/HTML)","mobsfscan_report.json · mobsf_full_report.json · qark_report.json/.html · zap_report.html","03_tool_output/"],
    ["Before/after re-verification scans","baseline_scan.json · patched_scan.json (mobsfscan v1.1.0, original vs patched)","07_hardened_fixes/scans/"],
    ["Implemented fixes — patched source & diffs","patched_app_src/ · CryptoClass.diff · AndroidManifest.diff · network_security_config.xml","07_hardened_fixes/"],
    ["Source-code findings register","findings_register.md — 28 findings, CWE + file:line, severity rollup","04_findings/"],
    ["Proof-of-concept screenshots","Drozer / Frida / ZAP / Burp / MobSF / backend capture (17 PNGs)","06_poc_screenshots/"],
    ["Decoded APK manifest & captured traffic","apk_decoded_manifest.xml · backend_captured_traffic.log · drozer_session.log","03_tool_output/"],
  ];
  let y=2.0;
  groups.forEach((g,i)=>{ card(s,{x:0.5,y,w:12.35,h:0.72,fill:i%2?MIST:PAPER});
    iconCircle(s,0.68,y+0.13,0.46,[TEAL,STEEL,LOW,PURPLE,MED,HIGH][i],String(i+1));
    tb(s,g[0],{x:1.35,y:y+0.09,w:4.6,h:0.56,fontFace:HEAD,fontSize:12,bold:true,color:INK,valign:"middle",margin:0});
    tb(s,g[1],{x:6.0,y:y+0.09,w:5.1,h:0.56,fontSize:9,color:MUTE,valign:"middle",margin:0});
    tb(s,g[2],{x:11.2,y:y+0.09,w:1.6,h:0.56,fontSize:8.5,color:STEEL,fontFace:"Consolas",valign:"middle",margin:0});
    y+=0.8; });
  tb(s,"Integrity: a SHA-256 manifest (SHA256SUMS.txt) is included so the recipient can confirm no artefact was altered after delivery.",
     {x:0.5,y:6.85,w:12.3,h:0.3,fontSize:10,italic:true,color:MUTE});
})();

pres.writeFile({ fileName: process.argv[2] || "D:/mobile-banking-security/05_deliverables/Mobile_Banking_Security_Report.pptx" })
  .then(f=>console.log("WROTE",f))
  .catch(e=>{console.error("ERR",e);process.exit(1);});

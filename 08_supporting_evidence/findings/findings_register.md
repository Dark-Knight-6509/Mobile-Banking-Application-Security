# InsecureBankv2 — Security Findings Register

Target: `com.android.insecurebankv2` (InsecureBankv2.apk, v2.0 / manifest versionName 1.0)
Build: minSdk 15, targetSdk 26 (APK compiled 22), `minifyEnabled false`
Evidence sources: Manual source audit · mobsfscan v1.1.0 · QARK · APK manifest/signature inspection
Severity scale: Critical / High / Medium / Low (CVSS-style qualitative)

| # | Finding | Severity | CWE | Evidence (file:line) | Source |
|---|---------|----------|-----|----------------------|--------|
| F-01 | Hardcoded AES encryption key | High | CWE-321 | CryptoClass.java:25 `key="This is the super secret key 123"` | Manual |
| F-02 | Static all-zero IV with AES-CBC | High | CWE-329/1204 | CryptoClass.java:28-30 | Manual |
| F-03 | AES-CBC without integrity (no AEAD/GCM) | Medium | CWE-327 | CryptoClass.java:55,77 | Manual |
| F-04 | Cleartext HTTP for all API traffic | High | CWE-319 | DoLogin.java:61; ChangePassword.java:70; DoTransfer.java:78 | Manual/QARK |
| F-05 | Developer backdoor account `devadmin` → `/devlogin` | High | CWE-489/912 | DoLogin.java:118,130-133 | Manual |
| F-06 | Sensitive data (credentials) written to logs | Medium | CWE-532 | DoLogin.java:145; DoTransfer.java:200,220; ChangePassword.java:86,165 | Manual/QARK |
| F-07 | Hardcoded test credentials in source | Medium | CWE-798 | DoLogin.java:124-125; ChangePassword.java:134-135 | Manual |
| F-08 | Credentials recoverable from local SharedPreferences | High | CWE-312/522 | DoLogin.saveCreds:184-197; LoginActivity.fillData:126-158 | Manual |
| F-09 | `MODE_WORLD_READABLE` SharedPreferences | High | CWE-276 | MyBroadCastReceiver.java:29 | Manual |
| F-10 | Exported activities enable auth bypass | High | CWE-926 | Manifest PostLogin/DoTransfer/ViewStatement/ChangePassword; APK-confirmed | Manual/APK |
| F-11 | Unprotected exported BroadcastReceiver → arbitrary SMS + password disclosure | High | CWE-925/927 | MyBroadCastReceiver.java:21-44; ChangePassword.java:214-231 | Manual/QARK |
| F-12 | Exported ContentProvider + SQL injection | High | CWE-89/926 | TrackUserContentProvider.java:72,96-133; Manifest:69-73 | Manual |
| F-13 | Insecure WebView (JS on, file access, loads file://, saveFormData) | High | CWE-749/79 | ViewStatement.java:36-44; MyWebViewClient.java:11-13 | Manual/QARK |
| F-14 | Sensitive financial data on world-readable external storage | High | CWE-312/922 | DoTransfer.java:204-207,223; ViewStatement.java:30-38 | Manual |
| F-15 | Weak, trivially bypassable root detection | Medium | CWE-919 | PostLogin.java:116-156 | Manual |
| F-16 | Weak emulator detection | Low | CWE-693 | PostLogin.java:100-113 | Manual |
| F-17 | `android:allowBackup="true"` (adb data exfiltration) | Medium | CWE-921/530 | Manifest:25 | mobsfscan/APK |
| F-18 | `android:debuggable="true"` in shipped APK | High | CWE-489 | APK decoded manifest | APK |
| F-19 | No code obfuscation (`minifyEnabled false`) | Low | CWE-656 | app/build.gradle | Manual |
| F-20 | No certificate pinning / no network security config | Medium | CWE-295 | mobsfscan android_certificate_pinning | mobsfscan |
| F-21 | Task hijacking (StrandHogg 2.0) — no launchMode/taskAffinity | Medium | CWE-1021 | Manifest (mobsfscan ERROR) | mobsfscan |
| F-22 | Keyboard cache on sensitive input fields | Low | CWE-524 | res/layout/activity_change_password.xml | mobsfscan |
| F-23 | v1(JAR)-only signing → Janus (CVE-2017-13156) | Medium | CWE-347 | APK: CERT.RSA only, no v2/v3 block | APK |
| F-24 | Over-privileged permissions (SEND_SMS, READ_CONTACTS, GET_ACCOUNTS, location, call log) | Medium | CWE-250 | Manifest:5-22; APK permissions | Manual/APK |
| F-25 | No FLAG_SECURE (screen capture / recents leakage) | Low | CWE-200 | mobsfscan android_prevent_screenshot | mobsfscan |
| F-26 | Phone number (Line1/IMEI) accessed, printed, broadcast | Low | CWE-200 | ChangePassword.java:163-165 | QARK |
| F-27 | No tapjacking protection | Low | CWE-1021 | mobsfscan android_detect_tapjacking | mobsfscan |
| F-28 | Outdated vulnerable dependency (play-services 7.5.0, 2015) | Medium | CWE-1104 | app/build.gradle | Manual |

## Severity rollup
- High: F-01, F-02, F-04, F-05, F-08, F-09, F-10, F-11, F-12, F-13, F-14, F-18 (12)
- Medium: F-03, F-06, F-07, F-15, F-17, F-20, F-21, F-23, F-24, F-28 (10)
- Low: F-16, F-19, F-22, F-25, F-26, F-27 (6)

## Dynamic exploitation (procedure — requires rooted emulator/device; not executed in this static env, outcomes source-confirmed)
- **Drozer** — attack surface + provider/activity/broadcast abuse:
  - `run app.package.attacksurface com.android.insecurebankv2`
  - `run app.provider.query content://com.android.insecurebankv2.TrackUserContentProvider/trackerusers` (data theft)
  - `run app.provider.query content://.../trackerusers --selection "1=1) UNION SELECT name,sql FROM sqlite_master--"` (SQLi, F-12)
  - `run app.activity.start --component com.android.insecurebankv2 com.android.insecurebankv2.PostLogin` (auth bypass, F-10)
  - `run app.broadcast.send --action theBroadcast --extra string phonenumber 5554 --extra string newpass Hacked@123` (SMS abuse + password leak, F-11)
- **Frida** — runtime instrumentation:
  - Hook `PostLogin.doesSUexist`/`doesSuperuserApkExist` → return false (root-detection bypass, F-15)
  - Hook `CryptoClass.aesDeccryptedString` → dump plaintext password at runtime (F-01/F-08)
- **Burp / OWASP ZAP** — network/API (AndroLabServer Flask backend):
  - Proxy `/login`, `/devlogin`, `/changepassword`, `/dotransfer`, `/getaccounts` — all cleartext (F-04), full credential capture; ZAP active scan for IDOR/authz on backend.

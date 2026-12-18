# InsecureBankv2 — Remediation Implementation & Before/After Verification

**Scope of this document:** This is the *implementation* phase that follows the assessment.
Four security controls were **actually applied** to a hardened copy of the application source
(`07_hardened_fixes/patched_app_src/`) and the effect was **re-verified** with the same static
analysis engine used in the assessment (mobsfscan v1.1.0), plus source/manifest diffs.

> **Verification method (stated honestly).** This environment has mobsfscan + the full source
> tree but **no Android emulator, Gradle, or apktool**, so "before/after" here means
> **(a)** reproducible mobsfscan finding deltas, **(b)** source/manifest diffs, and
> **(c)** the hardened config files — *not* runtime emulator screenshots. The commands below
> reproduce the result on any machine with Python + mobsfscan. Runtime (Drozer/Frida/ZAP)
> re-testing on a rebuilt APK is listed as the next step.

---

## Controls implemented

| # | Control | Findings addressed | Files changed |
|---|---------|--------------------|---------------|
| C-1 | **AES-256-GCM via Android Keystore** (replaces hardcoded key + all-zero IV + unauthenticated CBC) | F-01, F-02, F-03 | `java/.../CryptoClass.java` |
| C-2 | **Restrict exported Android components** (activities/provider/receiver `exported=false`, signature permission on IPC, least-privilege permissions) | F-09, F-10, F-11, F-12, F-24 | `AndroidManifest.xml` |
| C-3 | **Network Security Config** — block all cleartext + enforce TLS + certificate pinning anchor | F-04, F-20 | `res/xml/network_security_config.xml`, `AndroidManifest.xml` |
| C-4 | **Manifest/layout hardening** — `allowBackup=false`, StrandHogg task-hijacking mitigation, keyboard-cache off on password fields | F-17, F-21, F-22 | `AndroidManifest.xml`, `res/layout/activity_change_password.xml`, `res/layout/activity_log_main.xml` |

---

## C-1 · Cryptography (F-01 / F-02 / F-03)

**Before** (`CryptoClass.java`):
- `String key = "This is the super secret key 123";` — hardcoded 256-bit key in source (CWE-321).
- `byte[] ivBytes = {0x00 ×16};` — static all-zero IV (CWE-329).
- `Cipher.getInstance("AES/CBC/PKCS5Padding")` — CBC, no integrity; vulnerable to bit-flipping / padding-oracle (CWE-327).

**After:**
- Key is generated in and never leaves the **AndroidKeyStore** (hardware-backed where available); no key material in source.
- `AES/GCM/NoPadding` (AEAD) — confidentiality **and** tamper detection.
- A fresh random 12-byte IV per message (`setRandomizedEncryptionRequired(true)`), stored with the ciphertext as `[ivLen | iv | ct+tag]`.
- Public method names `aesEncryptedString` / `aesDeccryptedString` unchanged → drop-in for existing callers (`DoLogin`, `ChangePassword`).

Diff: `diffs/CryptoClass.diff`

## C-2 · Exported components (F-09/F-10/F-11/F-12/F-24)

- `PostLogin`, `DoTransfer`, `ViewStatement`, `ChangePassword`: `exported="true"` → `"false"` (kills the Drozer auth-bypass of F-10).
- `MyBroadCastReceiver`: `exported="false"` and the implicit `theBroadcast` intent-filter removed (kills F-11 SMS abuse + password leak).
- `TrackUserContentProvider`: `exported="false"` + `readPermission`/`writePermission` set to a new **signature-level** permission `INTERNAL_IPC` (kills the F-12 cross-app SQLi surface).
- Permissions reduced to `INTERNET` only — `SEND_SMS`, `READ_CONTACTS`, `GET_ACCOUNTS`, `READ_PHONE_STATE`, `READ_CALL_LOG`, `READ_PROFILE`, `WRITE/READ_EXTERNAL_STORAGE` removed (F-24).

Diff: `diffs/AndroidManifest.diff`

## C-3 · Transport security (F-04 / F-20)

- New `res/xml/network_security_config.xml`: `cleartextTrafficPermitted="false"` app-wide (blocks the F-04 cleartext HTTP channel), plus a `<pin-set>` certificate-pinning anchor for the banking API domain (F-20). Placeholder SPKI pins must be swapped for the real leaf/intermediate before release.
- Wired via `android:networkSecurityConfig="@xml/network_security_config"` on `<application>`.
- Paired with the `app/build.gradle` change below (`minSdk 24`, `targetSdk 34`) so the platform enforces TLS 1.2+ (TLS 1.3 on API 29+).

Added file: `diffs/network_security_config.added.txt`

## C-4 · Manifest / layout hardening (F-17 / F-21 / F-22)

- `android:allowBackup="false"` + `fullBackupContent="false"` → no `adb backup` data exfiltration (F-17).
- Entry activity: `launchMode="singleInstance"` + `taskAffinity=""` → StrandHogg 1.0 & 2.0 mitigation (F-21).
- Password fields: `android:password="true"` → `inputType="textPassword|textNoSuggestions"` + `importantForAutofill="no"` → no keyboard-cache/suggestion leakage (F-22).

Diffs: `diffs/activity_change_password.diff`, `diffs/activity_log_main.diff`

### Companion build.gradle change (documented; Gradle not runnable in this env)
```gradle
android {
    compileSdkVersion 34
    defaultConfig {
        minSdkVersion 24      // was 15 — enforces TLS 1.2+, EncryptedSharedPreferences-capable
        targetSdkVersion 34   // was 26 — platform-level StrandHogg + scoped storage
    }
    buildTypes {
        release {
            minifyEnabled true          // was false (F-19)
            shrinkResources true
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }
}
// Signing config must enable v2/v3 APK signature scheme (fixes F-23 Janus).
```

---

## Before/After static re-verification (mobsfscan v1.1.0)

Reproduce:
```bash
python -m mobsfscan ./_original_app_src --json > scans/baseline_scan.json
python -m mobsfscan ./patched_app_src   --json > scans/patched_scan.json
```

| Rule | Severity | Before | After |
|------|----------|--------|-------|
| `android_layout_sensitive_input_keyboard_cache` | WARNING | 2 locations | **0 — RESOLVED** |
| `android_manifest_allow_backup` | WARNING | 1 location | **0 — RESOLVED** |
| `android_task_hijacking2` (StrandHogg 2.0) | ERROR | 1 location | **0 — RESOLVED** |

**Actionable findings (WARNING/ERROR with code locations): 3 → 0. No new findings introduced.**

Findings that mobsfscan cannot see statically (hardcoded key, cleartext HTTP at the call sites,
exported-component auth bypass) were proven in the assessment by manual audit + Drozer/Frida/ZAP;
their fixes (C-1/C-2/C-3) are evidenced here by source/manifest diff and must be re-confirmed by
re-running those dynamic tests against a rebuilt, re-signed APK — the recommended next step.

---

## Assessment completion vs. implementation completion

| Phase | Status |
|-------|--------|
| Assessment (all 28 findings identified, evidenced, rated) | **COMPLETE** |
| Implementation — C-1..C-4 (10 findings) applied to source + statically re-verified | **COMPLETE (this phase)** |
| Implementation — remaining 18 findings (incl. MFA, RBAC, logging, WebView, root detection) | **PLANNED / not yet implemented** |
| Runtime re-test of C-1..C-4 on rebuilt APK (Drozer/Frida/ZAP) | **PLANNED** |

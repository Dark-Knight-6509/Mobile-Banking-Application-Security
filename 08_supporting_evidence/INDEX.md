# Supporting Evidence Bundle — InsecureBankv2 Security Report

This folder contains every raw artefact referenced in **Mobile_Banking_Security_Report.pptx/pdf**,
provided separately so that each result can be independently verified. Integrity hashes for all
files are in `SHA256SUMS.txt` (verify with `sha256sum -c SHA256SUMS.txt`).

Target: `com.android.insecurebankv2` (InsecureBankv2.apk) · Standard: OWASP MASVS/MSTG + RBI/DPDP
Report revision: rev 2 (2026-11-18)

---

## 1. `scan_reports/` — automated analysis output
| File | Tool | What it shows |
|------|------|---------------|
| `mobsfscan_report.json` | mobsfscan v1.1.0 | SAST findings (task hijacking, allowBackup, keyboard cache, missing controls) |
| `mobsf_full_report.json` | MobSF | Full static scan: AppSec scorecard, permissions, certificate, code analysis |
| `qark_report.json` / `.html` | QARK | Exported-component, WebView, logging, world-readable-file issues |
| `zap_report.html` | OWASP ZAP | DAST scan of the AndroLabServer backend |

## 2. `apk_analysis/` — APK & dynamic capture
| File | What it shows |
|------|---------------|
| `apk_decoded_manifest.xml` | Decoded manifest: debuggable=true, exported components, permissions, signing |
| `backend_captured_traffic.log` | Cleartext HTTP traffic captured against the backend (F-04) |
| `drozer_session.log` | Drozer attack-surface / provider / activity / broadcast session |
| `frida_output.txt`, `frida_insecurebank.js` | Frida instrumentation script & output (crypto/root-detection hooks) |

## 3. `findings/` — the assessment register
| File | What it shows |
|------|---------------|
| `findings_register.md` | All 28 findings: severity, CWE, `file:line` evidence, source, severity rollup, dynamic procedures |

## 4. `poc_screenshots/` — proof-of-concept captures (16 PNG)
Drozer auth-bypass & broadcast abuse, Frida hooks, ZAP/Burp cleartext capture, MobSF scorecard,
backend capture, overprivileged permissions, app login/post-login. Filenames are self-describing.

## 5. `implemented_fixes/` — IMPLEMENTATION phase (new in rev 2)
The four controls that were **actually applied** and re-verified. See report Section 9.
| Path | What it shows |
|------|---------------|
| `REMEDIATION_IMPLEMENTATION.md` | Full write-up: controls, findings fixed, before/after method, next steps |
| `patched_app_src/` | Hardened application source (manifest, CryptoClass, network_security_config, layouts) |
| `diffs/*.diff` | Unified before/after diffs for each changed file |
| `scans/baseline_scan.json` | mobsfscan of the **original** source (before) |
| `scans/patched_scan.json` | mobsfscan of the **patched** source (after) — 3 actionable findings → 0 |

### Reproduce the before/after scan
```bash
python -m mobsfscan ./implemented_fixes/patched_app_src --json
# compare against scans/baseline_scan.json
```

---

### Assessment vs. implementation (read this alongside the conformance checklist)
- **Assessment:** complete for all 8 objectives (28 findings identified, evidenced, rated).
- **Implementation:** 4 controls built & statically re-verified (10 findings); the remaining
  controls (MFA, RBAC, WebView, logging, monitoring, WAF) are **designed but not yet built**.
- **Not done in this environment:** runtime re-test on a rebuilt/re-signed APK (no emulator/Gradle);
  this is the recommended next step.

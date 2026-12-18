<div align="center">

# 🔐 Implementing Security Measures for a Mobile Banking Application

### A full security assessment, remediation and compliance exercise on InsecureBankv2

![platform](https://img.shields.io/badge/platform-Android-informational)
![target](https://img.shields.io/badge/target-InsecureBankv2-red)
![findings](https://img.shields.io/badge/findings-28%20(12H%20%2F%2010M%20%2F%206L)-critical)
![standard](https://img.shields.io/badge/standard-OWASP%20MASVS%20%7C%20RBI%20%7C%20DPDP-blue)
![license](https://img.shields.io/badge/license-MIT-green)

</div>

---

> ## ⚖️ LEGAL & ETHICAL USE — READ FIRST
> This is a **defensive security assessment** of **InsecureBankv2**, a deliberately
> vulnerable training app, run entirely in an **isolated lab against throwaway
> accounts and a local test backend** — no production system, real bank, or real
> customer data was ever involved. The material here exists to **find, prove and
> fix** weaknesses. Testing any application you are not explicitly authorised to
> test is illegal in most jurisdictions. **You are solely responsible** for how
> you use this.

---

A company-assigned project that takes a mobile banking application end to end:
**assess → prove → remediate → verify → map to regulation.** The target is
Dinesh Shetty's open-source **InsecureBankv2** (`com.android.insecurebankv2`)
talking to a local test backend. The assessment produced **28 findings**
(12 High / 10 Medium / 6 Low), each tied to a CWE and `file:line` evidence;
**four core controls were then actually implemented** in a hardened copy of the
source and re-verified.

Everything is reproducible and every claim is backed by an artefact committed in
this repo — a scan report, a decoded manifest, a log, a before/after diff or a
screenshot.

## Table of contents
- [Results at a glance](#results-at-a-glance)
- [Deliverables](#deliverables)
- [Repository layout](#repository-layout)
- [The test target](#the-test-target)
- [Findings register](#findings-register-summary)
- [Remediation implemented](#remediation-implemented)
- [Evidence & verification integrity](#evidence--verification-integrity)
- [Regulatory mapping](#regulatory-mapping)
- [Reproduce the static before/after](#reproduce-the-static-beforeafter)
- [Not committed, by design](#not-committed-by-design)
- [Licensing & attribution](#licensing--attribution)

## Results at a glance

| Result | Evidence |
|---|---|
| **28 findings** identified, each with CWE + `file:line` + source | `04_findings/findings_register.md` |
| MobSF static analysis: **security score 28/100, Grade F** | `03_tool_output/mobsf_full_report.json`, `06_poc_screenshots/` |
| Exported components (activities / provider / receiver) → auth-bypass & data-theft surface | `03_tool_output/`, PoC screenshots |
| Hardcoded symmetric key + static IV → stored secrets recoverable | `04_findings/` (F-01/F-02/F-08) |
| All API traffic observed in cleartext against the local test backend | `03_tool_output/`, `06_poc_screenshots/` |
| **4 core controls implemented** in a hardened source copy and re-scanned | `07_hardened_fixes/` |
| Static re-verification: **3 actionable scanner findings → 0, no regressions** | `07_hardened_fixes/scans/` |
| Mapped to **RBI, DPDP Act 2023, NPCI, CERT-In** + OWASP MASVS / PCI DSS | report Section 6 |

The two-sided headline: the app is broken in depth, and the remediation shows
each class of fix with a measurable before/after — not just recommendations.

## Deliverables

| Deliverable | Where |
|---|---|
| **Full report (PDF)** — 61 slides | [`05_deliverables/Mobile_Banking_Security_Report.pdf`](05_deliverables/Mobile_Banking_Security_Report.pdf) |
| **Full report (PPTX)** | [`05_deliverables/Mobile_Banking_Security_Report.pptx`](05_deliverables/Mobile_Banking_Security_Report.pptx) |
| **PoC evidence pack (PPTX)** | [`05_deliverables/InsecureBankv2_PoC_Evidence_Pack.pptx`](05_deliverables/InsecureBankv2_PoC_Evidence_Pack.pptx) |
| **Findings register** | [`04_findings/findings_register.md`](04_findings/findings_register.md) |
| **Remediation write-up** | [`07_hardened_fixes/REMEDIATION_IMPLEMENTATION.md`](07_hardened_fixes/REMEDIATION_IMPLEMENTATION.md) |
| **Supporting-evidence bundle** (indexed + SHA-256) | [`08_supporting_evidence/`](08_supporting_evidence/) |

The decks are generated from code: `05_deliverables/build_deck.js` (body) and
`build_poc_deck.js` (annex), merged by `combine.ps1`. Rebuild with
`npm install && node build_deck.js` (then `combine.ps1` for the merged
deliverable).

## Repository layout

```
Mobile-Banking-Application-Security/
├── 02_apk/                  # the specific assessed APK (SHA-256 cited in the evidence)
├── 03_tool_output/          # raw scanner / analysis output (MobSF, QARK, manifest, logs)
├── 04_findings/
│   └── findings_register.md # all 28 findings: severity, CWE, file:line, source
├── 05_deliverables/
│   ├── Mobile_Banking_Security_Report.pdf / .pptx   # the 61-slide report
│   ├── InsecureBankv2_PoC_Evidence_Pack.pptx
│   ├── build_deck.js · build_poc_deck.js · combine.ps1   # deck generators
│   └── package.json         # pptxgenjs + playwright (run npm install)
├── 06_poc_screenshots/      # proof-of-concept captures referenced by the report
├── 07_hardened_fixes/       # the IMPLEMENTATION phase
│   ├── REMEDIATION_IMPLEMENTATION.md
│   ├── _original_app_src/   # pristine source (for diffing)
│   ├── patched_app_src/     # hardened source (4 controls applied)
│   ├── diffs/               # unified before/after diffs
│   └── scans/               # mobsfscan baseline vs patched
└── 08_supporting_evidence/  # everything above, bundled + INDEX.md + SHA256SUMS.txt
```

## The test target

**InsecureBankv2** is not included in this repo — clone it from upstream so the
assessed code is reproducible from source:

```bash
git clone https://github.com/dineshshetty/Android-InsecureBankv2.git
```

Only the specific APK that was analysed is kept, in `02_apk/`, because its
SHA-256 is referenced throughout the findings and scan reports (so the static
analysis is pinned to one exact binary). The companion test backend
(`AndroLabServer`) ships with the upstream project.

## Findings register (summary)

28 findings, each carrying a CWE and `file:line` evidence in
[`04_findings/findings_register.md`](04_findings/findings_register.md). By theme:

- **Cryptography** — hardcoded symmetric key, static IV, unauthenticated mode (CWE-321/329/327).
- **Data at rest** — credentials recoverable from local storage; world-readable prefs; sensitive data on external storage (CWE-312/276/922).
- **Transport** — all API traffic in cleartext; no TLS config; no certificate pinning (CWE-319/295).
- **Exported components** — activities enabling auth bypass, an exported receiver leaking data, an exported provider exposing an injection surface (CWE-926/925/89).
- **Platform hardening** — backup enabled, debuggable build, task-hijacking exposure, keyboard cache, weak root/emulator checks, legacy signing, over-privileged permissions, outdated dependency (CWE-921/489/1021/919/347/250/1104).
- **Access control** — a developer backdoor account (CWE-489/912).

Severity rollup: **12 High · 10 Medium · 6 Low.**

## Remediation implemented

Four controls were **actually applied** to a hardened source copy
(`07_hardened_fixes/patched_app_src/`, with the pristine `_original_app_src/`
kept for diffing) and documented in
[`REMEDIATION_IMPLEMENTATION.md`](07_hardened_fixes/REMEDIATION_IMPLEMENTATION.md):

| Control | What changed | Findings addressed |
|---|---|---|
| **C-1 · Cryptography** | AES-256-GCM (AEAD) with a key generated in the Android Keystore and a fresh random IV per message; no key material in source. Drop-in method names. | F-01, F-02, F-03 |
| **C-2 · Exported components** | Activities / provider / receiver set `exported=false`, signature-level permission on IPC, permissions reduced to `INTERNET`. | F-09, F-10, F-11, F-12, F-24 |
| **C-3 · Transport** | Network Security Config blocking cleartext, enforcing TLS, with a certificate-pinning anchor. | F-04, F-20 |
| **C-4 · Platform hardening** | `allowBackup=false`, task-hijacking mitigation, keyboard-cache off on sensitive fields. | F-17, F-21, F-22 |

Unified diffs for every changed file are in `07_hardened_fixes/diffs/`.

## Evidence & verification integrity

The report grades every finding by **how strongly it was proven**, so nothing is
claimed more broadly than the testing supports:

- **Verified (dynamic PoC)** — observed on the running app / backend / emulator.
- **Partially verified** — behaviour partly observed; full live exploit not run in this environment.
- **Source-code verified** — confirmed in source with CWE + `file:line`.
- **Tool-verified (SAST / APK)** — flagged by MobSF / mobsfscan / APK analysis.

Honesty notes carried in the deck: the remediation before/after is a
**static re-verification** (mobsfscan deltas + source diffs) — runtime re-test of
the rebuilt APK is listed as the next step; and where a host reproduction stands
in for a blocked live tool, it is labelled as a reproduction, not a live capture.
All supporting files carry SHA-256 hashes in
`08_supporting_evidence/SHA256SUMS.txt` (`sha256sum -c`).

## Regulatory mapping

Beyond OWASP MASVS/MSTG and PCI DSS / GDPR / CCPA, the report maps findings to
the binding Indian framework: **RBI** Master Direction on Digital Payment
Security Controls (2021) and AFA mandate, the **DPDP Act 2023**, **NPCI** UPI
guidelines, and **CERT-In** 6-hour incident reporting — with the control that
closes each gap.

## Reproduce the static before/after

```bash
# requires Python + mobsfscan (pip install mobsfscan)
cd 07_hardened_fixes
python -m mobsfscan ./_original_app_src --json > scans/baseline_scan.json
python -m mobsfscan ./patched_app_src   --json > scans/patched_scan.json
# actionable scanner findings: 3 -> 0, no new findings
```

## Not committed, by design

| Path | Why it is absent |
|---|---|
| `01_source/` (upstream InsecureBankv2, ~45 MB) | A pristine upstream checkout. Clone it yourself (above) rather than re-host it. |
| `05_deliverables/node_modules/` | Deck generator dependencies — run `npm install`. |
| `06_poc_screenshots/_macos_originals_backup/` | Superseded earlier renders, kept only locally. |

## Licensing & attribution

This assessment and its deliverables are released under the [MIT License](LICENSE).
The target application, **InsecureBankv2**, is © Dinesh Shetty, MIT-licensed, and
is referenced (not vendored) from
[its upstream repository](https://github.com/dineshshetty/Android-InsecureBankv2).
Tool names (MobSF, QARK, OWASP ZAP, Drozer, Frida, Burp Suite) belong to their
respective projects.

<div align="center">
<sub>Defensive security assessment · isolated lab · authorized use only</sub>
</div>

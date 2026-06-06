---
name: "ProxyShell Exploitation"
category: "vulnerability"
aliases: ["CVE-2021-34473", "Exchange SSRF chain"]
severity: "high"
firstSeen: 2021-08-06
lastSeen: 2026-03-22
featured: false
summary: "Exploitation of the ProxyShell chain against on-premises Microsoft Exchange, granting pre-authentication remote code execution and web-shell deployment on mail servers."
tags: ["exchange", "ssrf", "rce", "web-shell", "n-day"]
mitre:
  - { id: "T1190", tactic: "Initial Access", technique: "Exploit Public-Facing Application" }
  - { id: "T1505.003", tactic: "Persistence", technique: "Server Software Component: Web Shell" }
  - { id: "T1114.002", tactic: "Collection", technique: "Email Collection: Remote Email Collection" }
iocs:
  - { type: "url", value: "https://mail.victim.example/autodiscover/autodiscover.json" }
  - { type: "ip", value: "198.51.100.140" }
  - { type: "sha256", value: "1337c0de1337c0de1337c0de1337c0de1337c0de1337c0de1337c0de1337c0de" }
references:
  - { title: "CVE-2021-34473", url: "https://nvd.nist.gov/vuln/detail/CVE-2021-34473" }
  - { title: "ATT&CK — Web Shell", url: "https://attack.mitre.org/techniques/T1505/003/" }
---

## Overview

**ProxyShell** chains three Exchange vulnerabilities (CVE-2021-34473, -34523, -31207) to achieve
unauthenticated remote code execution. It abuses the Autodiscover/PowerShell back-end through a
server-side request forgery primitive, then writes an ASPX web shell into a web-accessible directory.

## Observed activity

Honeynet Exchange emulation captures probes against `autodiscover.json` with crafted `Email` and
`X-Rps-CAT` parameters. Successful operators follow up with web-shell writes under
`\aspnet_client\` and bulk mailbox export requests.

## Detection notes

- Anomalous `POST` requests to `/autodiscover/autodiscover.json` with embedded back-end paths.
- New `.aspx` files in Exchange web directories.
- Unexpected `New-MailboxExportRequest` operations in Exchange logs.

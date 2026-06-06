---
name: "Cobalt Strike"
category: "tool"
aliases: ["CS Beacon", "Cobaltstrike"]
severity: "high"
firstSeen: 2021-01-12
lastSeen: 2026-06-02
featured: true
summary: "A commercial adversary-simulation framework widely abused by intrusion operators for post-exploitation, lateral movement, and command-and-control via its Beacon implant."
tags: ["c2", "post-exploitation", "beacon", "windows", "red-team"]
mitre:
  - { id: "T1071.001", tactic: "Command and Control", technique: "Application Layer Protocol: Web Protocols" }
  - { id: "T1055", tactic: "Defense Evasion", technique: "Process Injection" }
  - { id: "T1021.002", tactic: "Lateral Movement", technique: "SMB/Windows Admin Shares" }
  - { id: "T1573.002", tactic: "Command and Control", technique: "Encrypted Channel: Asymmetric Cryptography" }
iocs:
  - { type: "domain", value: "update.cdn-sync.example" }
  - { type: "url", value: "https://update.cdn-sync.example/jquery-3.3.1.min.js" }
  - { type: "ip", value: "198.51.100.66" }
  - { type: "md5", value: "0123456789abcdef0123456789abcdef" }
references:
  - { title: "MITRE ATT&CK — Cobalt Strike (S0154)", url: "https://attack.mitre.org/software/S0154/" }
  - { title: "OpenThreatGrid sensor signatures", url: "https://github.com/OpenThreatGrid" }
---

## Overview

Cobalt Strike is a legitimate red-team platform whose cracked and leaked builds are routinely abused
by criminal and state-aligned operators. Its **Beacon** payload supports flexible C2 over HTTP(S),
DNS, and SMB named pipes, with highly configurable "malleable" profiles that mimic benign traffic.

## Indicators in telemetry

Beacon's default malleable profiles leave recognizable patterns — fixed URI paths, jittered check-in
intervals, and characteristic TLS certificate fields. Default team-server deployments expose a known
JARM fingerprint and a default self-signed certificate that honeynet TLS probes frequently capture.

## Detection notes

- Periodic beaconing with configurable jitter to a small set of URIs.
- Named-pipe lateral movement (`\\.\pipe\msagent_*` style defaults).
- Look for the default `Content-Type` and `User-Agent` strings from un-customized profiles.

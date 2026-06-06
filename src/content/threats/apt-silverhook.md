---
name: "APT-SilverHook"
category: "apt"
aliases: ["SilverHook", "TG-4471"]
severity: "critical"
firstSeen: 2024-03-18
lastSeen: 2026-05-28
featured: true
summary: "A financially-motivated intrusion cluster targeting edge appliances and exposed management interfaces, characterized by rapid exploitation of n-day vulnerabilities and living-off-the-land tradecraft."
tags: ["apt", "edge-devices", "n-day", "lotl", "exfiltration"]
mitre:
  - { id: "T1190", tactic: "Initial Access", technique: "Exploit Public-Facing Application" }
  - { id: "T1133", tactic: "Persistence", technique: "External Remote Services" }
  - { id: "T1567.002", tactic: "Exfiltration", technique: "Exfiltration to Cloud Storage" }
  - { id: "T1505.003", tactic: "Persistence", technique: "Server Software Component: Web Shell" }
iocs:
  - { type: "ip", value: "203.0.113.47" }
  - { type: "domain", value: "sync.silverhook-relay.example" }
  - { type: "url", value: "https://sync.silverhook-relay.example/v2/upload" }
  - { type: "sha256", value: "deadbeefcafef00d1234567890abcdefdeadbeefcafef00d1234567890abcdef" }
references:
  - { title: "ATT&CK — Exploit Public-Facing Application", url: "https://attack.mitre.org/techniques/T1190/" }
  - { title: "OpenThreatGrid intrusion notes", url: "https://github.com/OpenThreatGrid" }
---

## Overview

`APT-SilverHook` is a tracking name for a cluster of intrusions sharing infrastructure, tooling, and
victimology. The actor specializes in **edge appliances** — VPN concentrators, mail gateways, and
remote-management panels — moving from public disclosure of a vulnerability to mass exploitation
within days.

## Tradecraft

Once inside, SilverHook favors living-off-the-land binaries and legitimate remote-access tooling over
custom malware, reducing its detectable footprint. Data is staged in archives and exfiltrated to
attacker-controlled cloud storage over TLS to blend with normal egress.

## Detection notes

- Sudden web-shell artifacts on internet-facing appliances after a CVE disclosure.
- Outbound TLS to newly-registered domains following the `*-relay.example` naming convention.
- Use of built-in admin utilities at unusual hours from edge devices.

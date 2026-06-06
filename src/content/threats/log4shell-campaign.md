---
name: "Log4Shell Mass-Scan Campaign"
category: "campaign"
aliases: ["CVE-2021-44228 exploitation", "JNDI-Sweep"]
severity: "critical"
firstSeen: 2021-12-10
lastSeen: 2026-04-19
featured: false
summary: "Ongoing opportunistic exploitation of the Log4j JNDI injection flaw, with honeynet sensors still observing daily probes carrying ${jndi:ldap://} payloads years after disclosure."
tags: ["log4j", "jndi", "rce", "java", "mass-exploitation"]
mitre:
  - { id: "T1190", tactic: "Initial Access", technique: "Exploit Public-Facing Application" }
  - { id: "T1059.007", tactic: "Execution", technique: "Command and Scripting Interpreter: JavaScript" }
  - { id: "T1105", tactic: "Command and Control", technique: "Ingress Tool Transfer" }
iocs:
  - { type: "url", value: "ldap://198.51.100.22:1389/Exploit" }
  - { type: "ip", value: "198.51.100.22" }
  - { type: "domain", value: "jndi.callback-probe.example" }
references:
  - { title: "CVE-2021-44228", url: "https://nvd.nist.gov/vuln/detail/CVE-2021-44228" }
  - { title: "ATT&CK — Exploit Public-Facing Application", url: "https://attack.mitre.org/techniques/T1190/" }
---

## Overview

The Log4Shell campaign refers to the long tail of opportunistic scanning and exploitation targeting
**CVE-2021-44228**, a remote code execution flaw in Apache Log4j 2. Despite being widely patched, the
vulnerability remains a favorite for automated mass-scanners because the trigger string is trivial to
embed in HTTP headers, query parameters, and form fields.

## Observed payloads

Honeynet sensors capture `${jndi:ldap://...}` and obfuscated variants (`${${lower:j}ndi:...}`) inside
`User-Agent`, `X-Forwarded-For`, and `Referer` headers. Successful callbacks typically pull a
second-stage class file or a coin-miner dropper.

## Detection notes

- Any request containing `jndi:` across LDAP, RMI, or DNS schemes.
- Outbound LDAP/RMI connections from application servers.
- Nested `${...}` obfuscation designed to bypass naive string filters.

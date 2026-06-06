---
name: "SSHDoor"
category: "malware"
aliases: ["OpenSSH Backdoor", "sshd-implant"]
severity: "medium"
firstSeen: 2023-08-02
lastSeen: 2026-05-11
featured: false
summary: "A trojanized OpenSSH binary that harvests credentials and grants a hardcoded master password, frequently deployed after successful SSH brute-force compromise of Linux servers."
tags: ["backdoor", "credential-theft", "linux", "ssh", "persistence"]
mitre:
  - { id: "T1556.004", tactic: "Credential Access", technique: "Modify Authentication Process: Network Device Authentication" }
  - { id: "T1554", tactic: "Persistence", technique: "Compromise Host Software Binary" }
  - { id: "T1552.001", tactic: "Credential Access", technique: "Unsecured Credentials: Credentials In Files" }
iocs:
  - { type: "sha256", value: "feedfacefeedfacefeedfacefeedfacefeedfacefeedfacefeedfacefeedface" }
  - { type: "ip", value: "203.0.113.91" }
  - { type: "domain", value: "logs.ssh-collect.example" }
references:
  - { title: "ATT&CK — Compromise Host Software Binary", url: "https://attack.mitre.org/techniques/T1554/" }
  - { title: "OpenThreatGrid malware notes", url: "https://github.com/OpenThreatGrid" }
---

## Overview

`SSHDoor` is a family of trojanized OpenSSH builds. After an attacker gains root via brute force or a
prior foothold, they replace the legitimate `sshd`/`ssh` binaries with patched versions that (a)
accept a hardcoded master password for any account and (b) silently log every successful credential
to a local file or remote collector.

## Behavior

- **Credential capture:** plaintext usernames and passwords appended to a hidden log file.
- **Master access:** a static passphrase bypasses normal authentication.
- **Exfiltration:** periodic upload of harvested credentials to a hardcoded endpoint.

## Detection notes

Compare package-manager checksums against on-disk `sshd` binaries; the implant breaks signature
verification. Hidden world-readable log files under `/usr/include` or `/etc` and unexpected outbound
connections from the SSH daemon are strong signals.

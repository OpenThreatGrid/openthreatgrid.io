---
name: "Mirai.Grendel"
category: "malware"
aliases: ["Grendel Bot", "Mirai-NG"]
severity: "high"
firstSeen: 2025-11-04
lastSeen: 2026-06-05
featured: true
summary: "A modernized Mirai botnet variant targeting IoT devices over Telnet and weak SSH credentials, observed self-propagating across honeynet sensors at scale."
tags: ["botnet", "iot", "ddos", "telnet", "linux"]
mitre:
  - { id: "T1110.001", tactic: "Credential Access", technique: "Brute Force: Password Guessing" }
  - { id: "T1078.001", tactic: "Defense Evasion", technique: "Valid Accounts: Default Accounts" }
  - { id: "T1498", tactic: "Impact", technique: "Network Denial of Service" }
  - { id: "T1059.004", tactic: "Execution", technique: "Command and Scripting Interpreter: Unix Shell" }
iocs:
  - { type: "ip", value: "192.0.2.180" }
  - { type: "ip", value: "203.0.113.91" }
  - { type: "domain", value: "cnc.grendel-net.example" }
  - { type: "sha256", value: "a3f5c9e1b7d24680f1c3a5e7b9d0f2468ace13579bdf02468ace13579bdf0246" }
references:
  - { title: "Mirai source analysis (archive)", url: "https://github.com/OpenThreatGrid" }
  - { title: "MITRE ATT&CK — Network DoS", url: "https://attack.mitre.org/techniques/T1498/" }
---

## Overview

`Mirai.Grendel` is a contemporary descendant of the original Mirai IoT botnet. It scans wide IPv4
ranges for exposed Telnet (23/2323) and SSH (22) services, then attempts a built-in credential
dictionary of default and weak passwords. On success it drops a small architecture-specific loader
and enrolls the device into a DDoS swarm.

Across the OpenThreatGrid honeynet, Grendel accounts for a sustained share of inbound Telnet brute
force attempts, with bursts correlated to new command-and-control rotations.

## Behavior

- **Propagation:** asynchronous SYN scanner with a hardcoded credential list.
- **Persistence:** none on disk by default — resides in memory and re-infects on reboot.
- **Payload:** UDP/TCP flood modules plus an HTTP layer-7 module in newer builds.

## Detection notes

Watch for rapid sequential Telnet logins from a single source across many destinations, and outbound
connections to high, non-standard ports immediately after a successful login. The C2 beacon uses a
fixed 60-second interval with small fixed-size packets.

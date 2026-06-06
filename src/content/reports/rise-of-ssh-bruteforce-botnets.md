---
title: "The Rise of SSH Brute-Force Botnets"
date: 2026-05-14
author: "J. Okafor"
severity: "high"
summary: "Dissecting the credential dictionaries, timing patterns, and infrastructure behind the automated SSH brute-force swarms that dominate honeynet traffic."
tags: ["ssh", "botnet", "brute-force", "credentials"]
readingTime: "8 min read"
relatedThreats: ["mirai-grendel", "sshdoor"]
---

## Why SSH is the perennial target

SSH is everywhere — and so are weak credentials. For an automated botnet, the economics are simple:
scanning is cheap, the password space worth trying is small, and a single compromised host becomes a
new scanner. The result is a self-sustaining swarm visible on every honeynet sensor we operate.

## Anatomy of an attack

A typical brute-force session against our SSH sensors looks like this:

```text
1. TCP connect to 22/tcp
2. SSH banner exchange (client: "SSH-2.0-libssh2_1.x")
3. Rapid-fire auth attempts: root:root, root:123456, admin:admin, ...
4. On success: drop loader, enroll device, begin scanning
```

The credential lists are remarkably consistent across unrelated sources, suggesting a shared lineage
of Mirai-derived code.

## Top observed credentials

| Username | Password | Frequency |
| --- | --- | --- |
| root | root | very high |
| root | 123456 | high |
| admin | admin | high |
| root | password | medium |
| user | user | medium |

## Defensive guidance

- **Disable password authentication** in favor of keys wherever possible.
- **Rate-limit and geo-fence** SSH where operationally acceptable.
- **Monitor for sequential failures** followed by a single success — the signature of a successful
  brute force.

The implant most commonly dropped after success is a trojanized OpenSSH binary; see the related
threat profile for indicators.

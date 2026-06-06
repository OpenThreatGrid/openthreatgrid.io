---
title: "Q2 2026 Honeynet Telemetry Review"
date: 2026-06-01
author: "OTG Research"
severity: "medium"
summary: "A quarterly look at attack volume, top exploited services, and emerging trends across 142 global honeynet sensors during Q2 2026."
tags: ["quarterly", "telemetry", "trends", "ssh", "iot"]
readingTime: "6 min read"
relatedThreats: ["mirai-grendel", "sshdoor", "log4shell-campaign"]
---

## Executive summary

Across Q2 2026, the OpenThreatGrid honeynet ingested over **1.4 million** attack events per day on
average, sustained by a relatively stable population of automated scanners punctuated by short,
intense exploitation bursts.

The three loudest signals this quarter:

1. **SSH and Telnet brute force** remained the single largest category by volume.
2. **Log4Shell probing** continued its long tail, years after disclosure.
3. **Edge-appliance exploitation** rose sharply following two n-day disclosures.

## Top targeted services

| Service | Port | Share of events | Trend |
| --- | --- | --- | --- |
| SSH | 22 | 38% | ↑ |
| Telnet | 23 / 2323 | 24% | → |
| HTTP(S) | 80 / 443 | 21% | ↑ |
| SMB | 445 | 9% | ↓ |
| Other | — | 8% | → |

## Notable observations

- A modernized Mirai variant — tracked as `Mirai.Grendel` — drove the majority of Telnet brute-force
  traffic, rotating command-and-control infrastructure roughly weekly.
- Credential reuse remains the dominant initial-access vector. The top ten passwords observed by our
  SSH sensors were unchanged from Q1.

> Reproducibility note: the datasets behind this report are versioned and available via the
> OpenThreatGrid API at `/v1/intel/latest` and the public archive.

## What to watch in Q3

We expect continued opportunistic exploitation of newly disclosed edge-device vulnerabilities, and
recommend defenders prioritize patching of internet-facing management interfaces.

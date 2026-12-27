---
name: CKB Quantum Tracker
url: https://kydchen.github.io/ckb-pqc-tracker/
tagline:
  en: A live CKB mainnet dashboard measuring adoption of the SLH-DSA post-quantum lock.
  zh: 实时追踪 CKB 主网上 SLH-DSA 抗量子锁采用情况的数据面板。
categories: [Tools, Data & RPC]
github: kydchen/ckb-pqc-tracker
verified: 2026-12-27
listed: 2026-12-27
---

CKB Quantum Tracker measures the share of circulating CKB held directly in unspent cells under the published SLH-DSA (SPHINCS+) mainnet lock. It displays the balance, number of funded lock scripts and cells, Nervos DAO share and historical trends. The address lookup identifies supported lock scripts locally in the browser.

The dashboard exposes its block height, calculation and underlying cell list for verification. The [source repository](https://github.com/kydchen/ckb-pqc-tracker) includes the methodology and historical snapshots for reproducible comparisons. This is an independent measure of funds using one specific lock, not a measure of overall network security or every possible post-quantum signature scheme.

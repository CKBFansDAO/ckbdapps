---
name: CKB Upgrade Watch
url: https://ckbwatch.dpaii.id.vn/
tagline:
  en: A read-only inspector for CKB script references, code-cell authority, and on-chain upgrade history.
  zh: 用于查看 CKB 脚本引用、代码 Cell 控制权限与链上升级历史的只读分析工具。
categories: [Dev Tools, Security & Audit]
github: vantuann205/ckb_upgradew_v1
verified: 2026-12-29
listed: 2026-12-29
---

CKB Upgrade Watch examines how CKB scripts reference code and what can be established about the referenced cells from public chain data. It provides a transaction inspector, script and address lookup, and locally stored watchlists for comparing code or authority snapshots.

The [source repository](https://github.com/vantuann205/ckb_upgradew_v1) documents the inspector and its limits. The deployed tool queries mainnet and testnet CKB RPC and indexer data, with a public [mainnet health endpoint](https://ckbwatch.dpaii.id.vn/api/health?network=mainnet). Mainnet transaction inspection works without a wallet; the project also publishes testnet upgrade-lifecycle examples. It is an early read-only inspection tool, not a wallet extension, automatic security verdict, or proof of someone's real-world control over a lock.

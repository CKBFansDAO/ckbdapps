---
name: Quantum Purse
url: https://www.quantumpurse.org/
tagline:
  en: A quantum-resistant desktop wallet for CKB with a built-in light client.
  zh: 一款内置轻客户端的 CKB 抗量子桌面钱包。
categories: [Wallet]
github: quantumpurse/quantum-purse-v2
audits:
  - label: ScaleBit (JS/TS)
    date: 2025-12-15
    url: https://scalebit.xyz/reports/Quantum-Purse-Audit-Report-12-15-2025.pdf
verified: 2026-12-27
---

Quantum Purse uses a signature scheme based on SPHINCS+ to protect CKB. Its built-in light client lets users verify blockchain data without running a full node. The desktop wallet is available for Windows, macOS and Linux. The website also offers a browser demo.

The wallet was live on CKB mainnet by February 2026. ScaleBit's December 2025 audit covered the JavaScript and TypeScript code in the original wallet's `src` directory. The Rust rewrite, Quantum Purse V2, was outside the scope of that audit.

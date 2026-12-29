---
name: Aldgate
url: https://aldgate-mainnet.vercel.app/
tagline:
  en: A rotating savings-circle pilot that coordinates member contributions through Fiber hold invoices.
  zh: 通过 Fiber 冻结发票协调成员出资的轮转储蓄小组试点。
categories: [Payment, Fiber]
github: angelraph/aldgate
verified: 2026-12-29
listed: 2026-12-29
---

Aldgate models Indonesian arisan, a rotating savings circle in which members contribute agreed amounts and take turns receiving the pooled contribution. Each round uses Fiber hold invoices, with settlement when the required contributions are collected or cancellation when a round cannot complete. The project also experiments with a rolling guarantee and a signed, hash-linked record of each round.

The [public mainnet site](https://aldgate-mainnet.vercel.app/) and [network health endpoint](https://mainnet.91-90-80-176.sslip.io/health) expose a CKB mainnet deployment. The builder documents a three-member, three-round pilot with 2 CKB shares in the [proof log](https://github.com/angelraph/aldgate/blob/main/PROOF.md), including [mainnet channel funding](https://explorer.nervos.org/transaction/0x1eb2b1d29d66481833193a786810d302841939e179d0723706ff823551bf5c19) and a [published round evidence file](https://github.com/angelraph/aldgate/blob/main/docs/e2e-results-mainnet-ckb.json). This is a small early pilot, not an audited savings service; local-currency cash-in and cash-out are labelled mock flows. The testnet version is separate.

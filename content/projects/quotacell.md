---
name: QuotaCell
url: https://quotacell.netlify.app/app
tagline:
  en: Shared CKB spending with on-chain enforcement of individual and cumulative allowances.
  zh: 由 CKB 链上合约约束个人及累计额度的共享资金支出原型。
categories: [Payment, Dev Tools]
github: Ticoworld/QuotaCell
testnet: true
verified: 2026-12-27
listed: 2026-12-27
---

# What it proves

A shared budget can give several people limited spending authority without giving each of them full control of the funds. QuotaCell's owner defines a collective allowance, individual limits and permitted recipients. Adding funds does not reset what a delegate has already spent.

# How it uses CKB

A native CKB policy cell records the shared spending state and validates the proposed state changes when an associated transaction is spent. The public Pudge beta demonstrates creation, funding, delegate payments, revocation and closure with compatible wallets. The builder's [public lifecycle record](https://github.com/Ticoworld/QuotaCell/blob/main/examples/local-chain/WO18_PUBLIC_CLOSEOUT_20261115.md) documents nine testnet transactions, including two delegate payments and recovery of a late deposit.

# Before mainnet

The prototype is unaudited, supports two fixed delegate slots, and has limited recovery and cross-device workflows. It is for test CKB only; the owner key is required for owner recovery and losing it can strand funds.

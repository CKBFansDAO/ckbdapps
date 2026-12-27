---
name: CKB KeyWay
url: https://www.ckbkeyway.dev/app
tagline:
  en: Email sign-in, embedded CKB accounts and per-user Fiber nodes for React apps.
  zh: 为 React 应用提供邮箱登录、内嵌 CKB 账户及每用户独立的 Fiber 节点。
categories: [Wallet, Dev Tools, Fiber]
github: officialcmg/ckb-keyway
links:
  docs: https://docs.ckbkeyway.dev/
testnet: true
verified: 2026-12-27
listed: 2026-12-27
---

# What it proves

A React app can offer accounts and Fiber payments without requiring a separate wallet installation. KeyWay supplies a sign-in flow, a transaction approval interface and account recovery options through its React SDK.

# How it uses CKB

The SDK exposes a CCC signer for a user's CKB account and lets the user open channels, create invoices and pay over Fiber. Account signing uses Lit Protocol; a Fiber node can run as a hosted per-user process or in the browser. Channels are funded from the CKB account and close back to it. The builder reports end-to-end CKB channel and payment tests on testnet; token channels are still in preview.

# Before mainnet

KeyWay supports testnet only and is unaudited. Its hosted service authorizes account signing and holds hosted Fiber node keys; an email account or application session compromise can affect spending authority. The builder documents these trust assumptions in its [security model](https://github.com/officialcmg/ckb-keyway/blob/main/docs/SECURITY_MODEL.md).

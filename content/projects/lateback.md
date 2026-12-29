---
name: LateBack
url: https://lateback.centralindia.cloudapp.azure.com/
tagline:
  en: A testnet service-payment prototype that returns part of a held payment when a delivery or appointment is late.
  zh: 测试网服务支付原型，在交付或预约迟到时按约定退回部分冻结款项。
categories: [Payment, Fiber]
github: Lakshmikanth-3/LateBack
testnet: true
verified: 2026-12-29
listed: 2026-12-29
---

# What it proves

A service provider can attach a measurable time promise to a payment. LateBack models the payment as separately held portions: the seller receives the portions earned under the agreed deadline, while the customer receives the portions cancelled for lateness. The public demonstration includes an accelerated clock for illustrating the workflow.

# How it uses CKB

Two Fiber testnet nodes use a channel funded on CKB Pudge. Hold invoices represent the payment portions, which can be settled or cancelled as the order progresses. The [channel funding transaction](https://testnet.explorer.nervos.org/transaction/0x19a7b2ed62f51ebdd36f1811db46d42c89b0d8263e8b3d7149fcf33111dc5968) is recorded on CKB. The [network page](https://lateback.centralindia.cloudapp.azure.com/network) and [public statistics](https://lateback.centralindia.cloudapp.azure.com/api/stats) expose the demo's recorded orders and payment portions. The open-source implementation describes the real testnet payment path and its [limitations](https://github.com/Lakshmikanth-3/LateBack#on-chain-proof).

# Before mainnet

The public demo uses the team's testnet nodes and test CKB, not a production merchant payment service. Independent customer wallets, trustworthy delivery evidence, liquidity management and security review would be necessary before handling real assets.

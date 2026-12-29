---
name: TarmacHold
url: https://hackathon.creativegrace.tech/tarmachold/
tagline:
  en: A testnet sponsored voucher that releases a Fiber hold payment only when a passenger collects refreshments.
  zh: 测试网赞助代金券，在乘客领取餐饮时才释放 Fiber 冻结付款。
categories: [Payment, Fiber]
github: DrDanielGrace/tarmachold
testnet: true
verified: 2026-12-29
listed: 2026-12-29
---

# What it proves

A sponsor can reserve payment for a specific service without immediately paying a merchant for an unused offer. TarmacHold demonstrates a fictional airline's delayed-flight refreshment voucher, where pickup releases the reserved amount and cancellation leaves the sponsor's funds unspent.

# How it uses CKB

The hosted demonstration uses two Fiber nodes on CKB testnet, with separate payer and merchant roles. A hold invoice reserves test CKB; the passenger's pickup confirmation settles it, or the service requests cancellation. The [channel funding transaction](https://pudge.explorer.nervos.org/transaction/0x81a91a6495c79db0f2ecf01c150f8fa62ca83d82f82d045ddf04ef1b12fc6e33) is on Pudge. The repository publishes [pickup and cancellation evidence](https://github.com/DrDanielGrace/tarmachold/tree/main/evidence); these records describe the nodes' observed states, not independently signed receipts.

# Before mainnet

The airline, café, and flight are fictional. The system is a testnet prototype, not an airline integration. Production use would need genuine eligibility and pickup verification, real merchant integrations, operational safeguards, and security review.

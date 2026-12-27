---
name: Vowd
url: https://vowd.online/e/judge-demo
tagline:
  en: Refundable RSVP bonds for free events, held rather than charged through Fiber.
  zh: 面向免费活动的可退报名保证金，通过 Fiber 冻结而非直接扣款。
categories: [Payment, Fiber]
github: ArhamKhan117/Vowd
testnet: true
verified: 2026-12-27
listed: 2026-12-27
---

# What it proves

An event can ask guests for a commitment without collecting a deposit up front. Vowd lets a guest reserve a seat with a bond, releases the hold when the guest checks in or cancels in time, and can settle the bond to the host if the guest does not show up.

# How it uses CKB

The guest's browser wallet opens a Fiber channel funded with CKB. A Fiber hold invoice locks the bond in the channel until it is cancelled or settled. On check-in, cancellation releases the funds without a separate refund payment. The host can scan a ticket and publish a signed attendance log. The public testnet judge event is always open, and the repository documents [on-chain transaction evidence](https://github.com/ArhamKhan117/Vowd/blob/main/docs/onchain-proofs.md).

# Before mainnet

The public demo uses test CKB. The builder also reports a working mainnet deployment, but it is invite-only. General public access and operational maturity with real assets remain separate from the testnet demonstration.

---
name: Sorus
url: https://sorus.lusocryptolabs.com/
tagline:
  en: Badges, tickets and collectibles that share CKB storage capacity instead of locking CKB in every object.
  zh: 通过共享 CKB 链上存储容量实现无需为每个对象单独锁定 CKB 的徽章、门票和收藏品。
categories: [DOBs, Protocol, Dev Tools]
github: LusoCryptoLabs/sorus
testnet: true
verified: 2026-12-27
listed: 2026-12-27
---

# What it proves

A collection of digital badges can use one shared cell instead of requiring a separate cell with occupied capacity for every badge. A recipient can hold and transfer a badge without themselves holding CKB for storage; whoever submits an update still pays its transaction fee.

# How it uses CKB

A shard cell stores the root of a sparse Merkle tree representing collections and badges. Two scripts validate updates against the rules of the collection and the owner's signature. The underlying state can be reconstructed from transactions. The testnet sticker album offers a [public badge proof](https://sorus.lusocryptolabs.com/b/cecfc2f0/28) that recomputes the path to the on-chain root in the browser. The [SDK and specification](https://github.com/LusoCryptoLabs/sorus) illustrate issuing, transferring and proving badges.

# Before mainnet

Sorus is a testnet experiment and its scripts or data can be replaced. Updates to one shard contend for the same shared cell; the project provides gathering and multi-shard strategies. Major wallets and explorers do not yet display these objects, and the protocol does not provide private ownership metadata.

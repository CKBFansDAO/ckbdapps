---
name: Rivet
url: https://www.tryrivet.xyz/
tagline:
  en: Encrypted Git repository backups on IPFS, with verifiable state commitments anchored on CKB.
  zh: 将 Git 仓库加密备份至 IPFS，并在 CKB 上锚定可验证的仓库状态承诺。
categories: [Dev Tools, Infrastructure]
github: jedi-dtechmaker/Rivet
testnet: true
verified: 2026-12-27
listed: 2026-12-27
---

# What it proves

A developer can back up the pushed history of a public GitHub repository and verify a restored Git mirror without relying on GitHub as the source of truth. Rivet pairs an encrypted repository bundle with a private recovery file.

# How it uses CKB

The encrypted bundle is stored on IPFS, and a CKB testnet transaction anchors a commitment to the backed-up repository state. Later backups consume and replace the anchor cell. The web platform and CLI preview are described in the [Phase One acceptance record](https://github.com/jedi-dtechmaker/Rivet/blob/main/docs/MILESTONE_TWO_LIVE_ACCEPTANCE_2026-11-21.md). An anchor shows that a commitment existed by a block height; it does not certify authorship or the original dates of commits.

# Before mainnet

The current scope is public, pushed repository history; local-only files and commits are not included. Availability depends on retaining and serving the IPFS bundle. Mainnet, private repository backups, dedicated hosting and further operational and security work are proposed for Phase Two.

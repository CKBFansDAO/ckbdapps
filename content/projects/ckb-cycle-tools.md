---
name: ckb-cycle-tools
url: https://ckb-cycle-tools.vercel.app/
tagline:
  en: Inspect CKB testnet transactions and measure script execution cycles with a browser demo and developer CLI.
  zh: 通过浏览器演示和开发者命令行工具查看 CKB 测试网交易并测量脚本执行周期。
categories: [Dev Tools]
github: luongthanhtung03/ckb-cycle-tools
testnet: true
verified: 2026-12-27
listed: 2026-12-27
---

# What it proves

Developers can inspect where a CKB transaction spends its execution cycles instead of relying on the total alone. This makes it easier to compare script implementations and identify expensive code paths.

# How it uses CKB

The public demo accepts a testnet transaction hash, obtains the transaction and reported cycle count from public CKB nodes, and identifies the executed lock and type script groups. It can replay groups with ckb-debugger in the browser; the CLI also supports native replay, comparing the measured sum with the node's total. The [published npm package](https://www.npmjs.com/package/ckb-cycle-tools) provides developer commands and related profiling tools.

# Before mainnet

The public transaction inspector demonstrates testnet data. The CLI is designed to support a mainnet RPC configuration too, but that path is not independently checked here. This is a profiling tool, not a replacement for security review; accurate replay depends on the relevant historical cells, headers and VM version.

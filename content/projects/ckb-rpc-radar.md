---
name: CKB RPC Radar
url: https://baronguyen001.github.io/ckb-rpc-radar/site/index.html
tagline:
  en: A read-only dashboard comparing latency, errors and tip lag across public CKB RPC endpoints.
  zh: 用只读请求比较 CKB 公共 RPC 节点延迟、错误率和区块高度滞后的数据面板。
categories: [Dev Tools, Data & RPC]
github: baronguyen001/ckb-rpc-radar
verified: 2026-12-27
listed: 2026-12-27
---

CKB RPC Radar helps developers identify whether slow responses may come from a public RPC endpoint. It periodically queries CKB mainnet and testnet using read-only methods, collecting response times, errors and differences in reported tip heights. It publishes a static dashboard, [JSON results](https://github.com/baronguyen001/ckb-rpc-radar/blob/main/data/latest.json) and a history of measurements.

Each measurement is taken by one runner at a particular time, with a small sample size. Tip lag is relative to the highest tip reported in that run on the same network, not proof of which node is correct. The tool does not sign transactions, rank nodes by security or promise a service-level guarantee.

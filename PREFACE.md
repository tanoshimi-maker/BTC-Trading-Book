<div align="center">

<img src="assets/readme-hero-banner.svg" alt="BTC 短线与波段合约量化交易认知教材" width="100%" />

<br/><br/>

[![版本](https://img.shields.io/badge/版本-正式版BOOK·2026-CCFF00?style=for-the-badge&labelColor=0B0B14)](HOME.md)
[![体量](https://img.shields.io/badge/全书体量-14章_%2B_附录-00F0FF?style=for-the-badge&labelColor=0B0B14)](#/PREFACE?id=📖-全书-14-章-附录学习导航)
[![公式](https://img.shields.io/badge/LaTeX-369_块级_%2F_7340%2B_行内-8A2BFF?style=for-the-badge&labelColor=0B0B14)](#/PREFACE?id=✨-核心特色)
[![代码](https://img.shields.io/badge/Python-46组_%2F_92个函数-FF1F8F?style=for-the-badge&labelColor=0B0B14)](#/PREFACE?id=✨-核心特色)
[![English](https://img.shields.io/badge/English-README-22C55E?style=for-the-badge&labelColor=0B0B14)](en/index.html#/PREFACE)
[![Follow @0xRoven](https://img.shields.io/badge/Follow-@0xRoven-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/0xRoven)

<p>
  <strong>🇨🇳 中文版</strong>
  &nbsp;·&nbsp;
  <a href="en/index.html#/PREFACE"><strong>🇬🇧 English README</strong></a>
  &nbsp;·&nbsp;
  <a href="full_book/btc_quant_trading_book.md"><strong>📥 下载中文全书单文件 (.md)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://x.com/0xRoven"><strong>关注作者 @0xRoven</strong></a>
</p>

</div>

---

## 前言与全书导览

> **适用对象**：面向 **BTC 永续合约短线（分钟—72 小时）与波段（3 日—4 周）** 量化及系统化主观交易者的硬核数理教科书。  
> **编排哲学**：**先保命、再抓定价核心、再懂对手盘、再做验证、最后补宏观基本面。**

<div align="center">

| 📚 全书体量 | 📐 数理推导 | 💻 工程代码 | ☁️ 互动体验 |
| :---: | :---: | :---: | :---: |
| **约 57 万字**<br/>14 章 + 2 份实战附录 | **369 处块级公式**<br/>7,340+ 行内 KaTeX 渲染 | **46 组 Python 代码**<br/>92 个可迁移回测与校验函数 | **中英双语站点**<br/>云端多账号笔记与划词标注 |

</div>

### ✨ 核心特色

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>🛡️ 实战优先级驱动的五篇架构</strong><br/>
      拒绝泛泛而谈的传统宏观大部头，从第一章起直击凯利仓位、破产风险、资金费率强平与订单簿冲击，建立“先活下来，再谈复利”的量化硬约束。
    </td>
    <td width="50%" valign="top">
      <strong>📐 教科书级循序渐进推导</strong><br/>
      每条核心公式与代码均遵循「实战痛点铺垫 → 无跳步数学推导 → 数值手算验证 → 极端失效边界」范式，彻底消灭只贴公式不讲来由的阅读断层。
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>🌐 中英双语一键互切</strong><br/>
      内置独立中英文 Docsify 站点（<code>index.html</code> 与 <code>en/index.html</code>），配备精简单行知识点目录、暗/亮双酸性视觉主题、全文搜索与移动端抽屉适配。
    </td>
    <td width="50%" valign="top">
      <strong>📝 多用户云端笔记 &amp; 书内划词标注</strong><br/>
      接入 Supabase Auth + 数据库行级安全（RLS）硬隔离：支持 Markdown &amp; <code>$LaTeX$</code> 笔记本、微信读书式正文高亮气泡批注、中英文笔记独立存储与一键导出 <code>.md</code>。
    </td>
  </tr>
</table>

### 🧭 为什么按这五篇顺序学习？

对于以 **BTC 短线与波段永续合约** 为主的交易者而言，最关键的并非先通读宏大的经济周期理论，而是尽早建立对破产风险、凯利仓位、厚尾分布、资金费率强平机制与订单流背离的定量认知。如果在风控底座与微观定价机制尚未清晰之前就贸然加杠杆入场，极易因一次插针强平或过拟合回测而提前出局。

```text
[第一篇：生存底座] ──▶ [第二篇：核心 Alpha 引擎] ──▶ [第三篇：对手盘与执行] ──▶ [第四篇：系统验证与尾部] ──▶ [第五篇：宏观与基本面]
 凯利·破产·EV·厚尾       盘口微观结构·衍生品 GEX       博弈论·行为金融·结构        HMM·WFA·反身性·幂律         美元流动性·ETF·矿工·加密经济
```

- **第一篇（生存底座与数理语言）**：建立“不爆仓、可度量期望、识别厚尾与策略衰减”的底线能力。
- **第二篇（核心 Alpha 引擎）**：直击直接给 BTC 合约定价的两大引擎——订单簿微观结构与永续/期权衍生品结构流。
- **第三篇（对手盘博弈与执行）**：刻画谁在亏损、谁被迫交易、群体情绪如何偏误，以及如何把价格行为与缠论去玄学化为可执行代码。
- **第四篇（系统验证与尾部认知）**：通过无前视滚动前推回测消灭统计幻觉，并用反身性与幂律思维防备极端“龙王事件”。
- **第五篇（环境过滤与基本面）**：在主策略与风控闭环就绪后，挂载预期差框架、宏观流动性过滤器、稳定币/ETF 脉冲与链上/矿工风险雷达。

### 📖 全书 14 章 + 附录学习导航

| 篇目 | 章节 | 核心主题与实战定位 |
| :--- | :--- | :--- |
| **第一篇：生存底座** | [第 1 章 风险管理](chapters/ch01.md) | 凯利仓位、破产风险、三类止损与尾部/对手方对冲 |
| **第一篇：生存底座** | [第 2 章 概率论与数理统计](chapters/ch02.md) | EV 边界、厚尾分布、贝叶斯实时更新与 DSR 检验 |
| **第二篇：核心 Alpha** | [第 3 章 金融市场微观结构](chapters/ch03.md) | OBI、Microprice、Kyle's $\lambda$、现货/永续 CVD 背离与瀑布 |
| **第二篇：核心 Alpha** | [第 4 章 金融衍生品](chapters/ch04.md) | 资金费率、OI 四象限、25-Delta Skew、期权 GEX 与 ADL |
| **第三篇：对手盘执行** | [第 5 章 博弈论](chapters/ch05.md) | Stop Hunt 纳什均衡、信号甄别、被迫交易者与挤兑相变 |
| **第三篇：对手盘执行** | [第 6 章 行为金融学](chapters/ch06.md) | 前景理论、处置效应、羊群效应 CSAD 与套利限制 |
| **第三篇：对手盘执行** | [第 7 章 技术分析](chapters/ch07.md) | 无前视 BOS/CHoCH、Sweep/FVG、缠论中枢背驰与波动挤压 |
| **第四篇：验证与尾部** | [第 8 章 量化金融](chapters/ch08.md) | HMM 状态识别、WFA 前推验证、因子正交与绩效评估 |
| **第四篇：验证与尾部** | [第 9 章 复杂系统理论](chapters/ch09.md) | 索罗斯反身性、SOC 沙堆、幂律肥尾与 LPPLS 泡沫预警 |
| **第五篇：宏观基本面** | [第 10 章 资产定价理论](chapters/ch10.md) | 信息折现、风险溢价、加密估值锚失效边界与预期差矩阵 |
| **第五篇：宏观基本面** | [第 11 章 宏观经济学](chapters/ch11.md) | 全球美元净流动性、M2 伪回归、FedWatch 与日元套息踩踏 |
| **第五篇：宏观基本面** | [第 12 章 货币与金融学](chapters/ch12.md) | 财政主导、抵押品挤兑螺旋、现货 ETF 拆解与稳定币脉冲 |
| **第五篇：宏观基本面** | [第 13 章 微观经济学](chapters/ch13.md) | 刚性供给弹性、矿工关机价、Hash Ribbon 与梅特卡夫定律 |
| **第五篇：宏观基本面** | [第 14 章 区块链与加密经济学](chapters/ch14.md) | PoW/PoS 安全预算、代币解锁抛压、AMM 无常损失与 MEV |
| **速查与上线自检** | [附录：符号速查表与风控清单](chapters/appendix.md) | 全书核心符号速查表与实盘风控上线前强制自查清单 |

<details>
<summary><strong>📐 展开查看：统一七段式教科书体例 &amp; 离线阅读 / 部署指南</strong></summary>

#### 1. 统一七段式体例（全书 14 章严格对齐）
1. **章节定位与实战权重**：明确本章在短线与波段合约中的权重，聚焦可直接落地的核心概念。
2. **核心原理与数学推导**：完整 LaTeX 公式、推导过程、临界阈值与实盘失效边界。
3. **量化计算示例与回测/验证逻辑**：手算数值示例、敏感性矩阵与可直接迁移的 Python 代码。
4. **BTC 实战案例分析**：典型历史极端行情（FTX、519、8·5 套息踩踏、SVB、Terra 等）定量复盘。
5. **数据源与常用工具**：交易所 WebSocket/REST API、链上看板、清洗陷阱与日常工程流。
6. **常见误区与避坑指南**：拆解统计幻觉、执行偏差与风控盲区。
7. **课后练习与解题要点**：计算题、推导题、编程题与分步解析，章末衔接下一章过渡语。

#### 2. 离线阅读与在线部署
- **单文件离线版**（适用于 Obsidian / Typora / VS Code）：[full_book/btc_quant_trading_book.md](full_book/btc_quant_trading_book.md)
- **GitHub Pages 一键发布**：在仓库 `Settings → Pages` 中选择 `Deploy from a branch` → `main` 分支 `/ (root)` 目录保存即可上线。
- **本地预览**：
```bash
python -m http.server 3000
# 中文版: http://localhost:3000
# 英文版: http://localhost:3000/en/index.html
```

</details>

---

<div align="center">

**为 BTC 量化与系统化合约交易者打造 · 作者 [@0xRoven](https://x.com/0xRoven)**

[![Follow @0xRoven on X](https://img.shields.io/badge/Follow_@0xRoven_on_X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/0xRoven)

</div>

<div align="center">

<img src="../assets/readme-hero-banner.svg" alt="Quantitative BTC Perpetual Futures Textbook" width="100%" />

<br/><br/>

[![Edition](https://img.shields.io/badge/Edition-BOOK%C2%B72026-CCFF00?style=for-the-badge&labelColor=0B0B14)](HOME.md)
[![Chapters](https://img.shields.io/badge/Chapters-14_%2B_Appendix-00F0FF?style=for-the-badge&labelColor=0B0B14)](#/PREFACE?id=_2-full-14-chapter-appendix-curriculum)
[![Math](https://img.shields.io/badge/LaTeX-369_Block_%2F_7340%2B_Inline-8A2BFF?style=for-the-badge&labelColor=0B0B14)](#/PREFACE?id=preface-and-full-book-structure)
[![Python](https://img.shields.io/badge/Python-46_Sets_%2F_92_Functions-FF1F8F?style=for-the-badge&labelColor=0B0B14)](#/PREFACE?id=preface-and-full-book-structure)
[![Follow @0xRoven](https://img.shields.io/badge/Follow-@0xRoven-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/0xRoven)

<p>
  <a href="#/chapters/ch01"><strong>🚀 Start Chapter 1</strong></a>
  &nbsp;·&nbsp;
  <a href="full_book/btc_quant_trading_book.md" download="btc_quant_trading_book.md"><strong>📥 Download Full Book (.md)</strong></a>
  &nbsp;·&nbsp;
  <a href="../index.html#/PREFACE"><strong>🇨🇳 中文版前言</strong></a>
</p>

</div>

---

## Preface and Full-Book Structure

> **Target Audience**: Quantitative and systematic discretionary traders in **BTC perpetual futures short-term (minutes–72h) and swing (3d–4w)** trading.  
> **Organization Logic**: **Survival first, pricing microstructure second, counterparty execution third, out-of-sample validation fourth, and macro/fundamentals last.**

<div align="center">

| 📚 Coverage | 📐 Mathematics | 💻 Production Code | ☁️ Cloud Workspace |
| :---: | :---: | :---: | :---: |
| **190K+ Words**<br/>14 Chapters + 2 Appendices | **369 Block Derivations**<br/>7,340+ Inline KaTeX Formulas | **46 Python Modules**<br/>92 Backtest & Risk Functions | **Private Cloud Notes**<br/>Markdown + Inline Highlights |

</div>

### 1. Why a "Practical Priority-Driven" Learning Order

For traders focused on **BTC short-term and swing perpetual contracts**, the most critical priority is not reading grand macroeconomic cycle theories first, but building an early quantitative command of risk of ruin, Kelly position sizing, heavy-tailed distributions, funding/liquidation mechanics, and order-flow divergence. Adding leverage before the survival foundation and micro-pricing engine are clear exposes an account to early knockout from a single liquidation wick or overfitted backtest.

```text
[Part I: Survival & Math] ──▶ [Part II: Core Alpha Engine] ──▶ [Part III: Counterparty & Execution] ──▶ [Part IV: Validation & Tails] ──▶ [Part V: Macro & Fundamentals]
 Kelly · Ruin · EV · Fat Tails   Order Book · CVD · Perps · GEX   Game Theory · Behavioral · Structure     HMM · WFA · Reflexivity · LPPLS    USD Liquidity · ETF · Miners · DeFi
```

- **Part I (Survival Foundation & Mathematical Language)**: Build baseline resilience—avoiding liquidation, measuring positive expectation, and detecting heavy tails and strategy decay.
- **Part II (Core Alpha Engine)**: Master the two engines that directly price BTC futures—limit order book microstructure and perpetual/options derivatives flows.
- **Part III (Counterparty Game & Structured Execution)**: Identify forced traders, quantify crowd biases, and translate price action and Chan Theory into look-ahead-free code.
- **Part IV (System Validation & Tail Awareness)**: Eliminate statistical illusions via walk-forward testing and prepare for nonlinear "Dragon-King" tail cascades.
- **Part V (Environment Filtering & Fundamentals)**: Attach expectation-gap pricing, USD net liquidity filters, ETF/stablecoin flow pulses, and miner/on-chain risk radars.

### 2. Full 14-Chapter + Appendix Curriculum

| Part | Priority | Chapter | Core Topics & Practical Positioning |
| :--- | :--- | :--- | :--- |
| **Part I: Survival & Math** | Essential First | [Ch. 1 Risk Management](chapters/ch01.md) | Kelly sizing, risk of ruin, three stop-loss types & tail/counterparty hedging |
| **Part I: Survival & Math** | Essential First | [Ch. 2 Probability & Stats](chapters/ch02.md) | EV boundaries, heavy tails, Bayesian online updating & Deflated Sharpe Ratio |
| **Part II: Core Alpha** | Core | [Ch. 3 Market Microstructure](chapters/ch03.md) | OBI, Microprice, Kyle's $\lambda$, spot vs. perp CVD divergence & cascades |
| **Part II: Core Alpha** | Core | [Ch. 4 Derivatives](chapters/ch04.md) | Funding rates, OI quadrants, 25-Delta skew, dealer GEX & ADL formulas |
| **Part III: Execution** | High | [Ch. 5 Game Theory](chapters/ch05.md) | Stop-hunt Nash equilibrium, signaling/screening, forced traders & depeg runs |
| **Part III: Execution** | High | [Ch. 6 Behavioral Finance](chapters/ch06.md) | Prospect theory, disposition effect, CSAD herding & limits to arbitrage |
| **Part III: Execution** | High | [Ch. 7 Technical Analysis](chapters/ch07.md) | Look-ahead-free BOS/CHoCH, Liquidity Sweep/FVG, Chan hubs & vol squeezes |
| **Part IV: Validation** | Advanced | [Ch. 8 Quantitative Finance](chapters/ch08.md) | HMM regime detection, walk-forward analysis (WFA), factor orthogonalization |
| **Part IV: Validation** | Advanced | [Ch. 9 Complex Systems](chapters/ch09.md) | Soros reflexivity, SOC sandpile, power-law tail index & LPPLS bubbles |
| **Part V: Fundamentals** | Supporting | [Ch. 10 Asset Pricing](chapters/ch10.md) | Information discounting, risk premia, valuation anchors & expectation gaps |
| **Part V: Fundamentals** | Supporting | [Ch. 11 Macroeconomics](chapters/ch11.md) | USD net liquidity, M2 spurious regression, CME FedWatch & yen carry unwinds |
| **Part V: Fundamentals** | Supporting | [Ch. 12 Money & Finance](chapters/ch12.md) | Fiscal dominance, collateral haircut spirals, ETF flow decomposition & stablecoins |
| **Part V: Fundamentals** | Supporting | [Ch. 13 Microeconomics](chapters/ch13.md) | Rigid supply elasticity, miner shutdown price, Hash Ribbon & Metcalfe's Law |
| **Part V: Fundamentals** | Supporting | [Ch. 14 Cryptoeconomics](chapters/ch14.md) | PoW/PoS security budgets, token unlocks/FDV gaps, AMM impermanent loss & MEV |
| **Reference & Self-Check** | Pre-Live Check | [Appendix & Risk Checklist](chapters/appendix.md) | Master mathematical symbol table & pre-live quantitative risk checklist |

<details>
<summary><strong>📐 Expand: Unified Seven-Part Chapter Structure & Offline / Deployment Guide</strong></summary>

#### Unified Seven-Part Structure
1. **Chapter Positioning & Practical Weight**: Exact role in short-term/swing BTC futures and focused core concepts.
2. **Core Principles & Mathematical Derivation**: Full LaTeX proofs, critical thresholds, and failure boundaries.
3. **Quantitative Calculation & Backtest Validation**: Hand-calculated examples, sensitivity matrices, and transferable Python code.
4. **BTC Practical Case Analysis**: Quantitative post-mortems of landmark market regimes and systematic responses.
5. **Data Sources & Common Tools**: Exchange WebSocket/REST APIs, on-chain dashboards, and engineering stacks.
6. **Common Pitfalls & Avoidance Guide**: Statistical illusions, execution bias, and risk blind spots.
7. **Exercises & Solution Key Points**: Analytical, numerical, and coding drills with step-by-step solutions.

#### Offline Reading & Local Preview
- **Single-File Offline Edition**: [full_book/btc_quant_trading_book.md](full_book/btc_quant_trading_book.md)
- **GitHub Pages**: Enable `Settings → Pages` → `Deploy from a branch` (`main`, `/ (root)`).
- **Local Preview**:
```bash
python -m http.server 3000
# Open http://localhost:3000/en/index.html
```

</details>

---

<div align="center">

**Quantitative BTC Perpetual Futures Textbook · By [@0xRoven](https://x.com/0xRoven)**

</div>

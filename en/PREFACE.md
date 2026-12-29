<div align="center">

<img src="../assets/readme-hero-banner.svg" alt="Quantitative BTC Perpetual Futures Textbook" width="100%" />

<br/><br/>

[![Edition](https://img.shields.io/badge/Edition-BOOK%C2%B72026-CCFF00?style=for-the-badge&labelColor=0B0B14)](HOME.md)
[![Chapters](https://img.shields.io/badge/Chapters-14_%2B_Appendix-00F0FF?style=for-the-badge&labelColor=0B0B14)](#/PREFACE?id=📖-full-14-chapter-appendix-curriculum)
[![Math](https://img.shields.io/badge/LaTeX-369_Block_%2F_7340%2B_Inline-8A2BFF?style=for-the-badge&labelColor=0B0B14)](#/PREFACE?id=✨-key-highlights)
[![Python](https://img.shields.io/badge/Python-46_Sets_%2F_92_Functions-FF1F8F?style=for-the-badge&labelColor=0B0B14)](#/PREFACE?id=✨-key-highlights)
[![中文版](https://img.shields.io/badge/中文版-README-22C55E?style=for-the-badge&labelColor=0B0B14)](../index.html#/PREFACE)
[![Follow @0xRoven](https://img.shields.io/badge/Follow-@0xRoven-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/0xRoven)

<p>
  <strong>🇬🇧 English Edition</strong>
  &nbsp;·&nbsp;
  <a href="../index.html#/PREFACE"><strong>🇨🇳 中文版 README</strong></a>
  &nbsp;·&nbsp;
  <a href="full_book/btc_quant_trading_book.md"><strong>📥 Download Full Book (.md)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://x.com/0xRoven"><strong>Follow @0xRoven on X</strong></a>
</p>

</div>

---

## Preface and Full-Book Structure

> **Target Audience**: A rigorous quantitative textbook built for **BTC perpetual futures short-term (minutes–72h) and swing (3d–4w)** systematic and discretionary traders.  
> **Organization Logic**: **Survival first, pricing microstructure second, counterparty execution third, out-of-sample validation fourth, and macro/fundamentals last.**

<div align="center">

| 📚 Coverage | 📐 Mathematics | 💻 Production Code | ☁️ Cloud Workspace |
| :---: | :---: | :---: | :---: |
| **190K+ Words**<br/>14 Chapters + 2 Appendices | **369 Block Derivations**<br/>7,340+ Inline KaTeX Formulas | **46 Python Modules**<br/>92 Backtest &amp; Risk Functions | **Bilingual Docsify Site**<br/>Cloud Notes &amp; Inline Highlights |

</div>

### ✨ Key Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>🛡️ Practical Priority-First Curriculum</strong><br/>
      Skips generic academic filler and opens straight with Kelly sizing, risk of ruin, funding/liquidation mechanics, and order-book price impact—turning survival into hard math before chasing alpha.
    </td>
    <td width="50%" valign="top">
      <strong>📐 Step-by-Step Textbook Narrative</strong><br/>
      Every derivation and code block follows a cohesive arc: <em>live trading pain point → no-skip mathematical proof → worked numerical example → regime failure boundaries</em>.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>🌐 Instant Bilingual Toggle (EN ↔ ZH)</strong><br/>
      Dual-entry Docsify site (<code>en/index.html</code> &amp; <code>index.html</code>) with concise topic-driven single-line sidebars, Dark/Light Acid themes, full-text search, and responsive mobile drawer navigation.
    </td>
    <td width="50%" valign="top">
      <strong>📝 Multi-User Cloud Notes &amp; Highlighting</strong><br/>
      Powered by Supabase Auth + Row-Level Security (RLS): private Markdown + <code>$LaTeX$</code> notebooks, inline text highlights &amp; popovers, strict EN/ZH note isolation, and one-click <code>.md</code> export.
    </td>
  </tr>
</table>

### 🧭 Why a "Practical Priority-Driven" Learning Order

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

### 📖 Full 14-Chapter + Appendix Curriculum

| Part | Chapter | Core Quantitative Topics |
| :--- | :--- | :--- |
| **Part I: Survival & Math** | [Ch. 1 Risk Management](chapters/ch01.md) | Kelly sizing, risk of ruin, three stop-loss types &amp; tail/counterparty hedging |
| **Part I: Survival & Math** | [Ch. 2 Probability & Stats](chapters/ch02.md) | EV boundaries, heavy tails, Bayesian online updating &amp; Deflated Sharpe Ratio |
| **Part II: Core Alpha** | [Ch. 3 Market Microstructure](chapters/ch03.md) | OBI, Microprice, Kyle's $\lambda$, spot vs. perp CVD divergence &amp; cascades |
| **Part II: Core Alpha** | [Ch. 4 Derivatives](chapters/ch04.md) | Funding rates, OI quadrants, 25-Delta skew, dealer GEX &amp; ADL formulas |
| **Part III: Execution** | [Ch. 5 Game Theory](chapters/ch05.md) | Stop-hunt Nash equilibrium, signaling/screening, forced traders &amp; depeg runs |
| **Part III: Execution** | [Ch. 6 Behavioral Finance](chapters/ch06.md) | Prospect theory, disposition effect, CSAD herding &amp; limits to arbitrage |
| **Part III: Execution** | [Ch. 7 Technical Analysis](chapters/ch07.md) | Look-ahead-free BOS/CHoCH, Liquidity Sweep/FVG, Chan hubs &amp; vol squeezes |
| **Part IV: Validation** | [Ch. 8 Quantitative Finance](chapters/ch08.md) | HMM regime detection, walk-forward analysis (WFA), factor orthogonalization |
| **Part IV: Validation** | [Ch. 9 Complex Systems](chapters/ch09.md) | Soros reflexivity, SOC sandpile, power-law tail index &amp; LPPLS bubbles |
| **Part V: Fundamentals** | [Ch. 10 Asset Pricing](chapters/ch10.md) | Information discounting, risk premia, valuation anchors &amp; expectation gaps |
| **Part V: Fundamentals** | [Ch. 11 Macroeconomics](chapters/ch11.md) | USD net liquidity, M2 spurious regression, CME FedWatch &amp; yen carry unwinds |
| **Part V: Fundamentals** | [Ch. 12 Money & Finance](chapters/ch12.md) | Fiscal dominance, collateral haircut spirals, ETF flow decomposition &amp; stablecoins |
| **Part V: Fundamentals** | [Ch. 13 Microeconomics](chapters/ch13.md) | Rigid supply elasticity, miner shutdown price, Hash Ribbon &amp; Metcalfe's Law |
| **Part V: Fundamentals** | [Ch. 14 Cryptoeconomics](chapters/ch14.md) | PoW/PoS security budgets, token unlocks/FDV gaps, AMM impermanent loss &amp; MEV |
| **Reference & Self-Check** | [Appendix & Risk Checklist](chapters/appendix.md) | Master mathematical symbol table &amp; pre-live quantitative risk checklist |

<details>
<summary><strong>📐 Expand: Unified Seven-Part Chapter Structure &amp; Offline / Deployment Guide</strong></summary>

#### 1. Unified Seven-Part Chapter Structure
1. **Chapter Positioning & Practical Weight**: Exact role in short-term/swing BTC futures and focused core concepts.
2. **Core Principles & Mathematical Derivation**: Full LaTeX proofs, critical thresholds, and failure boundaries.
3. **Quantitative Calculation & Backtest Validation**: Hand-calculated examples, sensitivity matrices, and transferable Python code.
4. **BTC Practical Case Analysis**: Quantitative post-mortems of landmark market regimes (FTX, May 19, Aug 5 Yen Unwind, SVB, Terra, etc.).
5. **Data Sources & Common Tools**: Exchange WebSocket/REST APIs, on-chain dashboards, data pitfalls, and daily workflows.
6. **Common Pitfalls & Avoidance Guide**: Statistical illusions, execution bias, and risk blind spots.
7. **Exercises & Solution Key Points**: Analytical, numerical, and coding drills with step-by-step solutions.

#### 2. Offline Reading & Local Preview
- **Single-File Offline Edition** (Obsidian / Typora / VS Code): [full_book/btc_quant_trading_book.md](full_book/btc_quant_trading_book.md)
- **GitHub Pages**: Enable `Settings → Pages` → `Deploy from a branch` (`main`, `/ (root)`).
- **Local Preview**:
```bash
python -m http.server 3000
# English Edition: http://localhost:3000/en/index.html
# Chinese Edition: http://localhost:3000
```

</details>

---

<div align="center">

**Built for Quantitative BTC Traders · Crafted by [@0xRoven](https://x.com/0xRoven)**

[![Follow @0xRoven on X](https://img.shields.io/badge/Follow_@0xRoven_on_X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/0xRoven)

</div>

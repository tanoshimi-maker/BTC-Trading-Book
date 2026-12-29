# Appendix

> **Appendix and Quick-Reference Tools**

## Appendix A: Full-Book Core Symbols and Common Quantitative Indicators Quick-Reference Table :id=app-a

### A.1 Survival Risk Control and Mathematical Statistics (Part I: Chapters 1–2)

| Symbol / Indicator | Definition or core formula | Common thresholds / trading implication | Chapter |
| :--- | :--- | :--- | :--- |
| $f^*$ (Kelly Criterion) | $\frac{pW - (1-p)L}{WL}$ (when $L=1$, $p - \frac{1-p}{W}$) | Full Kelly is strictly forbidden in live trading; $0.25 f^*$ to $0.5 f^*$ is commonly used | Chapter 1 |
| $\text{RoR}(N)$ / $G(D)$ | $(q/p)^N$; $G(D) = \frac{D}{1-D}$ | Reducing per-trade risk makes the risk of ruin drop exponentially; drawdown recovery is strongly convex | Chapter 1 |
| Volatility Targeting | $w_t = \min(w_{\max}, \sigma_{\text{target}} / \hat{\sigma}_t)$ | Dynamically scale notional position by real-time EWMA volatility to curb tail drawdown | Chapter 1 |
| $N_{\text{eff}}$ (ENB) | $\left(\sum \lambda_i\right)^2 / \sum \lambda_i^2$ | Effective number of independent bets; when crisis correlation jumps to 0.9, 10 coins degrade to 1.21 heavy bets | Chapter 1 |
| $\mathbb{E}[\text{PnL}_{\text{net}}]$ | $p W - (1-p) L - c$ | Net expectation; break-even win rate $p^* = (L+c)/(W+L)$ | Chapter 2 |
| $\text{Beta}(\alpha_0+k, \beta_0+N-k)$ | Conjugate posterior update of strategy win rate | Outputs real-time win rate confidence intervals and decay warning probabilities | Chapter 2 |
| $\Lambda_N$ (SPRT) | $\sum \ln \frac{p_1^{y_i}(1-p_1)^{1-y_i}}{p_0^{y_i}(1-p_0)^{1-y_i}}$ | Upon exceeding the threshold $\ln\frac{1-\beta_{\text{err}}}{\alpha_{\text{err}}}$, immediately cut position / halt trading | Chapter 2 |
| $\text{DSR}$ | Deflated Sharpe probability after correcting for non-normality and $M$ multiple trials | Considered statistically significant only when $\text{DSR} > 0.95$ | Chapter 2 |

### A.2 Market Structure and Core Derivatives Engine (Part II: Chapters 3–4)

| Symbol / Indicator | Definition or core formula | Common thresholds / trading implication | Chapter |
| :--- | :--- | :--- | :--- |
| $\mathrm{OBI}_{1,t}$ | $(q_1^b - q_1^a) / (q_1^b + q_1^a)$ | Range $[-1, 1]$; in practice, exponentially decayed multi-level weighted $\mathrm{OBI}_{K,t}^{(w)}$ is preferred | Chapter 3 |
| $\tilde{p}_t$ (Microprice) | $m_t + \frac{s_t}{2} \cdot \mathrm{OBI}_{1,t}$ | Closer to short-term true fair value than the mid-price $m_t$ | Chapter 3 |
| Kyle's $\lambda$ / VPIN | $\Delta P_t = \lambda \cdot \Delta V_t^{\text{signed}} + \varepsilon_t$; volume-bucket order flow toxicity | A sudden spike warns of a surge in informed capital share, a liquidity vacuum, and amplified market impact | Chapter 3 |
| $D_t^{\text{div}}$ | $z_W(\Delta \mathrm{CVD}_t^{\text{perp}}) - z_W(\Delta \mathrm{CVD}_t^{\text{spot}})$ | A new high accompanied by $D_t^{\text{div}} > 2.0$ is a perpetual leveraged long-chasing divergence | Chapter 3 |
| $R = \lambda \bar{\rho}$ | Liquidation cascade feedback amplification factor | $R \to 1^-$ yields nonlinear amplification; $R \ge 1$ triggers a runaway avalanche | Chapter 3 |
| $F$ (Funding Rate) | $\bar{P} + \mathrm{clamp}(I - \bar{P}, -0.05\%, +0.05\%)$ | Baseline $+0.01\%/8\text{h}$; annualized $>30\%$ warns of crowded longs | Chapter 4 |
| OI Four Quadrants | $(\Delta P, \Delta \mathrm{OI})$ combinations | Rising price with rising OI = new longs; rising price with falling OI = short squeeze; falling price with falling OI = deleveraging | Chapter 4 |
| GEX / Vanna / Charm | Market maker net Gamma exposure; $\frac{\partial \Delta}{\partial \sigma}$, $-\frac{\partial \Delta}{\partial \tau}$ | Positive Gamma suppresses volatility, negative Gamma amplifies rallies and selloffs; before expiry Charm drives pinning | Chapter 4 |
| 25D Skew / VRP | $IV_{25C} - IV_{25P}$; $IV^2 - RV^2$ | Measures the tail put panic premium and the options implied volatility risk premium | Chapter 4 |

### A.3 Game Theory, Behavior, and Structured Price Action (Part III: Chapters 5–7)

| Symbol / Indicator | Definition or core formula | Common thresholds / trading implication | Chapter |
| :--- | :--- | :--- | :--- |
| $q^*$ / $p^*$ | $q^* = \frac{C+E}{G+E}$; $p^* = \frac{R_t}{S+R_w+R_t}$ | When stop-loss density $q > q^*$, the expectation of dominant players hunting stops is positive | Chapter 5 |
| $P_{\text{liq}}^{\text{long/short}}$ | $P_0 \frac{1 - 1/L}{1 - m}$ / $P_0 \frac{1 + 1/L}{1 + m}$ | Isolated margin liquidation price; combine with depth data to identify liquidation clusters | Chapter 5 |
| $f^*$ (Diamond-Dybvig) | $\frac{\ell(R-1)}{R-\ell}$ | Once the redemption ratio crosses the critical threshold, the stablecoin enters a full-run equilibrium | Chapter 5 |
| $v(x)$ / $w(p)$ (Prospect Theory) | $x^\alpha$ ($x\ge 0$); $-\lambda(-x)^\beta$ ($x<0$); nonlinear probability weighting | Typical $\alpha\approx\beta\approx 0.88, \lambda\approx 2.25$, explaining premature profit-taking and holding losing positions | Chapter 6 |
| $\text{CSAD}_t$ | $\frac{1}{N}\sum \lvert R_{i,t} - R_{m,t}\rvert$ | A significant negative nonlinear term $\gamma_2 < 0$ confirms market herding | Chapter 6 |
| BOS / CHoCH / FVG | Look-ahead-free confirmed structure continuation/reversal and three-candlestick fair value gap | Combine with CE median fill ratio $\mathrm{FillRatio}$ to quantify supply-demand imbalance and liquidity retests | Chapter 7 |
| $[ZD, ZG]$ (Chan Theory central pivot) | $ZD=\max(g_i)$, $ZG=\min(d_i)$ | Valid provided $ZG > ZD$; combine with area/momentum integration to measure divergence | Chapter 7 |

### A.4 System Validation and Nonlinear Tail (Part IV: Chapters 8–9)

| Symbol / Indicator | Definition or core formula | Common thresholds / trading implication | Chapter |
| :--- | :--- | :--- | :--- |
| $\text{ER}_t(n)$ | $\lvert P_t - P_{t-n}\rvert / \sum \lvert P_{t-i} - P_{t-i-1}\rvert$ | Trend efficiency ratio; combine with HMM forward filtering and volatility percentile to classify regime | Chapter 8 |
| $\text{WFE}$ / Purged CV | Annualized net return$_{\text{OOS}}$ / annualized net return$_{\text{IS}}$; purged and embargoed cross-validation | $\text{WFE} < 0.5$ indicates severe overfitting; Purged + Embargo prevents label-overlap leakage | Chapter 8 |
| $\text{IC} / \text{ICIR}$ | $\text{Corr}(s_t, r_{t+h})$; $\mathbb{E}[\text{IC}]/\sigma(\text{IC})$ | Measures signal predictive power and its cross-period stability, paired with orthogonalization to remove redundancy | Chapter 8 |
| $\alpha$ (Pareto tail index) | $P(\lvert X\rvert > x) \sim C x^{-\alpha}$; Hill maximum likelihood estimation | $\alpha \le 2$ gives divergent variance, rendering conventional normal risk control invalid | Chapter 9 |
| LPPLS / $H$ (Hurst) | $A + B(t_c-t)^m + C(t_c-t)^m\cos(\omega\ln(t_c-t)-\phi)$ | Characterizes positive-feedback bubble acceleration and the critical crash window $t_c$; $H>0.5$ indicates trend persistence | Chapter 9 |

### A.5 Valuation Anchors, Macro Liquidity, and Fundamental Foundation (Part V: Chapters 10–14)

| Symbol / Indicator | Definition or core formula | Common thresholds / trading implication | Chapter |
| :--- | :--- | :--- | :--- |
| MVRV / SOPR / Expectation Gap | Circulating market cap / realized market cap; $\mathbb{E}_{\mathbb{P}}[R] - \mathbb{E}_{\mathbb{Q}}[R]$ | Combine with ETF custody off-chain correction and implied probability to infer event pricing jumps | Chapter 10 |
| $NL_t$ | $\text{WALCL}_t - \text{WTREGEN}_t - \text{RRPONTSYD}_t$ | Watch the 4-week difference $\Delta NL$ and Z-score; positive expansion favors Risk-on | Chapter 11 |
| $Z_t^{\text{macro}}$ | $(X_t^{\text{Actual}} - X_t^{\text{Consensus}}) / \sigma_{\text{surprise}}$ | Depth tends to drain before CPI/NFP releases; after release, prices reprice on the surprise | Chapter 11 |
| $p_{\text{cut}}$ | $(r_{\text{start}} - r_{\text{end}}) / 0.25$ | Infer rate-cut probability from CME Fed Funds futures ZQ | Chapter 11 |
| $S_t^{\text{repo}}$ | $\text{SOFR}_t - \text{IORB}_t$ | Normally $\le 0$; a break above $+10\text{ bps}$ warns of a US dollar funding run | Chapter 12 |
| $B_t^{\text{ann}}$ | $(F_{\text{CME},t}/S_t - 1) \cdot 365 / T$ | Combine with CME position changes to decompose genuine ETF directional inflows and Delta-neutral arbitrage | Chapter 12 |
| $\Delta Q$ (Margin Spiral) | $\frac{(L-1)Q}{P}\Delta P - LQ\Delta\theta$ | Nonlinear forced selling when falling prices coincide with a higher haircut | Chapter 12 |
| $P_{\text{shutdown}}$ / Hash Ribbon | Daily electricity cost of miner power consumption / daily output; 30D/60D hashrate moving average crossover | Depicts the stepped marginal cost curve and swing-bottom windows of miner capitulation/recovery | Chapter 13 |
| USR / $\Delta_{\text{MM}}$ | Single unlock as a share of circulating supply; market maker borrowed-coin call option Delta | Quantifies cliff unlock selling pressure and market maker dynamic hedge selling near the strike price | Chapter 14 |
| Impermanent Loss (AMM V2/V3) / $HF$ | $\text{IL}_{\text{V2}}(k) = \frac{2\sqrt{k}}{1+k} - 1$; lending health factor $HF$ | $k=P_1/P_0$; V3 amplifies one-sided impermanent loss, and $HF \le 1$ triggers on-chain liquidation that propagates to perpetuals | Chapter 14 |

---

## Appendix B: Pre-Launch Live Trading Risk Checklist :id=app-b

Before connecting any BTC short-term or swing contract strategy to real capital, check the following list item by item; **if any core item fails, launching with cross margin is strictly prohibited.**

### B.1 Position, Leverage, and Three-Tier Circuit Breaker Mechanism (Corresponding to Chapter 1)
- [ ] **Hard cap on single-trade risk**: Define the preset maximum loss $R$ per trade (typically $0.5\% \sim 2.0\%$ of equity), and use fractional Kelly ($\le 0.25 f^* \sim 0.5 f^*$) or EWMA volatility targeting scaling.
- [ ] **Isolated margin / cross margin and liquidation buffer**: In live trading, leverage must strictly ensure the liquidation price sits at least $2\sim 3$ times the recent extreme ATR distance beyond the preset stop-loss price, and place a server-side hard stop-loss to guard against wick-induced account blowouts.
- [ ] **All three stop-loss types in place**: Every order has pre-bound invalidation stop-loss, volatility (ATR) trailing stop-loss, and time-decay stop-loss.
- [ ] **Intraday circuit breaker**: If daily equity drawdown $\ge 3\%$ (or a custom threshold), automatically stop opening new positions until UTC 00:00 the next day.
- [ ] **Weekly circuit breaker**: If rolling 7-day equity drawdown $\ge 8\%$, automatically halve the position cap across all strategies and mandate a manual review.
- [ ] **Strategy-level decay circuit breaker**: In live trading, real-time Beta-Binomial win rate monitoring has been deployed; once the SPRT log-likelihood ratio $\Lambda_N$ triggers the threshold, immediately halt and downgrade to paper trading observation.

### B.2 Data Integrity and Backtest Anti-Cheating (Corresponding to Chapters 2, 7, 8)
- [ ] **Zero look-ahead functions**: Confirm that all features, normalization (Z-Score / percentile), Swing High/Low confirmation, multi-timeframe nested alignment, and HMM filtering use only information visible at $t-1$ and earlier (Viterbi full-sequence decoding is strictly prohibited; signals from a candle's close are strictly prohibited from being executed at its open / average price).
- [ ] **Point-in-time alignment**: Macro data (FRED/ALFRED, CPI/NFP) and on-chain metrics are aligned by their actual **first release timestamp**, not by the statistical period or revised final values.
- [ ] **Survivorship bias cleansing**: If multi-coin relative strength or altcoin contract rotation is involved, the historical sample universe includes delisted / zeroed assets.
- [ ] **Out-of-sample and walk-forward testing**: Completed rolling walk-forward validation ($\text{WFE} \ge 0.5$) or Purged & Embargoed K-Fold CV, eliminating time-series label-overlap leakage.
- [ ] **Multiple testing and orthogonality audit**: Recorded the number of parameter sets $M$ tried throughout the research process, applied Bonferroni/BH correction or verified $\text{DSR} > 0.95$, and tested multicollinearity to avoid pseudo-diversification weighting.

### B.3 Friction Costs and Matching Execution (Corresponding to Chapters 3, 4, 8)
- [ ] **Full cost modeling**: In the backtest, net return has precisely deducted two-sided fees (differentiated by actual VIP tier for Taker/Maker), slippage impact (stress-test at least at $2\sim 5\text{ bps}$), and historical actual funding rate settlements.
- [ ] **Low-liquidity period stress test**: Separately tested the strategy's slippage amplification, Kyle's $\lambda$ spikes, and wick behavior during weekends, late-night Asian sessions, and within 15 minutes before and after CPI/FOMC releases.
- [ ] **Maker queue realism**: For limit-order strategies, the backtest does not assume 100% fill upon price touch, and accounts for adverse selection (periods of elevated VPIN) and the cost of missed fills.
- [ ] **Exception protection**: Configured API disconnect reconnection, heartbeat timeout order cancellation, order frequency rate limiting, and local/exchange dual position reconciliation scripts.

### B.4 Cross-Market, Tail, and Counterparty Risk (Corresponding to Chapters 1, 5, 9, 11–14)
- [ ] **Portfolio pseudo-diversification audit**: Computed lower-tail conditional correlation and effective number of independent bets $N_{\text{eff}}$ during extreme crash windows, without mistaking highly correlated BTC/ETH/SOL same-direction longs for independent diversified positions.
- [ ] **Stablecoin and exchange diversification**: Capital is spread across at least 2 top compliant / liquid platforms, with equity at any single exchange not exceeding $30\%\sim 50\%$ of total trading capital; monitored major stablecoin depeg alerts (deviation $\pm 0.5\%$).
- [ ] **Macro event and large unlock deleveraging switch**: Around major macro events (CPI, PCE, NFP, FOMC, Bank of Japan decisions), low-depth weekend periods, and high-USR token cliff unlocks / dense on-chain WBTC liquidation price levels, rules for automatic position reduction or a ban on opening new positions have been set.
- [ ] **Extreme tail protection**: For medium-to-large capital swing positions, evaluate and pre-position far out-of-the-money put options (Tail Hedge) or reverse perpetual conditional protection orders to guard against an $8\sigma$-level liquidity crash and path-to-zero under non-ergodicity.

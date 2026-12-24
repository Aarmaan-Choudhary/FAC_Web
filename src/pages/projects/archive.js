/**
 * The club's project archive, shown on /projects/. To add a project, put an entry at the
 * top of `projects`. Only `slug`, `title`, `period`, `type`, `summary` and `tags` are needed.
 *   mentor: guiding professor     award: shown first on the card
 *   team:   array of names        highlights: short bullet points
 *   links:  [{ label, href, icon }] - icon is 'github' or 'link'
 */
export const projects = [
  {
    slug: 'limit-order-book-simulator',
    title: 'Limit Order Book Simulator',
    period: 'Feb – Jun 2026',
    type: 'Trading systems',
    mentor: 'Prof. Anirban Banerjee, IIM Ahmedabad',
    summary:
      'A web-based exchange simulator where market makers and traders place, modify and cancel orders against a live order book, built to show how matching, liquidity and market microstructure work in practice.',
    highlights: [
      'Price-time priority matching engine handling 10,000 orders a minute',
      'Iceberg and stop orders, with live updates over Redis and WebSockets',
      'Built to support 600+ concurrent users',
    ],
    tags: ['Django', 'PostgreSQL', 'Redis', 'WebSockets', 'Market microstructure'],
    links: [
      {
        label: 'View code',
        href: 'https://github.com/Aarmaan-Choudhary/stock_odd',
        icon: 'github',
      },
    ],
  },
  {
    slug: 'credit-default-prediction',
    title: 'Hierarchical Credit Default Prediction',
    period: 'Jan – May 2026',
    type: 'Credit risk',
    mentor: 'Prof. Shalini Agnihotri, FMS Delhi (formerly IIM Visakhapatnam)',
    summary:
      'A two-stage machine learning pipeline that first flags borrowers likely to default, then separates mild defaults from severe ones, designed for data where defaults are rare.',
    highlights: [
      'Five models compete at each stage, including XGBoost with a custom focal loss',
      'SHAP feature selection, with separate KNN imputation for each stage',
      '88.5% accuracy and a macro F1 of 0.45 on 646 held-out borrowers, 95% of them non-defaulters',
    ],
    tags: ['XGBoost', 'Focal loss', 'SHAP', 'Class imbalance'],
    links: [
      {
        label: 'Code and report',
        href: 'https://github.com/Aarmaan-Choudhary/IIMV_CreditRiskAnalysis',
        icon: 'github',
      },
    ],
  },
  {
    slug: 'exotic-option-pricing',
    title: 'Pricing Exotic Options with Monte Carlo',
    period: 'Apr – Jun 2026',
    type: 'Derivatives',
    summary:
      'A walkthrough of pricing vanilla, Asian and lookback options by simulating the underlying stock with the Euler–Maruyama scheme, and of how volatility, strike and interest rates move each price.',
    tags: ['Monte Carlo', 'Asian options', 'Lookback options', 'Python'],
    links: [
      {
        label: 'Read article',
        href: 'https://medium.com/@financeanalyticsclub.iitk/pricing-of-exotic-options-cf21e74cf534',
        icon: 'link',
      },
    ],
  },
  {
    slug: 'macro-factor-sector-allocation',
    title: 'Macro-Factor Sector Allocation',
    period: 'Dec 2025 – Feb 2026',
    type: 'Portfolio allocation · AQUA',
    summary:
      'An allocation engine for Indian equity sectors. It detects bullish, bearish and sideways regimes, then tilts sector weights by how sensitive each sector is to oil prices, the rupee and foreign investor flows.',
    tags: ['Hidden Markov model', 'VECM', 'Sector rotation', 'Python'],
    links: [
      {
        label: 'View code',
        href: 'https://github.com/kritin06/AQUA_Project_1',
        icon: 'github',
      },
    ],
  },
  {
    slug: 'optionflow-dashboard',
    title: 'OptionFlow: Options Analytics Dashboard',
    period: 'Dec 2025 – Feb 2026',
    type: 'Derivatives · AQUA',
    summary:
      'An interactive dashboard for Nifty 50 and Sensex options, with Black–Scholes Greeks, implied-volatility smiles, a 3D volatility surface and term structure.',
    tags: ['Django', 'Plotly', 'Option Greeks', 'Implied volatility'],
    links: [
      {
        label: 'View code',
        href: 'https://github.com/kritin06/AQUA_Project_2',
        icon: 'github',
      },
    ],
  },
  {
    slug: 'var-forecasting',
    title: 'Value-at-Risk Forecasting',
    period: 'Dec 2025 – Feb 2026',
    type: 'Market risk · AQUA',
    summary:
      'A framework that forecasts Value-at-Risk for NIFTY 100 stocks and compares historical simulation and GARCH models with LSTM mixture density networks, in both calm and Covid-era markets.',
    tags: ['LSTM-MDN', 'GARCH', 'Backtesting', 'TensorFlow'],
    links: [
      {
        label: 'View code',
        href: 'https://github.com/kritin06/AQUA_Project_3',
        icon: 'github',
      },
    ],
  },
  {
    slug: 'inter-iit-intraday-trading-engine',
    title: 'Intraday Trading Engine',
    period: 'Oct – Dec 2025',
    type: 'Algorithmic trading',
    award: 'Bronze medal, Inter IIT Tech Meet 14.0',
    summary:
      'An intraday trading engine built for the Ebullient Securities problem statement, combining a DRA-GAN-MLP model for directional forecasts with regime switching and position sizing to keep drawdowns low.',
    highlights: [
      'Calmar ratio of 10.35 with a 21.77% annualised return on EBX',
      'Calmar ratio of 3.95 with a 22.34% annualised return on EBY',
    ],
    tags: ['DRA-GAN-MLP', 'Regime switching', 'Position sizing'],
  },
];

/** Projects from previous tenures, described in full on /projects/smart-sparrow/. */
export const earlierProjects = [
  {
    title: 'Quant Web',
    text: 'A Django backtesting engine for testing trading strategies on historical and live data.',
  },
  {
    title: 'Quant Forecast',
    text: 'Stock and IPO forecasting that combines market data with sentiment analysis.',
  },
  {
    title: 'Algorisk Insights',
    text: 'Algorithmic strategies built on technical analysis, hedging and risk management.',
  },
  {
    title: 'Defi Unchanged',
    text: 'Smart contracts and a simulated stablecoin written in Solidity.',
  },
  {
    title: 'Intelli Invest',
    text: 'A web tool that predicts trades and builds optimal portfolios.',
  },
  {
    title: 'Deciphering Decisions',
    text: 'Behavioural finance and game theory applied to trading decisions.',
  },
  {
    title: 'Market Insights',
    text: 'Trading theory across asset classes, practised on virtual accounts.',
  },
];

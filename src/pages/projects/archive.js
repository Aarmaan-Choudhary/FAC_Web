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
];

/** Projects from previous tenures. */
export const earlierProjects = [
  {
    title: 'Quant Web',
    text: 'A backtesting engine for Python trading strategies, with a Django platform to test them on historical and real-time market data. Users could adjust risk settings as they went, or build a strategy of their own.',
  },
  {
    title: 'Quant Forecast',
    text: 'Predictive models that combine market data with sentiment analysis from natural language processing, applied to IPO predictions and stock price forecasting.',
  },
  {
    title: 'Algorisk Insights',
    text: 'Algorithmic trading strategies built on technical analysis and risk management, using hedging to reduce exposure, with backtesting and automation across different instruments.',
  },
  {
    title: 'Defi Unchanged',
    text: 'An exploration of blockchain and decentralised finance, in which members wrote and tested smart contracts in Solidity and simulated a stablecoin.',
  },
  {
    title: 'Intelli Invest',
    text: 'A web tool that predicts trades from statistical tests, technical indicators and machine learning, then builds an optimal portfolio from a chosen set of stocks.',
  },
  {
    title: 'Deciphering Decisions',
    text: 'Behavioural finance, game theory and cognitive biases, studied to understand what drives trading decisions and to build that insight into strategies.',
  },
  {
    title: 'Market Insights',
    text: 'The theory behind trading stocks, derivatives, forex and crypto, put into practice by each participant on a virtual trading account.',
  },
];

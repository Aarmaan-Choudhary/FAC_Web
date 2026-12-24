import interIIT11 from 'assets/achievement_interiit_11.jpg';
import interIIT13 from 'assets/achievement_interiit_13.jpg';
import interIIT14 from 'assets/achievement_interiit_14.jpg';
import interIIT15 from 'assets/achievement_interiit_15_full.jpg';

/**
 * Shown on /achievements/, newest first. To add one, put an entry at the top of the list.
 *   result: 'gold' | 'silver' | 'bronze' | 'finalist' | 'placed' - sets the badge colour
 *   image:  optional imported photo, with imageAlt     team: optional array of names
 */
export const interIIT = [
  {
    slug: 'inter-iit-15',
    event: 'Inter IIT Tech Meet 15.0',
    where: 'IIT Guwahati, December 2026',
    result: 'gold',
    label: 'Gold medal',
    title: 'IMC high-prep problem statement',
    text: 'A bot that runs a trading desk on its own: it prices client requests, hedges the risk on an exchange and manages inventory across nine increasingly hard rounds. The team topped rounds 6 and 7 and won gold among 23 IITs.',
    team: [
      'Aarmaan Choudhary',
      'Aditya Sai Vemparala',
      'Arihant Satpathy',
      'Aryaman Singh',
      'Bhavya Goel',
      'Krish Shah',
      'Kritin Khowala',
      'Suuvann Aroraa',
    ],
    image: interIIT15,
    imageAlt:
      'The IIT Kanpur team behind the Inter IIT Tech Meet 15th edition sign at IIT Guwahati',
  },
  {
    slug: 'inter-iit-14',
    event: 'Inter IIT Tech Meet 14.0',
    where: 'IIT Patna, December 2025',
    result: 'bronze',
    label: 'Bronze medal',
    title: 'Ebullient Securities high-prep problem statement',
    text: 'An intraday trading strategy on anonymised, multi-feature time-series data. It combined DRA-GAN price forecasts with a neural network to produce intraday bullish probability signals, and finished 3rd among 23 IITs.',
    image: interIIT14,
    imageAlt: 'The FAC team outside the Central Lecture Hall at IIT Patna',
  },
  {
    slug: 'inter-iit-13',
    event: 'Inter IIT Tech Meet 13.0',
    where: 'IIT Bombay, December 2024',
    result: 'silver',
    label: 'Silver medal',
    title: 'Zelta Labs high-prep problem statement',
    text: 'A risk-sensitive trading strategy for cryptocurrencies such as BTC and ETH, built to hold up in volatile markets. It finished 2nd among 22 IITs.',
    image: interIIT13,
    imageAlt: 'The FAC team at Inter IIT Tech Meet 13.0, IIT Bombay',
  },
  {
    slug: 'inter-iit-11-gradcapital',
    event: 'Inter IIT Tech Meet 11.0',
    where: 'IIT Kanpur, February 2023',
    result: 'gold',
    label: 'Gold medal',
    title: 'GradCapital high-prep problem statement',
    text: 'A startup idea with a working prototype: a distributed computing network offering researchers, video editors and metaverse creators computing power at 20% lower cost. It finished 1st among 22 IITs.',
    image: interIIT11,
    imageAlt: 'The FAC team at Inter IIT Tech Meet 11.0, IIT Kanpur',
  },
  {
    slug: 'inter-iit-11-quantinsti',
    event: 'Inter IIT Tech Meet 11.0',
    where: 'IIT Kanpur, February 2023',
    result: 'bronze',
    label: 'Bronze medal',
    title: 'QuantInsti low-prep problem statement',
    text: 'A new trading hypothesis, formulated and backtested around India VIX, the volatility index.',
  },
];

export const competitions = [
  {
    slug: 'nibc',
    event: 'NIBC Global',
    result: 'finalist',
    label: 'Global finalist',
    title: 'National Investment Banking Competition, Canada',
    text: 'The team analysed a company’s financials and market data against its peers, proposed a plan for mergers and acquisitions, and was invited to the final conference in Canada.',
  },
  {
    slug: 'cme-trading',
    event: 'Chicago Trading Competition',
    result: 'placed',
    label: '1st in India, 59th globally',
    title: 'CME Group',
    text: 'Fifty days of manual trading in equities and derivatives on international markets.',
  },
  {
    slug: 'disruptionx',
    event: 'DisruptionX, ISB Mohali',
    result: 'placed',
    label: '3rd place',
    title: 'Fintech strategy for StockEdge',
    text: 'Proposed an algorithmic trading platform that connects developers and buyers of trading strategies. The team placed 3rd against 20 leading business schools and won ₹25,000.',
  },
  {
    slug: 'operace',
    event: 'Operace, SPJIMR Mumbai',
    result: 'placed',
    label: '3rd place',
    title: 'Supply chain design for an auto-parts maker',
    text: 'Designed a cost-optimised supply chain for Freto Ltd, using regional demand, growth and transport costs to choose warehouse locations. The team placed 3rd among top business schools.',
  },
];

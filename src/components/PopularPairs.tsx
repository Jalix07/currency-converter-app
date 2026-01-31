import './PopularPairs.css';

const popularPairs = [
  { from: 'USD', to: 'EUR', rate: 0.92, flag1: '🇺🇸', flag2: '🇪🇺' },
  { from: 'GBP', to: 'USD', rate: 1.27, flag1: '🇬🇧', flag2: '🇺🇸' },
  { from: 'USD', to: 'JPY', rate: 149.5, flag1: '🇺🇸', flag2: '🇯🇵' },
  { from: 'EUR', to: 'GBP', rate: 0.85, flag1: '🇪🇺', flag2: '🇬🇧' },
  { from: 'USD', to: 'CAD', rate: 1.36, flag1: '🇺🇸', flag2: '🇨🇦' },
  { from: 'USD', to: 'CHF', rate: 0.88, flag1: '🇺🇸', flag2: '🇨🇭' },
];

export default function PopularPairs() {
  return (
    <div className="popular-pairs">
      <h2>🔥 Paires Populaires</h2>
      <div className="pairs-grid">
        {popularPairs.map((pair, index) => (
          <div key={index} className="pair-card">
            <div className="pair-flags">
              <span>{pair.flag1}</span>
              <span>→</span>
              <span>{pair.flag2}</span>
            </div>
            <div className="pair-names">
              {pair.from} / {pair.to}
            </div>
            <div className="pair-rate">
              {pair.rate.toFixed(4)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import './CryptoConverter.css';

const popularCryptos = [
  { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin', icon: '₿' },
  { id: 'ethereum', symbol: 'ETH', name: 'Ethereum', icon: 'Ξ' },
  { id: 'binancecoin', symbol: 'BNB', name: 'Binance Coin', icon: '🔶' },
  { id: 'cardano', symbol: 'ADA', name: 'Cardano', icon: '₳' },
  { id: 'solana', symbol: 'SOL', name: 'Solana', icon: '◎' },
  { id: 'ripple', symbol: 'XRP', name: 'Ripple', icon: '✕' },
];

export default function CryptoConverter() {
  const [amount, setAmount] = useState('1');
  const [fromCrypto, setFromCrypto] = useState('bitcoin');
  const [toCurrency, setToCurrency] = useState('USD');
  const [result, setResult] = useState('0');
  const [rate, setRate] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    convertCrypto();
  }, [fromCrypto, toCurrency, amount]);

  const convertCrypto = async () => {
    if (!amount || parseFloat(amount) <= 0) return;

    setLoading(true);
    try {
      // Mock API call - In production use: https://api.coingecko.com/api/v3/simple/price
      const mockRate = Math.random() * 50000; // Mock crypto price
      setRate(mockRate);
      setResult((parseFloat(amount) * mockRate).toFixed(2));
    } catch (error) {
      console.error('Conversion error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="crypto-converter">
      <div className="converter-row">
        <div className="input-group">
          <label>Cryptomonnaie</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Montant"
            min="0"
            step="0.00000001"
          />
          <select value={fromCrypto} onChange={(e) => setFromCrypto(e.target.value)}>
            {popularCryptos.map((crypto) => (
              <option key={crypto.id} value={crypto.id}>
                {crypto.icon} {crypto.symbol} - {crypto.name}
              </option>
            ))}
          </select>
        </div>

        <div className="arrow">→</div>

        <div className="input-group">
          <label>Devise Fiat</label>
          <input
            type="text"
            value={loading ? 'Conversion...' : `${result} ${toCurrency}`}
            readOnly
            placeholder="Résultat"
          />
          <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
            <option value="USD">🇺🇸 USD</option>
            <option value="EUR">🇪🇺 EUR</option>
            <option value="GBP">🇬🇧 GBP</option>
            <option value="JPY">🇯🇵 JPY</option>
          </select>
        </div>
      </div>

      {rate > 0 && (
        <div className="rate-info">
          <p>1 {fromCrypto.toUpperCase()} = ${rate.toLocaleString()} {toCurrency}</p>
        </div>
      )}

      <div className="crypto-stats">
        <h3>Prix des Cryptos Populaires</h3>
        <div className="stats-grid">
          {popularCryptos.map((crypto) => (
            <div key={crypto.id} className="crypto-stat">
              <span className="crypto-icon">{crypto.icon}</span>
              <span className="crypto-name">{crypto.symbol}</span>
              <span className="crypto-price">${(Math.random() * 50000).toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

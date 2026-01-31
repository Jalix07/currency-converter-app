import { useState, useEffect } from 'react';
import axios from 'axios';
import './CurrencyConverter.css';

interface Props {
  fromCurrency: string;
  toCurrency: string;
  setFromCurrency: (currency: string) => void;
  setToCurrency: (currency: string) => void;
}

const popularCurrencies = [
  { code: 'USD', name: 'Dollar américain', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
  { code: 'GBP', name: 'Livre sterling', flag: '🇬🇧' },
  { code: 'JPY', name: 'Yen japonais', flag: '🇯🇵' },
  { code: 'CHF', name: 'Franc suisse', flag: '🇨🇭' },
  { code: 'CAD', name: 'Dollar canadien', flag: '🇨🇦' },
  { code: 'AUD', name: 'Dollar australien', flag: '🇦🇺' },
  { code: 'CNY', name: 'Yuan chinois', flag: '🇨🇳' },
];

export default function CurrencyConverter({ fromCurrency, toCurrency, setFromCurrency, setToCurrency }: Props) {
  const [amount, setAmount] = useState('1');
  const [result, setResult] = useState('0');
  const [rate, setRate] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    convertCurrency();
  }, [fromCurrency, toCurrency, amount]);

  const convertCurrency = async () => {
    if (!amount || parseFloat(amount) <= 0) return;

    setLoading(true);
    try {
      // Mock API call - In production use: https://api.exchangerate-api.com/v4/latest/${fromCurrency}
      const mockRate = Math.random() * 2; // Mock exchange rate
      setRate(mockRate);
      setResult((parseFloat(amount) * mockRate).toFixed(2));
    } catch (error) {
      console.error('Conversion error:', error);
    } finally {
      setLoading(false);
    }
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="currency-converter">
      <div className="converter-row">
        <div className="input-group">
          <label>De</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Montant"
            min="0"
            step="0.01"
          />
          <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
            {popularCurrencies.map((curr) => (
              <option key={curr.code} value={curr.code}>
                {curr.flag} {curr.code} - {curr.name}
              </option>
            ))}
          </select>
        </div>

        <button className="swap-button" onClick={swapCurrencies}>
          ⇄
        </button>

        <div className="input-group">
          <label>Vers</label>
          <input
            type="text"
            value={loading ? 'Conversion...' : result}
            readOnly
            placeholder="Résultat"
          />
          <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
            {popularCurrencies.map((curr) => (
              <option key={curr.code} value={curr.code}>
                {curr.flag} {curr.code} - {curr.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {rate > 0 && (
        <div className="rate-info">
          <p>1 {fromCurrency} = {rate.toFixed(4)} {toCurrency}</p>
          <p className="inverse-rate">1 {toCurrency} = {(1/rate).toFixed(4)} {fromCurrency}</p>
        </div>
      )}
    </div>
  );
}

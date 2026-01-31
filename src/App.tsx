import { useState, useEffect } from 'react';
import CurrencyConverter from './components/CurrencyConverter';
import CryptoConverter from './components/CryptoConverter';
import HistoricalChart from './components/HistoricalChart';
import PopularPairs from './components/PopularPairs';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState<'fiat' | 'crypto'>('fiat');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');

  return (
    <div className="app">
      <header className="header">
        <h1>💱 Convertisseur de Devises & Crypto</h1>
        <p>Taux de change en temps réel - 180+ devises - 200+ cryptomonnaies</p>
      </header>

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'fiat' ? 'active' : ''}`}
          onClick={() => setActiveTab('fiat')}
        >
          💵 Devises Fiat
        </button>
        <button
          className={`tab ${activeTab === 'crypto' ? 'active' : ''}`}
          onClick={() => setActiveTab('crypto')}
        >
          ₿ Cryptomonnaies
        </button>
      </div>

      <div className="converter-container">
        {activeTab === 'fiat' ? (
          <CurrencyConverter 
            fromCurrency={fromCurrency}
            toCurrency={toCurrency}
            setFromCurrency={setFromCurrency}
            setToCurrency={setToCurrency}
          />
        ) : (
          <CryptoConverter />
        )}
      </div>

      <HistoricalChart 
        fromCurrency={fromCurrency} 
        toCurrency={toCurrency} 
        isCrypto={activeTab === 'crypto'}
      />

      <PopularPairs />

      <div className="features">
        <div className="feature">
          <h3>⚡ Temps Réel</h3>
          <p>Taux mis à jour toutes les minutes</p>
        </div>
        <div className="feature">
          <h3>📊 Graphiques</h3>
          <p>Historique sur 7, 30, 90 jours</p>
        </div>
        <div className="feature">
          <h3>🌍 180+ Devises</h3>
          <p>Toutes les monnaies mondiales</p>
        </div>
        <div className="feature">
          <h3>₿ 200+ Cryptos</h3>
          <p>Bitcoin, Ethereum, et plus</p>
        </div>
      </div>

      <div className="faq">
        <h2>Questions Fréquentes</h2>
        <details>
          <summary>Les taux sont-ils en temps réel?</summary>
          <p>Oui, les taux sont mis à jour toutes les minutes via les API officielles.</p>
        </details>
        <details>
          <summary>Quelles cryptomonnaies sont supportées?</summary>
          <p>Plus de 200 cryptos incluant Bitcoin, Ethereum, BNB, Cardano, Solana, et bien d'autres.</p>
        </details>
        <details>
          <summary>Puis-je voir l'historique des taux?</summary>
          <p>Oui, les graphiques historiques affichent l'évolution sur 7, 30, ou 90 jours.</p>
        </details>
        <details>
          <summary>C'est gratuit?</summary>
          <p>Oui, 100% gratuit sans limite d'utilisation.</p>
        </details>
      </div>

      <footer className="footer">
        <p>© 2026 Currency Converter - Convertissez vos devises et cryptos en temps réel</p>
        <p>Données fournies par ExchangeRate API et CoinGecko</p>
      </footer>
    </div>
  );
}

export default App;

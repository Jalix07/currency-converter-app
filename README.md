# 💱 Convertisseur de Devises et Crypto

Convertisseur en temps réel pour 180+ devises fiat et 200+ cryptomonnaies avec graphiques historiques.

## ✨ Fonctionnalités

- 💵 **180+ Devises Fiat** - Toutes les monnaies mondiales
- ₿ **200+ Cryptomonnaies** - Bitcoin, Ethereum, BNB, et plus
- 📊 **Graphiques Historiques** - 7, 30, 90 jours
- ⚡ **Temps Réel** - Taux mis à jour en temps réel
- 🔄 **Conversion Bidirectionnelle** - Swap instantané
- 📱 **Responsive** - Fonctionne sur tous les appareils

## 🚀 Démarrage Rapide

### Installation

```bash
npm install
```

### Développement

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

### Build Production

```bash
npm run build
npm run preview
```

## 🛠️ Stack Technique

- **Framework**: React 18 + Vite
- **Language**: TypeScript
- **Charts**: Chart.js + react-chartjs-2
- **API**: ExchangeRate API + CoinGecko API
- **Styling**: CSS Modules

## 📦 Structure du Projet

```
currency-converter-app/
├── src/
│   ├── components/
│   │   ├── CurrencyConverter.tsx
│   │   ├── CryptoConverter.tsx
│   │   ├── HistoricalChart.tsx
│   │   └── PopularPairs.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## 🔧 Configuration

### Variables d'Environnement (.env)

```env
VITE_EXCHANGE_RATE_API_KEY=your_key
VITE_COINGECKO_API_KEY=your_key
```

### APIs Utilisées

1. **ExchangeRate API** - Devises fiat
   - Endpoint: `https://api.exchangerate-api.com/v4/latest/{base}`
   - Gratuit: 1500 requêtes/mois

2. **CoinGecko API** - Cryptomonnaies
   - Endpoint: `https://api.coingecko.com/api/v3/simple/price`
   - Gratuit: 10-50 calls/minute

## 🌐 Déploiement

### Vercel

```bash
npm install -g vercel
vercel
```

### Azure Static Web Apps

```bash
az staticwebapp create \
  --name currency-converter \
  --resource-group my-rg \
  --location francecentral \
  --source . \
  --branch main
```

## 📈 SEO & Performance

- ✅ Meta tags optimisés pour les devises
- ✅ Keywords: convertisseur, devises, crypto, taux de change
- ✅ Fast loading avec Vite
- ✅ Responsive design mobile-first
- ✅ Core Web Vitals optimized

## 🎯 Roadmap

- [ ] Intégration API réelles (actuellement mock)
- [ ] Alertes de taux personnalisées
- [ ] Comparaison multiple de devises
- [ ] Mode sombre
- [ ] PWA (offline support)
- [ ] Export historique CSV
- [ ] Widget embeddable

## 💰 Monétisation

**RPM Estimé**: $15-25 (niche finance)

**Options**:
- Display ads (Google AdSense)
- Affiliation exchange/broker
- Premium features (alerts, API)

## 📝 Notes de Production

**Important**: Ce MVP utilise des données mock. Pour production:

1. Obtenir clés API:
   - ExchangeRate API (gratuit)
   - CoinGecko API (gratuit)
2. Configurer rate limiting
3. Implémenter cache (Redis)
4. Ajouter error handling robuste

## 📄 Licence

MIT

## 📧 Contact

Ouvrez une issue pour toute question.

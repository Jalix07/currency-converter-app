import { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import './HistoricalChart.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface Props {
  fromCurrency: string;
  toCurrency: string;
  isCrypto: boolean;
}

export default function HistoricalChart({ fromCurrency, toCurrency, isCrypto }: Props) {
  const [period, setPeriod] = useState<'7' | '30' | '90'>('7');
  const [chartData, setChartData] = useState<any>(null);

  useEffect(() => {
    generateMockData();
  }, [fromCurrency, toCurrency, period, isCrypto]);

  const generateMockData = () => {
    const days = parseInt(period);
    const labels = [];
    const data = [];
    
    for (let i = days; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      labels.push(date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }));
      data.push(Math.random() * 2 + 0.5);
    }

    setChartData({
      labels,
      datasets: [
        {
          label: `${fromCurrency} → ${toCurrency}`,
          data,
          borderColor: '#667eea',
          backgroundColor: 'rgba(102, 126, 234, 0.1)',
          tension: 0.4,
        },
      ],
    });
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: `Évolution du taux de change - ${period} jours`,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
      },
    },
  };

  return (
    <div className="historical-chart">
      <div className="chart-header">
        <h2>📈 Historique des Taux</h2>
        <div className="period-buttons">
          <button
            className={period === '7' ? 'active' : ''}
            onClick={() => setPeriod('7')}
          >
            7 jours
          </button>
          <button
            className={period === '30' ? 'active' : ''}
            onClick={() => setPeriod('30')}
          >
            30 jours
          </button>
          <button
            className={period === '90' ? 'active' : ''}
            onClick={() => setPeriod('90')}
          >
            90 jours
          </button>
        </div>
      </div>

      {chartData && (
        <div className="chart-wrapper">
          <Line options={options} data={chartData} />
        </div>
      )}
    </div>
  );
}

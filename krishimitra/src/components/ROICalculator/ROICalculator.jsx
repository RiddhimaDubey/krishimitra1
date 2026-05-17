import { useState, useEffect } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { useLanguage } from '../../context/LanguageContext';
import './ROICalculator.css';

ChartJS.register(ArcElement, Tooltip, Legend);

const ROICalculator = () => {
  const { t } = useLanguage();
  const [initialInvestment, setInitialInvestment] = useState(50000);
  const [finalReturn, setFinalReturn] = useState(75000);
  const [netProfit, setNetProfit] = useState(0);
  const [roi, setRoi] = useState(0);

  useEffect(() => {
    const investment = parseFloat(initialInvestment) || 0;
    const returns = parseFloat(finalReturn) || 0;
    const profit = returns - investment;
    const roiValue = investment > 0 ? (profit / investment) * 100 : 0;
    setNetProfit(profit);
    setRoi(roiValue);
  }, [initialInvestment, finalReturn]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const profit = Math.max(0, netProfit);
  const loss = Math.abs(Math.min(0, netProfit));
  const investmentValue = loss > 0 ? initialInvestment - loss : initialInvestment;

  const chartData = {
    labels: [
      netProfit >= 0 ? t('Investment', 'निवेश') : t('Recovered', 'वापस मिला'),
      netProfit >= 0 ? t('Profit', 'मुनाफा') : t('Loss', 'नुकसान')
    ],
    datasets: [{
      data: netProfit >= 0 ? [initialInvestment, profit] : [investmentValue, loss],
      backgroundColor: netProfit >= 0 ? ['#FF8C00', '#228B22'] : ['#94a3b8', '#dc2626'],
      borderColor: netProfit >= 0 ? ['#e67e00', '#1a6b1a'] : ['#64748b', '#b91c1c'],
      borderWidth: 2,
      hoverOffset: 12,
    }],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    cutout: '60%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 16,
          usePointStyle: true,
          pointStyle: 'circle',
          font: { size: 13, weight: '500' },
          color: '#2d3436',
        },
      },
      tooltip: {
        backgroundColor: '#1f2937',
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: (context) => {
            const value = context.parsed;
            return ` ₹${value.toLocaleString('en-IN')}`;
          },
        },
      },
    },
    animation: { animateRotate: true, animateScale: true, duration: 600 },
  };

  const handleInputChange = (setter) => (e) => {
    const value = e.target.value;
    if (value === '' || parseFloat(value) >= 0) {
      setter(value);
    }
  };

  return (
    <div className="roi-calculator">
      <div className="roi-header">
        <h2 className="roi-title">{t('ROI Calculator', 'ROI कैलकुलेटर')}</h2>
        <p className="roi-subtitle">{t('Calculate your Return on Investment', 'अपना निवेश पर रिटर्न गणना करें')}</p>
      </div>

      <div className="roi-form">
        <div className="roi-input-group">
          <label className="roi-label">{t('Initial Investment', 'प्रारंभिक निवेश')} (₹)</label>
          <input
            type="number"
            value={initialInvestment}
            onChange={handleInputChange(setInitialInvestment)}
            className="roi-input"
            min="0"
            step="1000"
          />
        </div>

        <div className="roi-input-group">
          <label className="roi-label">{t('Final Return', 'अंतिम रिटर्न')} (₹)</label>
          <input
            type="number"
            value={finalReturn}
            onChange={handleInputChange(setFinalReturn)}
            className="roi-input"
            min="0"
            step="1000"
          />
        </div>
      </div>

      <div className="roi-results">
        <div className="roi-result-card">
          <span className="roi-result-label">{t('Net Profit', 'शुद्ध मुनाफा')}</span>
          <span className={`roi-result-value ${netProfit >= 0 ? 'profit' : 'loss'}`}>
            {netProfit < 0 ? '-' : '+'}{formatCurrency(Math.abs(netProfit))}
          </span>
        </div>
        <div className="roi-result-card">
          <span className="roi-result-label">{t('ROI', 'ROI')}</span>
          <span className={`roi-result-value ${roi >= 0 ? 'profit' : 'loss'}`}>
            {roi >= 0 ? '+' : ''}{roi.toFixed(1)}%
          </span>
        </div>
      </div>

      <div className="roi-chart-section">
        <h3 className="roi-chart-title">{t('Investment Breakdown', 'निवेश विवरण')}</h3>
        
        <div className="roi-chart-wrapper">
          <Doughnut data={chartData} options={chartOptions} />
          <div className="roi-chart-center">
            <span className="roi-center-label">{t('Total', 'कुल')}</span>
            <span className={`roi-center-value ${netProfit >= 0 ? 'profit' : 'loss'}`}>
              {formatCurrency(Math.max(initialInvestment, finalReturn))}
            </span>
          </div>
        </div>

        <div className="roi-stats">
          <div className="roi-stat">
            <span className="roi-stat-dot" style={{ backgroundColor: netProfit >= 0 ? '#FF8C00' : '#94a3b8' }}></span>
            <span className="roi-stat-text">
              {t('Investment', 'निवेश')}: {formatCurrency(initialInvestment)}
            </span>
          </div>
          <div className="roi-stat">
            <span className="roi-stat-dot" style={{ backgroundColor: netProfit >= 0 ? '#228B22' : '#dc2626' }}></span>
            <span className="roi-stat-text">
              {netProfit >= 0 ? t('Profit', 'मुनाफा') : t('Loss', 'नुकसान')}: {formatCurrency(Math.abs(netProfit))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ROICalculator;

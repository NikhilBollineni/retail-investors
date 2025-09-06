import React from 'react';
import { PieChart, AlertTriangle, TrendingUp, DollarSign, Shield, Target } from 'lucide-react';

const Portfolio = () => {
  const portfolioStats = {
    totalValue: 285000,
    totalInvestment: 240000,
    dayChange: +2340,
    dayChangePercent: 0.83,
    totalReturn: 45000,
    totalReturnPercent: 18.75
  };

  const holdings = [
    { symbol: 'RELIANCE', qty: 50, avgPrice: 2650, currentPrice: 2847.35, allocation: 25.2, sector: 'Energy' },
    { symbol: 'TCS', qty: 30, avgPrice: 3800, currentPrice: 3956.80, allocation: 21.8, sector: 'IT' },
    { symbol: 'HDFCBANK', qty: 75, avgPrice: 1580, currentPrice: 1642.25, allocation: 18.4, sector: 'Banking' },
    { symbol: 'INFY', qty: 40, avgPrice: 1650, currentPrice: 1789.60, allocation: 12.6, sector: 'IT' },
    { symbol: 'ITC', qty: 200, avgPrice: 420, currentPrice: 448.75, allocation: 15.8, sector: 'FMCG' },
  ];

  const sectorExposure = [
    { sector: 'IT', percentage: 34.4, risk: 'Medium' },
    { sector: 'Banking', percentage: 18.4, risk: 'Low' },
    { sector: 'Energy', percentage: 25.2, risk: 'High' },
    { sector: 'FMCG', percentage: 15.8, risk: 'Low' },
    { sector: 'Others', percentage: 6.2, risk: 'Medium' },
  ];

  const risks = [
    { type: 'Concentration Risk', level: 'High', description: 'Top 3 stocks make up 65.4% of portfolio' },
    { type: 'Sector Exposure', level: 'Medium', description: 'IT sector overweight at 34.4%' },
    { type: 'Pledged Shares', level: 'Low', description: 'No holdings with high pledge ratio' },
  ];

  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      <div className="max-w-7xl mx-auto p-4 space-y-6">
        
        {/* Portfolio Overview */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <PieChart className="w-5 h-5 mr-2 text-blue-600" />
            Portfolio Overview
          </h2>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Value</p>
                <p className="text-2xl font-bold text-gray-900">₹{portfolioStats.totalValue.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Investment</p>
                <p className="text-2xl font-bold text-gray-900">₹{portfolioStats.totalInvestment.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Day's P&L</p>
                <p className={`text-2xl font-bold ${portfolioStats.dayChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {portfolioStats.dayChange > 0 ? '+' : ''}₹{portfolioStats.dayChange.toLocaleString()}
                </p>
                <p className={`text-sm ${portfolioStats.dayChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ({portfolioStats.dayChange > 0 ? '+' : ''}{portfolioStats.dayChangePercent}%)
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Returns</p>
                <p className="text-2xl font-bold text-green-600">+₹{portfolioStats.totalReturn.toLocaleString()}</p>
                <p className="text-sm text-green-600">(+{portfolioStats.totalReturnPercent}%)</p>
              </div>
            </div>
          </div>
        </section>

        {/* Holdings */}
        <section>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Holdings</h3>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Stock</th>
                    <th className="text-right py-3 px-4 font-semibold text-gray-700 text-sm">Qty</th>
                    <th className="text-right py-3 px-4 font-semibold text-gray-700 text-sm">Avg Price</th>
                    <th className="text-right py-3 px-4 font-semibold text-gray-700 text-sm">LTP</th>
                    <th className="text-right py-3 px-4 font-semibold text-gray-700 text-sm">P&L</th>
                    <th className="text-right py-3 px-4 font-semibold text-gray-700 text-sm">Allocation</th>
                  </tr>
                </thead>
                <tbody>
                  {holdings.map((holding, index) => {
                    const pnl = (holding.currentPrice - holding.avgPrice) * holding.qty;
                    const pnlPercent = ((holding.currentPrice - holding.avgPrice) / holding.avgPrice) * 100;
                    
                    return (
                      <tr key={holding.symbol} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="py-3 px-4">
                          <div>
                            <span className="font-semibold text-gray-900">{holding.symbol}</span>
                            <span className="block text-xs text-gray-500">{holding.sector}</span>
                          </div>
                        </td>
                        <td className="text-right py-3 px-4 text-gray-900">{holding.qty}</td>
                        <td className="text-right py-3 px-4 text-gray-900">₹{holding.avgPrice}</td>
                        <td className="text-right py-3 px-4 text-gray-900">₹{holding.currentPrice}</td>
                        <td className={`text-right py-3 px-4 font-semibold ${pnl > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {pnl > 0 ? '+' : ''}₹{pnl.toFixed(0)}
                          <span className="block text-xs">({pnl > 0 ? '+' : ''}{pnlPercent.toFixed(1)}%)</span>
                        </td>
                        <td className="text-right py-3 px-4 text-gray-900">{holding.allocation}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Sector Exposure */}
        <section>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Target className="w-5 h-5 mr-2 text-purple-600" />
            Sector Exposure
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sectorExposure.map((sector) => (
              <div key={sector.sector} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-gray-900">{sector.sector}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    sector.risk === 'High' ? 'text-red-600 bg-red-50' :
                    sector.risk === 'Medium' ? 'text-yellow-600 bg-yellow-50' :
                    'text-green-600 bg-green-50'
                  }`}>
                    {sector.risk}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${sector.percentage}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600">{sector.percentage}%</p>
              </div>
            ))}
          </div>
        </section>

        {/* Risk Analysis */}
        <section className="pb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Shield className="w-5 h-5 mr-2 text-orange-600" />
            Risk Analysis
          </h3>
          <div className="space-y-4">
            {risks.map((risk, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${
                    risk.level === 'High' ? 'bg-red-100 text-red-600' :
                    risk.level === 'Medium' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-green-100 text-green-600'
                  }`}>
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold text-gray-900">{risk.type}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        risk.level === 'High' ? 'text-red-600 bg-red-50' :
                        risk.level === 'Medium' ? 'text-yellow-600 bg-yellow-50' :
                        'text-green-600 bg-green-50'
                      }`}>
                        {risk.level}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{risk.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Portfolio;
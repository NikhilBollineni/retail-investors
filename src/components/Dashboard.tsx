import React from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, Eye, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import StockCard from './StockCard';
import NewsCard from './NewsCard';

const Dashboard = () => {
  const marketStats = [
    { label: 'SENSEX', value: '73,648.62', change: '+234.12', changePercent: '+0.32%', trend: 'up' },
    { label: 'NIFTY 50', value: '22,326.90', change: '+67.85', changePercent: '+0.30%', trend: 'up' },
    { label: 'BANK NIFTY', value: '48,157.25', change: '-89.40', changePercent: '-0.19%', trend: 'down' },
  ];

  const watchlistStocks = [
    { symbol: 'RELIANCE', price: 2847.35, change: +12.45, changePercent: 0.44, volume: '1.2M' },
    { symbol: 'TCS', price: 3956.80, change: -23.15, changePercent: -0.58, volume: '890K' },
    { symbol: 'HDFCBANK', price: 1642.25, change: +8.90, changePercent: 0.55, volume: '2.1M' },
    { symbol: 'INFY', price: 1789.60, change: -15.30, changePercent: -0.85, volume: '1.5M' },
  ];

  const topNews = [
    {
      title: 'SEBI approves new trading rules for retail investors',
      summary: 'SEBI has approved new trading rules for retail investors, providing enhanced protection and reduced risks in margin trading.',
      impact: 'positive',
      time: '2 hours ago',
      category: 'Regulatory'
    },
    {
      title: 'IT sector sees strong Q3 earnings',
      summary: 'IT companies reported strong Q3 earnings. TCS and Infosys shares may see upward momentum.',
      impact: 'positive',
      time: '4 hours ago',
      category: 'Earnings'
    },
    {
      title: 'Banking stocks under pressure due to NPA concerns',
      summary: 'Banking stocks decline as investors worry about rising NPA levels and stricter RBI regulations.',
      impact: 'negative',
      time: '6 hours ago',
      category: 'Sector Update'
    }
  ];

  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      <div className="max-w-7xl mx-auto p-4 space-y-6">
        
        {/* Market Overview */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Eye className="w-5 h-5 mr-2 text-blue-600" />
            Market Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {marketStats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`flex items-center space-x-1 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  </div>
                </div>
                <div className="flex items-center space-x-2 mt-2">
                  <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change}
                  </span>
                  <span className={`text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    ({stat.changePercent})
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Watchlist */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
            Your Watchlist
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {watchlistStocks.map((stock) => (
              <StockCard key={stock.symbol} stock={stock} />
            ))}
          </div>
        </section>

        {/* Smart News Feed */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-orange-600" />
            Smart News Feed
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {topNews.map((news, index) => (
              <NewsCard key={index} news={news} />
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="pb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { title: 'Portfolio Health', desc: 'Check risks', color: 'bg-blue-500', icon: TrendingUp },
              { title: 'Tax Calculator', desc: 'LTCG/STCG', color: 'bg-purple-500', icon: TrendingDown },
              { title: 'Sector Analysis', desc: 'Hot sectors', color: 'bg-green-500', icon: TrendingUp },
              { title: 'Ask AI', desc: 'Stock queries', color: 'bg-orange-500', icon: AlertTriangle },
            ].map((action) => {
              const Icon = action.icon;
              return (
                <div key={action.title} className={`${action.color} rounded-xl p-4 text-white cursor-pointer hover:opacity-90 transition-opacity`}>
                  <Icon className="w-6 h-6 mb-2" />
                  <h3 className="font-semibold text-sm">{action.title}</h3>
                  <p className="text-xs opacity-90">{action.desc}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
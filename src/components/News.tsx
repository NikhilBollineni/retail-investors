import React, { useState } from 'react';
import { Filter, Clock, TrendingUp, TrendingDown, AlertTriangle, Building2, Gavel } from 'lucide-react';
import NewsCard from './NewsCard';

const News = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All News', icon: AlertTriangle },
    { id: 'earnings', label: 'Earnings', icon: TrendingUp },
    { id: 'regulatory', label: 'Regulatory', icon: Gavel },
    { id: 'sector', label: 'Sector', icon: Building2 },
  ];

  const news = [
    {
      title: 'SEBI approves new trading rules for retail investors',
      summary: 'SEBI has approved new trading rules for retail investors, providing enhanced protection and reduced risks in margin trading.',
      impact: 'positive' as const,
      time: '2 hours ago',
      category: 'Regulatory',
      stocks: ['NIFTY', 'SENSEX']
    },
    {
      title: 'Reliance Industries Q3 results beat estimates',
      summary: 'Reliance Q3 earnings exceeded expectations. Petrochemical business performed well. Stock price may see upward movement.',
      impact: 'positive' as const,
      time: '3 hours ago',
      category: 'Earnings',
      stocks: ['RELIANCE']
    },
    {
      title: 'IT sector sees strong Q3 earnings across major companies',
      summary: 'IT companies reported excellent Q3 earnings. TCS, Infosys, and HCL Tech all delivered strong results, benefiting from dollar strength.',
      impact: 'positive' as const,
      time: '4 hours ago',
      category: 'Earnings',
      stocks: ['TCS', 'INFY', 'HCLTECH']
    },
    {
      title: 'Banking stocks under pressure due to NPA concerns',
      summary: 'Banking stocks continue to decline. Investors are concerned about NPA levels and stricter RBI regulations. Exercise caution when investing.',
      impact: 'negative' as const,
      time: '5 hours ago',
      category: 'Sector Update',
      stocks: ['HDFCBANK', 'ICICIBANK', 'SBIN']
    },
    {
      title: 'Auto sector rally continues on festive demand',
      summary: 'Auto sector rally continues with increased vehicle demand during festive season. Maruti and Tata Motors shares remain strong.',
      impact: 'positive' as const,
      time: '6 hours ago',
      category: 'Sector Update',
      stocks: ['MARUTI', 'TATAMOTORS', 'M&M']
    },
    {
      title: 'RBI monetary policy decision awaited',
      summary: 'RBI monetary policy decision awaited. Interest rate changes may impact banking and real estate sectors significantly.',
      impact: 'neutral' as const,
      time: '8 hours ago',
      category: 'Regulatory',
      stocks: ['NIFTY', 'BANKNIFTY']
    },
    {
      title: 'Pharma stocks gain on export order wins',
      summary: 'Pharma companies secured major export orders. Dr Reddy\'s and Cipla shares rose on strong US market demand.',
      impact: 'positive' as const,
      time: '10 hours ago',
      category: 'Sector Update',
      stocks: ['DRREDDY', 'CIPLA', 'SUNPHARMA']
    },
  ];

  const filteredNews = activeFilter === 'all' 
    ? news 
    : news.filter(item => 
        item.category.toLowerCase().includes(activeFilter) ||
        (activeFilter === 'earnings' && item.category === 'Earnings') ||
        (activeFilter === 'regulatory' && item.category === 'Regulatory') ||
        (activeFilter === 'sector' && item.category === 'Sector Update')
      );

  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      <div className="max-w-7xl mx-auto p-4 space-y-6">
        
        {/* Header */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-orange-600" />
              Smart News Feed
            </h2>
            <button className="flex items-center space-x-2 text-sm text-gray-600 bg-white px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="flex space-x-2 overflow-x-auto pb-2 mb-6">
            {filters.map((filter) => {
              const Icon = filter.icon;
              return (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors ${
                    activeFilter === filter.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{filter.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Market Impact Summary */}
        <section>
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
            <h3 className="font-semibold text-gray-900 mb-2">Today's Market Impact</h3>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                  <span className="font-semibold text-green-600">Positive</span>
                </div>
                <p className="text-gray-600">4 news items</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
                  <span className="font-semibold text-red-600">Negative</span>
                </div>
                <p className="text-gray-600">1 news item</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Clock className="w-4 h-4 text-gray-600 mr-1" />
                  <span className="font-semibold text-gray-600">Neutral</span>
                </div>
                <p className="text-gray-600">2 news items</p>
              </div>
            </div>
          </div>
        </section>

        {/* News Feed */}
        <section className="pb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.length > 0 ? (
              filteredNews.map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1 min-h-0">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          item.impact === 'positive' ? 'text-green-600 bg-green-50' :
                          item.impact === 'negative' ? 'text-red-600 bg-red-50' :
                          'text-gray-600 bg-gray-50'
                        }`}>
                          {item.category}
                        </span>
                        <div className="flex items-center text-xs text-gray-500">
                          <Clock className="w-3 h-3 mr-1" />
                          {item.time}
                        </div>
                      </div>
                      {item.stocks && (
                          <div className="flex items-center space-x-1">
                            {item.stocks.slice(0, 3).map(stock => (
                              <span key={stock} className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded">
                                {stock}
                              </span>
                            ))}
                            {item.stocks.length > 3 && (
                              <span className="text-xs text-gray-500">+{item.stocks.length - 3}</span>
                            )}
                          </div>
                      )}
                      <h3 className="font-semibold text-gray-900 text-base mb-3 leading-6 line-clamp-2">{item.title}</h3>
                      <p className="text-sm text-gray-600 leading-6 line-clamp-3">{item.summary}</p>
                    </div>
                    <div className={`ml-4 p-2 rounded-lg flex-shrink-0 ${
                      item.impact === 'positive' ? 'text-green-600 bg-green-50' :
                      item.impact === 'negative' ? 'text-red-600 bg-red-50' :
                      'text-gray-600 bg-gray-50'
                    }`}>
                      {item.impact === 'positive' ? <TrendingUp className="w-4 h-4" /> :
                       item.impact === 'negative' ? <TrendingDown className="w-4 h-4" /> :
                       <AlertTriangle className="w-4 h-4" />}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-8">
                <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No news found for the selected filter.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default News;
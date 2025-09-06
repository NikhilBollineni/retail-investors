import React, { useState } from 'react';
import { BarChart3, TrendingUp, TrendingDown, Info } from 'lucide-react';

const SectorHeatmap = () => {
  const [selectedSector, setSelectedSector] = useState<string | null>(null);

  const sectors = [
    {
      name: 'IT Services',
      code: 'IT',
      performance: 2.85,
      marketCap: '12.5L Cr',
      companies: ['TCS', 'INFY', 'HCLTECH', 'WIPRO'],
      drivers: ['Strong Q3 earnings', 'Dollar strength', 'AI adoption'],
      size: 'large'
    },
    {
      name: 'Banking',
      code: 'BANK',
      performance: -1.24,
      marketCap: '8.9L Cr',
      companies: ['HDFCBANK', 'ICICIBANK', 'SBIN'],
      drivers: ['NPA concerns', 'Credit growth slowdown'],
      size: 'large'
    },
    {
      name: 'Energy & Oil',
      code: 'ENERGY',
      performance: 1.67,
      marketCap: '6.2L Cr',
      companies: ['RELIANCE', 'ONGC', 'IOC'],
      drivers: ['Crude oil prices up', 'Refining margins'],
      size: 'large'
    },
    {
      name: 'FMCG',
      code: 'FMCG',
      performance: 0.94,
      marketCap: '4.8L Cr',
      companies: ['HINDUNILVR', 'ITC', 'NESTLEIND'],
      drivers: ['Rural demand pickup', 'Festive season'],
      size: 'medium'
    },
    {
      name: 'Automobile',
      code: 'AUTO',
      performance: 3.21,
      marketCap: '3.7L Cr',
      companies: ['MARUTI', 'TATAMOTORS', 'M&M'],
      drivers: ['Festive demand surge', 'EV adoption'],
      size: 'medium'
    },
    {
      name: 'Pharma',
      code: 'PHARMA',
      performance: 2.15,
      marketCap: '2.9L Cr',
      companies: ['SUNPHARMA', 'DRREDDY', 'CIPLA'],
      drivers: ['US FDA approvals', 'Export orders'],
      size: 'medium'
    },
    {
      name: 'Real Estate',
      code: 'REALTY',
      performance: -0.67,
      marketCap: '1.8L Cr',
      companies: ['DLF', 'GODREJPROP', 'OBEROIRLTY'],
      drivers: ['Interest rate concerns', 'Policy changes'],
      size: 'small'
    },
    {
      name: 'Metals',
      code: 'METAL',
      performance: 1.43,
      marketCap: '2.1L Cr',
      companies: ['TATASTEEL', 'HINDALCO', 'JSW'],
      drivers: ['China demand', 'Infrastructure push'],
      size: 'small'
    },
    {
      name: 'Consumer Durables',
      code: 'DURABLE',
      performance: 0.78,
      marketCap: '1.2L Cr',
      companies: ['BAJAJFINSV', 'WHIRLPOOL', 'DIXON'],
      drivers: ['Festive sales', 'Rural recovery'],
      size: 'small'
    }
  ];

  const getSectorColor = (performance: number) => {
    if (performance > 2) return 'bg-green-500';
    if (performance > 1) return 'bg-green-400';
    if (performance > 0) return 'bg-green-300';
    if (performance > -1) return 'bg-red-300';
    if (performance > -2) return 'bg-red-400';
    return 'bg-red-500';
  };

  const getSectorSize = (size: string) => {
    switch (size) {
      case 'large': return 'col-span-2 row-span-2 p-6';
      case 'medium': return 'col-span-2 row-span-1 p-4';
      case 'small': return 'col-span-1 row-span-1 p-3';
      default: return 'col-span-1 row-span-1 p-3';
    }
  };

  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      <div className="max-w-7xl mx-auto p-4 space-y-6">
        
        {/* Header */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-purple-600" />
              Sector Heatmap
            </h2>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span>Strong (+2%+)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-300 rounded"></div>
                <span>Positive</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-red-300 rounded"></div>
                <span>Negative</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-red-500 rounded"></div>
                <span>Weak (-2%+)</span>
              </div>
            </div>
          </div>
        </section>

        {/* Market Summary */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Sectors Up</p>
                  <p className="text-2xl font-bold text-green-600">6</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Sectors Down</p>
                  <p className="text-2xl font-bold text-red-600">2</p>
                </div>
                <TrendingDown className="w-8 h-8 text-red-600" />
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div>
                <p className="text-sm text-gray-600">Best Performer</p>
                <p className="text-xl font-bold text-gray-900">Auto (+3.21%)</p>
                <p className="text-xs text-gray-500">Festive demand surge</p>
              </div>
            </div>
          </div>
        </section>

        {/* Heatmap Grid */}
        <section>
          <div className="grid grid-cols-4 gap-3 mb-6" style={{ gridAutoRows: 'minmax(100px, auto)' }}>
            {sectors.map((sector) => (
              <div
                key={sector.code}
                onClick={() => setSelectedSector(sector.code === selectedSector ? null : sector.code)}
                className={`
                  ${getSectorColor(sector.performance)} 
                  ${getSectorSize(sector.size)}
                  rounded-xl cursor-pointer transition-all duration-200 
                  hover:scale-105 hover:shadow-lg text-white relative overflow-hidden
                  ${selectedSector === sector.code ? 'ring-4 ring-blue-300 ring-opacity-50' : ''}
                `}
              >
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-lg leading-tight">{sector.name}</h3>
                      <p className="text-sm opacity-90">{sector.marketCap}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-xl">
                        {sector.performance > 0 ? '+' : ''}{sector.performance}%
                      </p>
                    </div>
                  </div>
                  
                  {sector.size !== 'small' && (
                    <div className="mt-3">
                      <div className="flex flex-wrap gap-1 mb-2">
                        {sector.companies.slice(0, 3).map((company) => (
                          <span key={company} className="bg-white bg-opacity-20 px-2 py-1 rounded text-xs">
                            {company}
                          </span>
                        ))}
                        {sector.companies.length > 3 && (
                          <span className="bg-white bg-opacity-20 px-2 py-1 rounded text-xs">
                            +{sector.companies.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Performance indicator */}
                <div className="absolute top-2 right-2">
                  {sector.performance > 0 ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sector Details */}
        {selectedSector && (
          <section>
            {(() => {
              const sector = sectors.find(s => s.code === selectedSector);
              if (!sector) return null;
              
              return (
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{sector.name} Sector</h3>
                      <p className="text-gray-600">Market Cap: {sector.marketCap}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-2xl font-bold ${sector.performance > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {sector.performance > 0 ? '+' : ''}{sector.performance}%
                      </p>
                      <p className="text-sm text-gray-500">Today's Performance</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <Info className="w-4 h-4 mr-2" />
                        Key Drivers
                      </h4>
                      <ul className="space-y-2">
                        {sector.drivers.map((driver, index) => (
                          <li key={index} className="flex items-start">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-700">{driver}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Top Companies</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {sector.companies.map((company) => (
                          <div key={company} className="bg-gray-50 px-3 py-2 rounded-lg text-center">
                            <span className="font-medium text-gray-900">{company}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </section>
        )}

        <div className="pb-6"></div>
      </div>
    </div>
  );
};

export default SectorHeatmap;
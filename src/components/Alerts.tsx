import React, { useState } from 'react';
import { Bell, Plus, TrendingUp, Clock, AlertCircle, Edit, Trash2 } from 'lucide-react';

const Alerts = () => {
  const [showAddAlert, setShowAddAlert] = useState(false);

  const activeAlerts = [
    {
      id: 1,
      type: 'price',
      stock: 'RELIANCE',
      condition: 'above',
      value: 2900,
      currentPrice: 2847.35,
      status: 'active',
      created: '2024-01-15',
      triggered: false
    },
    {
      id: 2,
      type: 'price',
      stock: 'TCS',
      condition: 'below',
      value: 3900,
      currentPrice: 3956.80,
      status: 'active',
      created: '2024-01-14',
      triggered: false
    },
    {
      id: 3,
      type: 'event',
      stock: 'HDFCBANK',
      condition: 'earnings_release',
      value: null,
      currentPrice: 1642.25,
      status: 'active',
      created: '2024-01-13',
      triggered: false
    }
  ];

  const recentTriggers = [
    {
      id: 4,
      type: 'price',
      stock: 'INFY',
      condition: 'above',
      value: 1750,
      triggeredPrice: 1789.60,
      status: 'triggered',
      triggeredAt: '2024-01-16 10:30 AM',
      message: 'INFY crossed above ₹1,750. Current price: ₹1,789.60 (+2.3%)'
    },
    {
      id: 5,
      type: 'event',
      stock: 'RELIANCE',
      condition: 'dividend_announced',
      value: null,
      status: 'triggered',
      triggeredAt: '2024-01-15 4:45 PM',
      message: 'Reliance announced dividend of ₹8 per share. Ex-date: March 15, 2024'
    },
    {
      id: 6,
      type: 'regulatory',
      stock: 'MULTIPLE',
      condition: 'sebi_action',
      value: null,
      status: 'triggered',
      triggeredAt: '2024-01-14 11:20 AM',
      message: 'SEBI issued new guidelines for F&O trading affecting retail investors'
    }
  ];

  const alertTypes = [
    { id: 'price_above', label: 'Price Above', icon: TrendingUp },
    { id: 'price_below', label: 'Price Below', icon: TrendingUp },
    { id: 'earnings', label: 'Earnings Release', icon: Clock },
    { id: 'dividend', label: 'Dividend News', icon: AlertCircle },
    { id: 'regulatory', label: 'SEBI Actions', icon: AlertCircle },
  ];

  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      <div className="max-w-7xl mx-auto p-4 space-y-6">
        
        {/* Header */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Bell className="w-5 h-5 mr-2 text-blue-600" />
              Smart Alerts
            </h2>
            <button 
              onClick={() => setShowAddAlert(true)}
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Alert</span>
            </button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Alerts</p>
                  <p className="text-2xl font-bold text-blue-600">{activeAlerts.length}</p>
                </div>
                <Bell className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Triggered Today</p>
                  <p className="text-2xl font-bold text-green-600">3</p>
                </div>
                <AlertCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Success Rate</p>
                  <p className="text-2xl font-bold text-purple-600">94%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
            </div>
          </div>
        </section>

        {/* Recent Triggers */}
        <section>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Triggers</h3>
          <div className="space-y-3">
            {recentTriggers.map((alert) => (
              <div key={alert.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                        Triggered
                      </span>
                      <span className="text-sm text-gray-500">{alert.triggeredAt}</span>
                    </div>
                    <p className="font-medium text-gray-900 mb-1">{alert.stock}</p>
                    <p className="text-sm text-gray-600">{alert.message}</p>
                  </div>
                  <div className="bg-green-100 p-2 rounded-lg">
                    <Bell className="w-4 h-4 text-green-600" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Active Alerts */}
        <section className="pb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Alerts</h3>
          <div className="space-y-3">
            {activeAlerts.map((alert) => (
              <div key={alert.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="font-semibold text-gray-900">{alert.stock}</h4>
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                        {alert.type === 'price' ? 'Price Alert' : 'Event Alert'}
                      </span>
                    </div>
                    
                    {alert.type === 'price' ? (
                      <div>
                        <p className="text-sm text-gray-600 mb-1">
                          Alert when price goes {alert.condition} ₹{alert.value}
                        </p>
                        <p className="text-sm">
                          Current: <span className="font-medium">₹{alert.currentPrice}</span>
                          <span className={`ml-2 ${
                            alert.condition === 'above' 
                              ? (alert.currentPrice >= alert.value ? 'text-green-600' : 'text-gray-500')
                              : (alert.currentPrice <= alert.value ? 'text-red-600' : 'text-gray-500')
                          }`}>
                            {alert.condition === 'above' 
                              ? `₹${(alert.value - alert.currentPrice).toFixed(2)} to go`
                              : `₹${(alert.currentPrice - alert.value).toFixed(2)} above target`}
                          </span>
                        </p>
                      </div>
                    ) : (
                      <p className="text-sm text-gray-600">
                        Alert on {alert.condition.replace('_', ' ')} for {alert.stock}
                      </p>
                    )}
                    
                    <p className="text-xs text-gray-500 mt-2">Created: {alert.created}</p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Add Alert Modal */}
        {showAddAlert && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 max-w-md w-full">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Add New Alert</h3>
                <button 
                  onClick={() => setShowAddAlert(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Stock Symbol</label>
                  <input 
                    type="text" 
                    placeholder="e.g., RELIANCE, TCS" 
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Alert Type</label>
                  <div className="space-y-2">
                    {alertTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <label key={type.id} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input type="radio" name="alertType" value={type.id} className="text-blue-600" />
                          <Icon className="w-4 h-4 text-gray-600" />
                          <span className="text-sm text-gray-900">{type.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  <button 
                    onClick={() => setShowAddAlert(false)}
                    className="flex-1 py-3 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button className="flex-1 py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Create Alert
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Alerts;
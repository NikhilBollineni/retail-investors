import React from 'react';
import { Clock, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

interface News {
  title: string;
  summary: string;
  impact: 'positive' | 'negative' | 'neutral';
  time: string;
  category: string;
}

interface NewsCardProps {
  news: News;
}

const NewsCard: React.FC<NewsCardProps> = ({ news }) => {
  const getImpactColor = () => {
    switch (news.impact) {
      case 'positive': return 'text-green-600 bg-green-50';
      case 'negative': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getImpactIcon = () => {
    switch (news.impact) {
      case 'positive': return <TrendingUp className="w-4 h-4" />;
      case 'negative': return <TrendingDown className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getImpactColor()}`}>
              {news.category}
            </span>
            <div className="flex items-center text-xs text-gray-500">
              <Clock className="w-3 h-3 mr-1" />
              {news.time}
            </div>
          </div>
          <h3 className="font-semibold text-gray-900 text-sm mb-2 leading-5">{news.title}</h3>
          <p className="text-sm text-gray-600 leading-5">{news.summary}</p>
        </div>
        <div className={`ml-4 p-2 rounded-lg ${getImpactColor()}`}>
          {getImpactIcon()}
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
import React, { useState } from 'react';
import { MessageCircle, Send, Bot, User, TrendingUp, Clock, Search } from 'lucide-react';

const QnA = () => {
  const [message, setMessage] = useState('');
  const [conversation, setConversation] = useState([
    {
      id: 1,
      type: 'assistant',
      message: 'Hello! I\'m your investment assistant. You can ask me about any stock, sector, or market trends. How can I help you today?',
      timestamp: new Date().toISOString()
    }
  ]);

  const quickQuestions = [
    'Why is HDFC Bank stock down today?',
    'Compare Infosys vs TCS over last 5 years',
    'Should I buy Reliance shares now?',
    'What is happening in IT sector?',
    'Best pharma stocks to invest in 2024',
    'How does dividend taxation work in India?'
  ];

  const handleSendMessage = () => {
    if (!message.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      type: 'user',
      message: message,
      timestamp: new Date().toISOString()
    };

    // Simulate AI response
    const aiResponse = {
      id: Date.now() + 1,
      type: 'assistant',
      message: getAIResponse(message),
      timestamp: new Date().toISOString()
    };

    setConversation(prev => [...prev, userMessage, aiResponse]);
    setMessage('');
  };

  const getAIResponse = (question: string) => {
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes('hdfc bank') || lowerQuestion.includes('hdfcbank')) {
      return `HDFC Bank is down 0.5% today. Main reasons:\n\n• Rising NPA concerns\n• Credit growth slowdown\n• Impact of new RBI guidelines\n\nHowever, it remains a strong bank for long-term investment. If you're doing SIP, this could be a good time to accumulate.\n\n📊 Current Price: ₹1,642 (-0.3%)\n📈 52-week high: ₹1,725\n📉 52-week low: ₹1,363`;
    }
    
    if (lowerQuestion.includes('infosys') && lowerQuestion.includes('tcs')) {
      return `TCS vs Infosys Comparison (Last 5 Years):\n\n**TCS:**\n• Returns: 85% (5-year CAGR: 13.1%)\n• Market Cap: ₹14.4L Cr\n• Dividend Yield: 3.2%\n• Stronger in Banking, Retail\n\n**Infosys:**\n• Returns: 92% (5-year CAGR: 13.9%)\n• Market Cap: ₹7.8L Cr  \n• Dividend Yield: 2.8%\n• Focus on Digital transformation\n\n**Conclusion:** Both are excellent. TCS is more stable, Infosys has higher growth potential.`;
    }

    if (lowerQuestion.includes('reliance')) {
      return `Reliance current analysis:\n\n**Positives:**\n• Strong Jio and Retail business\n• Leader in Oil-to-Chemicals\n• Heavy investment in Green energy\n\n**Concerns:**\n• Dependency on oil prices\n• High debt levels\n• Valuation appears expensive\n\n**Suggestion:** Buy gradually through SIP. Better entry below ₹2,700.`;
    }

    if (lowerQuestion.includes('it sector')) {
      return `IT Sector Current Status:\n\n**Positive Drivers:**\n• Strong Q3 earnings reported\n• Benefiting from dollar strength\n• New opportunities from AI adoption\n• Reduced US recession fears\n\n**Challenges:**\n• Attrition rates still high\n• Margin pressure continues\n• Visa restrictions in US\n\n**Top Picks:** TCS and Infosys look good. HCL Tech offers value opportunity.`;
    }

    return `That's an interesting question! I'm preparing a detailed response for you. I don't have complete information right now, but I'll be able to provide better answers soon.\n\nFor now, you can find more information on NSE/BSE official websites or Moneycontrol.\n\nDo you have any other specific questions?`;
  };

  const handleQuickQuestion = (question: string) => {
    setMessage(question);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-4">
          
          {/* Header */}
          <div className="text-center mb-6">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Investment Assistant</h2>
            </div>
            <p className="text-gray-600 text-sm">Ask anything about Indian stocks, sectors, or market trends</p>
          </div>

          {/* Quick Questions */}
          {conversation.length === 1 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                <Search className="w-4 h-4 mr-2" />
                Popular Questions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickQuestion(question)}
                    className="text-left p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all text-sm"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Conversation */}
          <div className="space-y-4 mb-6">
            {conversation.map((msg) => (
              <div key={msg.id} className={`flex items-start space-x-3 ${msg.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.type === 'user' ? 'bg-blue-600' : 'bg-gradient-to-r from-purple-500 to-blue-600'
                }`}>
                  {msg.type === 'user' ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                
                <div className={`flex-1 max-w-3xl ${msg.type === 'user' ? 'text-right' : ''}`}>
                  <div className={`inline-block p-4 rounded-2xl ${
                    msg.type === 'user' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-white border border-gray-200 text-gray-900'
                  }`}>
                    <div className="whitespace-pre-line text-sm leading-relaxed">{msg.message}</div>
                  </div>
                  <div className={`flex items-center mt-1 text-xs text-gray-500 ${msg.type === 'user' ? 'justify-end' : ''}`}>
                    <Clock className="w-3 h-3 mr-1" />
                    {new Date(msg.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 bg-white p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex space-x-3">
            <div className="flex-1 relative">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about stocks, sectors, or market trends... (e.g., Why is HDFC Bank down today?)"
                className="w-full p-4 pr-12 border border-gray-300 rounded-xl resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={2}
                style={{ minHeight: '60px' }}
              />
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!message.trim()}
              className="px-6 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          
          <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
            <span>Press Enter to send, Shift + Enter for new line</span>
            <div className="flex items-center space-x-4">
              <span>Powered by AI</span>
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QnA;
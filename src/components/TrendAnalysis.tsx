import React from 'react';
import { TrendingUp, TrendingDown, Hash, Users, Clock, ArrowUpRight } from 'lucide-react';

const TrendAnalysis: React.FC = () => {
  const trendingTopics = [
    {
      topic: '#AICreators',
      mentions: '2.4M',
      growth: '+127%',
      sentiment: 'positive',
      platforms: ['twitter', 'linkedin', 'tiktok'],
      trend: 'up'
    },
    {
      topic: 'Content Strategy',
      mentions: '1.8M',
      growth: '+89%',
      sentiment: 'positive',
      platforms: ['linkedin', 'twitter'],
      trend: 'up'
    },
    {
      topic: 'Creator Economy',
      mentions: '1.2M',
      growth: '+45%',
      sentiment: 'neutral',
      platforms: ['twitter', 'linkedin', 'instagram'],
      trend: 'up'
    },
    {
      topic: 'Social Media ROI',
      mentions: '890K',
      growth: '-12%',
      sentiment: 'negative',
      platforms: ['linkedin'],
      trend: 'down'
    },
    {
      topic: 'Influencer Marketing',
      mentions: '750K',
      growth: '+23%',
      sentiment: 'positive',
      platforms: ['instagram', 'tiktok'],
      trend: 'up'
    },
  ];

  const emergingTrends = [
    {
      topic: 'AI-Generated Art',
      velocity: 'High',
      confidence: 92,
      timeframe: '2-4 hours',
      opportunity: 'High'
    },
    {
      topic: 'Remote Work Culture',
      velocity: 'Medium',
      confidence: 85,
      timeframe: '4-8 hours',
      opportunity: 'Medium'
    },
    {
      topic: 'Sustainable Tech',
      velocity: 'Low',
      confidence: 78,
      timeframe: '8-12 hours',
      opportunity: 'Low'
    },
  ];

  const platformInsights = [
    {
      platform: 'Twitter',
      trending: 'Tech threads',
      engagement: '+15%',
      bestTime: '9-11 AM',
      color: 'bg-blue-500'
    },
    {
      platform: 'LinkedIn',
      trending: 'Professional development',
      engagement: '+8%',
      bestTime: '8-10 AM',
      color: 'bg-blue-600'
    },
    {
      platform: 'Instagram',
      trending: 'Behind-the-scenes',
      engagement: '+22%',
      bestTime: '6-8 PM',
      color: 'bg-pink-500'
    },
    {
      platform: 'TikTok',
      trending: 'Educational content',
      engagement: '+35%',
      bestTime: '7-9 PM',
      color: 'bg-black'
    },
  ];

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Trend Analysis</h1>
          <p className="text-gray-600 mt-2">Stay ahead with real-time trend intelligence and predictive analytics.</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-green-50 rounded-lg">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-green-700 font-medium">Live Data</span>
        </div>
      </div>

      {/* Trending Topics */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Trending Topics</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Topic</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Mentions</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Growth</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Sentiment</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Platforms</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {trendingTopics.map((topic, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      {topic.trend === 'up' ? (
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-500" />
                      )}
                      <span className="font-medium text-gray-900">{topic.topic}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-gray-600">{topic.mentions}</td>
                  <td className="py-4 px-4">
                    <span className={`${topic.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                      {topic.growth}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      topic.sentiment === 'positive' ? 'bg-green-100 text-green-800' :
                      topic.sentiment === 'negative' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {topic.sentiment}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex space-x-1">
                      {topic.platforms.map((platform, idx) => (
                        <div key={idx} className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                      Create Content
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Emerging Trends & Platform Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Emerging Trends */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Emerging Trends</h3>
          <div className="space-y-4">
            {emergingTrends.map((trend, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-900">{trend.topic}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    trend.opportunity === 'High' ? 'bg-green-100 text-green-800' :
                    trend.opportunity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {trend.opportunity} Opportunity
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Velocity</span>
                    <div className="font-medium">{trend.velocity}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Confidence</span>
                    <div className="font-medium">{trend.confidence}%</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Peak ETA</span>
                    <div className="font-medium">{trend.timeframe}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Platform Insights */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Platform Insights</h3>
          <div className="space-y-4">
            {platformInsights.map((insight, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${insight.color}`}></div>
                    <h4 className="font-medium text-gray-900">{insight.platform}</h4>
                  </div>
                  <div className="flex items-center space-x-1 text-green-600">
                    <ArrowUpRight className="w-4 h-4" />
                    <span className="font-medium">{insight.engagement}</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Trending</span>
                    <div className="font-medium">{insight.trending}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Best Time</span>
                    <div className="font-medium">{insight.bestTime}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendAnalysis;
import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, Eye, Heart, MessageCircle, Share, Calendar } from 'lucide-react';

const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState('7d');
  
  const overallStats = [
    { label: 'Total Reach', value: '2.4M', change: '+12.5%', trend: 'up' },
    { label: 'Engagement Rate', value: '8.7%', change: '+2.3%', trend: 'up' },
    { label: 'Content Generated', value: '1,247', change: '+45%', trend: 'up' },
    { label: 'Time Saved', value: '127h', change: '+89%', trend: 'up' },
  ];

  const platformStats = [
    { platform: 'Twitter', reach: '1.2M', engagement: '9.2%', posts: 45, color: 'bg-blue-500' },
    { platform: 'LinkedIn', reach: '850K', engagement: '12.4%', posts: 23, color: 'bg-blue-600' },
    { platform: 'Instagram', reach: '450K', engagement: '6.8%', posts: 18, color: 'bg-pink-500' },
    { platform: 'TikTok', reach: '320K', engagement: '15.2%', posts: 12, color: 'bg-black' },
  ];

  const topContent = [
    {
      title: 'AI-powered content creation tips',
      platform: 'LinkedIn',
      engagement: '12.5K',
      reach: '85K',
      date: '2 days ago',
      performance: 'Excellent'
    },
    {
      title: 'Thread: Future of creator economy',
      platform: 'Twitter',
      engagement: '8.7K',
      reach: '45K',
      date: '3 days ago',
      performance: 'Good'
    },
    {
      title: 'Behind the scenes: Content strategy',
      platform: 'Instagram',
      engagement: '5.2K',
      reach: '28K',
      date: '5 days ago',
      performance: 'Good'
    },
    {
      title: 'Quick tips for better engagement',
      platform: 'TikTok',
      engagement: '15.3K',
      reach: '120K',
      date: '1 week ago',
      performance: 'Excellent'
    },
  ];

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600 mt-2">Track your content performance and optimization insights.</p>
        </div>
        <div className="flex items-center space-x-4">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Export Report
          </button>
        </div>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {overallStats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">{stat.label}</h3>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-green-600 mt-1">{stat.change} from last period</p>
          </div>
        ))}
      </div>

      {/* Platform Performance */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Platform Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {platformStats.map((platform, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${platform.color}`}></div>
                  <h4 className="font-medium text-gray-900">{platform.platform}</h4>
                </div>
                <span className="text-sm text-gray-500">{platform.posts} posts</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Reach</span>
                  <span className="font-medium">{platform.reach}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Engagement</span>
                  <span className="font-medium">{platform.engagement}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Content Performance & Engagement Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Top Performing Content */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Performing Content</h3>
          <div className="space-y-4">
            {topContent.map((content, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1">{content.title}</h4>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>{content.platform}</span>
                      <span>•</span>
                      <span>{content.date}</span>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    content.performance === 'Excellent' ? 'bg-green-100 text-green-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {content.performance}
                  </span>
                </div>
                <div className="flex items-center space-x-6 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{content.reach}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Heart className="w-4 h-4" />
                    <span>{content.engagement}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Engagement Breakdown */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Engagement Breakdown</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Heart className="w-5 h-5 text-red-500" />
                <span className="text-gray-700">Likes</span>
              </div>
              <div className="text-right">
                <div className="font-medium text-gray-900">45.2K</div>
                <div className="text-sm text-green-600">+8.5%</div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <MessageCircle className="w-5 h-5 text-blue-500" />
                <span className="text-gray-700">Comments</span>
              </div>
              <div className="text-right">
                <div className="font-medium text-gray-900">12.8K</div>
                <div className="text-sm text-green-600">+12.3%</div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Share className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Shares</span>
              </div>
              <div className="text-right">
                <div className="font-medium text-gray-900">8.9K</div>
                <div className="text-sm text-green-600">+15.7%</div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5 text-purple-500" />
                <span className="text-gray-700">Follows</span>
              </div>
              <div className="text-right">
                <div className="font-medium text-gray-900">2.1K</div>
                <div className="text-sm text-green-600">+22.1%</div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="font-medium text-gray-900 mb-3">Best Posting Times</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Twitter</span>
                <span className="font-medium">9-11 AM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">LinkedIn</span>
                <span className="font-medium">8-10 AM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Instagram</span>
                <span className="font-medium">6-8 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">TikTok</span>
                <span className="font-medium">7-9 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
import React from 'react';
import { TrendingUp, Users, Calendar, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Total Engagement', value: '2.4M', change: '+12.5%', trend: 'up' },
    { label: 'Content Generated', value: '1,247', change: '+8.3%', trend: 'up' },
    { label: 'Platforms Connected', value: '4', change: '0%', trend: 'neutral' },
    { label: 'Avg. Performance', value: '94.2%', change: '-2.1%', trend: 'down' },
  ];

  const recentActivity = [
    { type: 'Generated', platform: 'Twitter', content: 'Thread about AI trends in 2024', time: '2 hours ago' },
    { type: 'Scheduled', platform: 'LinkedIn', content: 'Professional development post', time: '4 hours ago' },
    { type: 'Published', platform: 'Instagram', content: 'Behind-the-scenes content', time: '6 hours ago' },
    { type: 'Analyzed', platform: 'TikTok', content: 'Trend analysis for #AICreators', time: '8 hours ago' },
  ];

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, Creator!</h1>
          <p className="text-gray-600 mt-2">Here's what's happening with your content today.</p>
        </div>
        <div className="flex space-x-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Generate Content
          </button>
          <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
            View Analytics
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">{stat.label}</h3>
              <div className={`flex items-center space-x-1 text-sm ${
                stat.trend === 'up' ? 'text-green-600' : 
                stat.trend === 'down' ? 'text-red-600' : 'text-gray-500'
              }`}>
                <span>{stat.change}</span>
                {stat.trend === 'up' && <ArrowUpRight className="w-4 h-4" />}
                {stat.trend === 'down' && <ArrowDownRight className="w-4 h-4" />}
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className={`w-3 h-3 rounded-full ${
                  activity.type === 'Generated' ? 'bg-blue-500' :
                  activity.type === 'Scheduled' ? 'bg-yellow-500' :
                  activity.type === 'Published' ? 'bg-green-500' : 'bg-purple-500'
                }`} />
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-gray-900">{activity.type}</span>
                    <span className="text-sm text-gray-500">on {activity.platform}</span>
                  </div>
                  <p className="text-sm text-gray-600">{activity.content}</p>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center space-x-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <span className="text-blue-700 font-medium">Analyze Trends</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
              <Users className="w-5 h-5 text-purple-600" />
              <span className="text-purple-700 font-medium">Train Voice</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
              <Calendar className="w-5 h-5 text-green-600" />
              <span className="text-green-700 font-medium">Schedule Posts</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
              <Target className="w-5 h-5 text-orange-600" />
              <span className="text-orange-700 font-medium">Optimize Content</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
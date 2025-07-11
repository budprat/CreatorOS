import React, { useState } from 'react';
import { Calendar, Clock, Plus, Edit, Trash2, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';

const Scheduler: React.FC = () => {
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  
  const scheduledPosts = [
    {
      id: 1,
      title: 'AI trends in content creation',
      content: 'The future of content creation is here! AI tools are revolutionizing how we create, optimize, and distribute content across platforms...',
      platform: 'linkedin',
      scheduledTime: '2024-01-15T09:00:00',
      status: 'scheduled',
      engagement: { predicted: '8.5K', confidence: '92%' }
    },
    {
      id: 2,
      title: 'Thread: Creator economy insights',
      content: '1/ The creator economy is evolving rapidly. Here are 5 key trends every creator should know about...',
      platform: 'twitter',
      scheduledTime: '2024-01-15T14:30:00',
      status: 'scheduled',
      engagement: { predicted: '2.1K', confidence: '87%' }
    },
    {
      id: 3,
      title: 'Behind the scenes content',
      content: 'Taking you behind the scenes of our content creation process. From ideation to publication...',
      platform: 'instagram',
      scheduledTime: '2024-01-15T19:00:00',
      status: 'scheduled',
      engagement: { predicted: '3.8K', confidence: '78%' }
    },
    {
      id: 4,
      title: 'Quick tips for better engagement',
      content: 'Want to boost your engagement? Here are 3 simple strategies that work every time...',
      platform: 'tiktok',
      scheduledTime: '2024-01-16T10:15:00',
      status: 'draft',
      engagement: { predicted: '12.2K', confidence: '94%' }
    },
  ];

  const platforms = {
    twitter: { name: 'Twitter', icon: Twitter, color: 'bg-blue-500' },
    linkedin: { name: 'LinkedIn', icon: Linkedin, color: 'bg-blue-600' },
    instagram: { name: 'Instagram', icon: Instagram, color: 'bg-pink-500' },
    tiktok: { name: 'TikTok', icon: Youtube, color: 'bg-black' },
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'published': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Content Scheduler</h1>
          <p className="text-gray-600 mt-2">Plan, schedule, and manage your content across all platforms.</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex rounded-lg border border-gray-300 overflow-hidden">
            <button
              onClick={() => setViewMode('calendar')}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                viewMode === 'calendar' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              Calendar
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                viewMode === 'list' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              List
            </button>
          </div>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Schedule Post</span>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Scheduled Posts</h3>
            <Calendar className="w-5 h-5 text-blue-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">24</p>
          <p className="text-sm text-green-600 mt-1">+6 this week</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Draft Posts</h3>
            <Edit className="w-5 h-5 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">12</p>
          <p className="text-sm text-blue-600 mt-1">Ready to schedule</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Published Today</h3>
            <Clock className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">3</p>
          <p className="text-sm text-green-600 mt-1">All successful</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Time Saved</h3>
            <Clock className="w-5 h-5 text-purple-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">8.5h</p>
          <p className="text-sm text-purple-600 mt-1">This week</p>
        </div>
      </div>

      {/* Scheduled Posts */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Upcoming Posts</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {scheduledPosts.map((post) => {
              const platform = platforms[post.platform as keyof typeof platforms];
              const PlatformIcon = platform.icon;
              
              return (
                <div key={post.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-lg ${platform.color} flex items-center justify-center`}>
                        <PlatformIcon className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{post.title}</h4>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>{platform.name}</span>
                          <span>•</span>
                          <span>{formatDate(post.scheduledTime)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>
                        {post.status}
                      </span>
                      <button className="p-1 text-gray-400 hover:text-gray-600">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-red-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 text-sm mb-3 line-clamp-2">{post.content}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>Predicted engagement: {post.engagement.predicted}</span>
                      <span>•</span>
                      <span>Confidence: {post.engagement.confidence}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        Edit
                      </button>
                      <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                        Publish Now
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Optimal Posting Times */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Optimal Posting Times</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(platforms).map(([key, platform]) => {
            const PlatformIcon = platform.icon;
            const optimalTimes = {
              twitter: ['9:00 AM', '1:00 PM', '5:00 PM'],
              linkedin: ['8:00 AM', '12:00 PM', '6:00 PM'],
              instagram: ['11:00 AM', '2:00 PM', '7:00 PM'],
              tiktok: ['6:00 AM', '10:00 AM', '9:00 PM']
            };
            
            return (
              <div key={key} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <div className={`w-6 h-6 rounded-full ${platform.color} flex items-center justify-center`}>
                    <PlatformIcon className="w-3 h-3 text-white" />
                  </div>
                  <span className="font-medium text-gray-900">{platform.name}</span>
                </div>
                <div className="space-y-2">
                  {optimalTimes[key as keyof typeof optimalTimes].map((time, index) => (
                    <div key={index} className="text-sm text-gray-600">
                      {time}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Scheduler;
import React, { useState } from 'react';
import { 
  Archive, 
  Search, 
  Filter, 
  Plus, 
  Star, 
  Copy, 
  Edit, 
  Trash2, 
  Eye, 
  Heart, 
  MessageCircle, 
  Share, 
  Calendar,
  Tag,
  Folder,
  Grid,
  List,
  SortAsc,
  Download,
  Upload,
  BookOpen,
  Sparkles,
  TrendingUp,
  Users,
  Clock,
  Twitter,
  Linkedin,
  Instagram,
  Youtube
} from 'lucide-react';

const ContentLibrary: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedFolder, setSelectedFolder] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const platforms = {
    twitter: { name: 'Twitter', icon: Twitter, color: 'bg-blue-500' },
    linkedin: { name: 'LinkedIn', icon: Linkedin, color: 'bg-blue-600' },
    instagram: { name: 'Instagram', icon: Instagram, color: 'bg-pink-500' },
    tiktok: { name: 'TikTok', icon: Youtube, color: 'bg-black' },
  };

  const categories = [
    { id: 'all', name: 'All Content', count: 247 },
    { id: 'posts', name: 'Social Posts', count: 156 },
    { id: 'threads', name: 'Threads', count: 43 },
    { id: 'captions', name: 'Captions', count: 28 },
    { id: 'stories', name: 'Stories', count: 12 },
    { id: 'scripts', name: 'Video Scripts', count: 8 },
  ];

  const folders = [
    { id: 'all', name: 'All Folders', count: 247 },
    { id: 'high-performers', name: 'High Performers', count: 34, color: 'text-green-600' },
    { id: 'templates', name: 'Templates', count: 28, color: 'text-blue-600' },
    { id: 'seasonal', name: 'Seasonal Content', count: 19, color: 'text-orange-600' },
    { id: 'evergreen', name: 'Evergreen', count: 45, color: 'text-purple-600' },
    { id: 'trending', name: 'Trending Topics', count: 23, color: 'text-red-600' },
    { id: 'personal-brand', name: 'Personal Brand', count: 31, color: 'text-indigo-600' },
  ];

  const contentItems = [
    {
      id: 1,
      title: 'AI-powered content creation tips',
      content: 'The future of content creation is here! AI tools are revolutionizing how we create, optimize, and distribute content across platforms...',
      type: 'post',
      platform: 'linkedin',
      folder: 'high-performers',
      tags: ['AI', 'Content Creation', 'Marketing', 'Technology'],
      performance: {
        views: 85000,
        likes: 2400,
        comments: 156,
        shares: 89,
        engagement: 12.5
      },
      createdAt: '2024-01-10T09:00:00',
      lastUsed: '2024-01-12T14:30:00',
      isFavorite: true,
      status: 'published'
    },
    {
      id: 2,
      title: 'Thread: Future of creator economy',
      content: '1/ The creator economy is evolving rapidly. Here are 5 key trends every creator should know about in 2024...',
      type: 'thread',
      platform: 'twitter',
      folder: 'trending',
      tags: ['Creator Economy', 'Trends', 'Business', 'Social Media'],
      performance: {
        views: 45000,
        likes: 1200,
        comments: 89,
        shares: 234,
        engagement: 9.2
      },
      createdAt: '2024-01-08T14:30:00',
      lastUsed: '2024-01-11T10:15:00',
      isFavorite: false,
      status: 'published'
    },
    {
      id: 3,
      title: 'Behind the scenes content template',
      content: 'Taking you behind the scenes of our content creation process. From ideation to publication, here\'s how we create engaging content...',
      type: 'caption',
      platform: 'instagram',
      folder: 'templates',
      tags: ['Behind the Scenes', 'Process', 'Template', 'Engagement'],
      performance: {
        views: 28000,
        likes: 890,
        comments: 45,
        shares: 23,
        engagement: 6.8
      },
      createdAt: '2024-01-05T19:00:00',
      lastUsed: '2024-01-09T16:45:00',
      isFavorite: true,
      status: 'template'
    },
    {
      id: 4,
      title: 'Quick productivity tips video script',
      content: 'Hook: Want to boost your productivity by 50%? Here are 3 simple strategies that work every time...',
      type: 'script',
      platform: 'tiktok',
      folder: 'evergreen',
      tags: ['Productivity', 'Tips', 'Video', 'Education'],
      performance: {
        views: 120000,
        likes: 5600,
        comments: 234,
        shares: 456,
        engagement: 15.2
      },
      createdAt: '2024-01-03T10:15:00',
      lastUsed: '2024-01-07T20:30:00',
      isFavorite: true,
      status: 'published'
    },
    {
      id: 5,
      title: 'Personal branding strategy post',
      content: 'Your personal brand is your most valuable asset. Here\'s how to build one that stands out in a crowded market...',
      type: 'post',
      platform: 'linkedin',
      folder: 'personal-brand',
      tags: ['Personal Branding', 'Strategy', 'Career', 'Professional'],
      performance: {
        views: 62000,
        likes: 1800,
        comments: 92,
        shares: 67,
        engagement: 8.9
      },
      createdAt: '2024-01-01T08:00:00',
      lastUsed: null,
      isFavorite: false,
      status: 'draft'
    },
    {
      id: 6,
      title: 'Holiday marketing campaign template',
      content: 'The holiday season is approaching! Here\'s your complete guide to creating campaigns that convert...',
      type: 'post',
      platform: 'twitter',
      folder: 'seasonal',
      tags: ['Holiday Marketing', 'Campaign', 'Template', 'Sales'],
      performance: {
        views: 34000,
        likes: 980,
        comments: 56,
        shares: 123,
        engagement: 7.4
      },
      createdAt: '2023-12-15T12:00:00',
      lastUsed: '2023-12-20T09:30:00',
      isFavorite: false,
      status: 'archived'
    },
  ];

  const filteredContent = contentItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.type === selectedCategory;
    const matchesFolder = selectedFolder === 'all' || item.folder === selectedFolder;
    const matchesSearch = searchQuery === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesFolder && matchesSearch;
  });

  const sortedContent = [...filteredContent].sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'performance':
        return b.performance.engagement - a.performance.engagement;
      case 'views':
        return b.performance.views - a.performance.views;
      case 'alphabetical':
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'template': return 'bg-blue-100 text-blue-800';
      case 'archived': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const toggleItemSelection = (itemId: number) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Content Library</h1>
          <p className="text-gray-600 mt-2">Your personal vault of creative assets. Save, organize, and reuse your best-performing content.</p>
        </div>
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Upload className="w-4 h-4" />
            <span>Import</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />
            <span>Add Content</span>
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Total Items</h3>
            <Archive className="w-5 h-5 text-blue-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">247</p>
          <p className="text-sm text-green-600 mt-1">+12 this week</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">High Performers</h3>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">34</p>
          <p className="text-sm text-blue-600 mt-1">10%+ engagement</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Templates</h3>
            <BookOpen className="w-5 h-5 text-purple-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">28</p>
          <p className="text-sm text-purple-600 mt-1">Ready to use</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Avg. Performance</h3>
            <Users className="w-5 h-5 text-orange-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">9.2%</p>
          <p className="text-sm text-green-600 mt-1">+1.8% vs last month</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search content, tags, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="recent">Most Recent</option>
                <option value="performance">Best Performance</option>
                <option value="views">Most Views</option>
                <option value="alphabetical">Alphabetical</option>
              </select>
            </div>

            <div className="flex rounded-lg border border-gray-300 overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-2 text-sm transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-2 text-sm transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category and Folder Filters */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Content Type</h4>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-blue-100 text-blue-800 border border-blue-300'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Folders</h4>
            <div className="flex flex-wrap gap-2">
              {folders.map((folder) => (
                <button
                  key={folder.id}
                  onClick={() => setSelectedFolder(folder.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedFolder === folder.id
                      ? 'bg-blue-100 text-blue-800 border border-blue-300'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span className={folder.color || 'text-gray-700'}>
                    {folder.name} ({folder.count})
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedItems.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-blue-800 font-medium">
              {selectedItems.length} item{selectedItems.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                Move to Folder
              </button>
              <button className="px-3 py-2 border border-blue-300 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-sm">
                Add Tags
              </button>
              <button className="px-3 py-2 border border-blue-300 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-sm">
                Export
              </button>
              <button className="px-3 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors text-sm">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Content Grid/List */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-6">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedContent.map((item) => {
                const platform = platforms[item.platform as keyof typeof platforms];
                const PlatformIcon = platform.icon;
                
                return (
                  <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={selectedItems.includes(item.id)}
                          onChange={() => toggleItemSelection(item.id)}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div className={`w-6 h-6 rounded-full ${platform.color} flex items-center justify-center`}>
                          <PlatformIcon className="w-3 h-3 text-white" />
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {item.isFavorite && <Star className="w-4 h-4 text-yellow-500 fill-current" />}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                          {item.status}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">{item.title}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-3">{item.content}</p>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                          {tag}
                        </span>
                      ))}
                      {item.tags.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                          +{item.tags.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-3 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Eye className="w-4 h-4" />
                        <span>{formatNumber(item.performance.views)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Heart className="w-4 h-4" />
                        <span>{formatNumber(item.performance.likes)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageCircle className="w-4 h-4" />
                        <span>{formatNumber(item.performance.comments)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="w-4 h-4" />
                        <span>{item.performance.engagement}%</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                      <span>Created {formatDate(item.createdAt)}</span>
                      {item.lastUsed && <span>Used {formatDate(item.lastUsed)}</span>}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-gray-400 hover:text-green-600 transition-colors">
                          <Copy className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-gray-400 hover:text-purple-600 transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        Use Template
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-4">
              {sortedContent.map((item) => {
                const platform = platforms[item.platform as keyof typeof platforms];
                const PlatformIcon = platform.icon;
                
                return (
                  <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(item.id)}
                        onChange={() => toggleItemSelection(item.id)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      
                      <div className={`w-8 h-8 rounded-full ${platform.color} flex items-center justify-center flex-shrink-0`}>
                        <PlatformIcon className="w-4 h-4 text-white" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-3 mb-1">
                          <h3 className="font-medium text-gray-900 truncate">{item.title}</h3>
                          {item.isFavorite && <Star className="w-4 h-4 text-yellow-500 fill-current flex-shrink-0" />}
                          <span className={`px-2 py-1 rounded-full text-xs font-medium flex-shrink-0 ${getStatusColor(item.status)}`}>
                            {item.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-2 mb-2">{item.content}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>Created {formatDate(item.createdAt)}</span>
                          {item.lastUsed && <span>Used {formatDate(item.lastUsed)}</span>}
                          <div className="flex items-center space-x-3">
                            <span className="flex items-center space-x-1">
                              <Eye className="w-3 h-3" />
                              <span>{formatNumber(item.performance.views)}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <TrendingUp className="w-3 h-3" />
                              <span>{item.performance.engagement}%</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 flex-shrink-0">
                        <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-green-600 transition-colors">
                          <Copy className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-purple-600 transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                          Use
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {sortedContent.length === 0 && (
            <div className="text-center py-12">
              <Archive className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">No content found</p>
              <p className="text-sm text-gray-500">Try adjusting your filters or search terms</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContentLibrary;
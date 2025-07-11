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
  Youtube,
  MoreHorizontal,
  ChevronDown,
  Zap,
  Target,
  Bookmark,
  RefreshCw,
  Send,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Layers,
  PieChart,
  BarChart3,
  Activity,
  Flame,
  Crown,
  Award
} from 'lucide-react';

const ContentLibrary: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedFolder, setSelectedFolder] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [showQuickActions, setShowQuickActions] = useState<number | null>(null);

  const platforms = {
    twitter: { name: 'Twitter', icon: Twitter, color: 'bg-blue-500', textColor: 'text-blue-600' },
    linkedin: { name: 'LinkedIn', icon: Linkedin, color: 'bg-blue-600', textColor: 'text-blue-700' },
    instagram: { name: 'Instagram', icon: Instagram, color: 'bg-pink-500', textColor: 'text-pink-600' },
    tiktok: { name: 'TikTok', icon: Youtube, color: 'bg-black', textColor: 'text-gray-900' },
  };

  const categories = [
    { id: 'all', name: 'All Content', count: 247, icon: Layers },
    { id: 'posts', name: 'Social Posts', count: 156, icon: MessageCircle },
    { id: 'threads', name: 'Threads', count: 43, icon: List },
    { id: 'captions', name: 'Captions', count: 28, icon: Edit },
    { id: 'stories', name: 'Stories', count: 12, icon: BookOpen },
    { id: 'scripts', name: 'Video Scripts', count: 8, icon: Youtube },
  ];

  const folders = [
    { id: 'all', name: 'All Folders', count: 247, icon: Archive, color: 'text-gray-600' },
    { id: 'high-performers', name: 'Top Performers', count: 34, icon: Crown, color: 'text-yellow-600', gradient: 'from-yellow-400 to-orange-500' },
    { id: 'templates', name: 'Templates', count: 28, icon: Bookmark, color: 'text-blue-600', gradient: 'from-blue-400 to-indigo-500' },
    { id: 'viral', name: 'Viral Content', count: 12, icon: Flame, color: 'text-red-600', gradient: 'from-red-400 to-pink-500' },
    { id: 'evergreen', name: 'Evergreen', count: 45, icon: Target, color: 'text-green-600', gradient: 'from-green-400 to-emerald-500' },
    { id: 'trending', name: 'Trending', count: 23, icon: TrendingUp, color: 'text-purple-600', gradient: 'from-purple-400 to-violet-500' },
    { id: 'personal-brand', name: 'Brand Assets', count: 31, icon: Award, color: 'text-indigo-600', gradient: 'from-indigo-400 to-blue-500' },
  ];

  const contentItems = [
    {
      id: 1,
      title: 'AI-powered content creation tips',
      content: 'The future of content creation is here! AI tools are revolutionizing how we create, optimize, and distribute content across platforms. Here\'s what every creator needs to know about leveraging AI for maximum impact...',
      type: 'post',
      platform: 'linkedin',
      folder: 'high-performers',
      tags: ['AI', 'Content Creation', 'Marketing', 'Technology', 'Strategy'],
      performance: {
        views: 85000,
        likes: 2400,
        comments: 156,
        shares: 89,
        engagement: 12.5,
        score: 95
      },
      createdAt: '2024-01-10T09:00:00',
      lastUsed: '2024-01-12T14:30:00',
      isFavorite: true,
      status: 'published',
      quality: 'excellent',
      trendScore: 8.9
    },
    {
      id: 2,
      title: 'Thread: Future of creator economy',
      content: '1/ The creator economy is evolving rapidly. Here are 5 key trends every creator should know about in 2024. From AI integration to new monetization models, the landscape is shifting faster than ever...',
      type: 'thread',
      platform: 'twitter',
      folder: 'viral',
      tags: ['Creator Economy', 'Trends', 'Business', 'Social Media', 'Future'],
      performance: {
        views: 145000,
        likes: 3200,
        comments: 189,
        shares: 534,
        engagement: 15.2,
        score: 98
      },
      createdAt: '2024-01-08T14:30:00',
      lastUsed: '2024-01-11T10:15:00',
      isFavorite: true,
      status: 'published',
      quality: 'viral',
      trendScore: 9.4
    },
    {
      id: 3,
      title: 'Behind the scenes content template',
      content: 'Taking you behind the scenes of our content creation process. From ideation to publication, here\'s how we create engaging content that resonates with our audience and drives meaningful engagement...',
      type: 'caption',
      platform: 'instagram',
      folder: 'templates',
      tags: ['Behind the Scenes', 'Process', 'Template', 'Engagement', 'Authentic'],
      performance: {
        views: 28000,
        likes: 890,
        comments: 45,
        shares: 23,
        engagement: 6.8,
        score: 78
      },
      createdAt: '2024-01-05T19:00:00',
      lastUsed: '2024-01-09T16:45:00',
      isFavorite: true,
      status: 'template',
      quality: 'good',
      trendScore: 6.2
    },
    {
      id: 4,
      title: 'Quick productivity tips video script',
      content: 'Hook: Want to boost your productivity by 50%? Here are 3 simple strategies that work every time. These aren\'t your typical productivity hacks - they\'re science-backed methods that actually deliver results...',
      type: 'script',
      platform: 'tiktok',
      folder: 'high-performers',
      tags: ['Productivity', 'Tips', 'Video', 'Education', 'Lifestyle'],
      performance: {
        views: 320000,
        likes: 15600,
        comments: 834,
        shares: 1256,
        engagement: 18.9,
        score: 99
      },
      createdAt: '2024-01-03T10:15:00',
      lastUsed: '2024-01-07T20:30:00',
      isFavorite: true,
      status: 'published',
      quality: 'viral',
      trendScore: 9.8
    },
    {
      id: 5,
      title: 'Personal branding strategy post',
      content: 'Your personal brand is your most valuable asset. Here\'s how to build one that stands out in a crowded market and attracts the right opportunities. These 7 strategies have helped thousands of creators...',
      type: 'post',
      platform: 'linkedin',
      folder: 'personal-brand',
      tags: ['Personal Branding', 'Strategy', 'Career', 'Professional', 'Growth'],
      performance: {
        views: 62000,
        likes: 1800,
        comments: 92,
        shares: 67,
        engagement: 8.9,
        score: 85
      },
      createdAt: '2024-01-01T08:00:00',
      lastUsed: null,
      isFavorite: false,
      status: 'draft',
      quality: 'good',
      trendScore: 7.1
    },
    {
      id: 6,
      title: 'Holiday marketing campaign template',
      content: 'The holiday season is approaching! Here\'s your complete guide to creating campaigns that convert. From timing to messaging, these proven strategies will help you maximize your holiday revenue...',
      type: 'post',
      platform: 'twitter',
      folder: 'templates',
      tags: ['Holiday Marketing', 'Campaign', 'Template', 'Sales', 'Seasonal'],
      performance: {
        views: 34000,
        likes: 980,
        comments: 56,
        shares: 123,
        engagement: 7.4,
        score: 82
      },
      createdAt: '2023-12-15T12:00:00',
      lastUsed: '2023-12-20T09:30:00',
      isFavorite: false,
      status: 'archived',
      quality: 'good',
      trendScore: 5.8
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
        return b.performance.score - a.performance.score;
      case 'engagement':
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
      case 'published': return 'bg-green-100 text-green-800 border-green-200';
      case 'draft': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'template': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'archived': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getQualityIndicator = (quality: string, score: number) => {
    switch (quality) {
      case 'viral':
        return { icon: Flame, color: 'text-red-500', bg: 'bg-red-50', label: 'Viral' };
      case 'excellent':
        return { icon: Crown, color: 'text-yellow-500', bg: 'bg-yellow-50', label: 'Top Performer' };
      case 'good':
        return { icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-50', label: 'Good' };
      default:
        return { icon: AlertCircle, color: 'text-gray-500', bg: 'bg-gray-50', label: 'Average' };
    }
  };

  const toggleItemSelection = (itemId: number) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const getEngagementColor = (engagement: number) => {
    if (engagement >= 15) return 'text-red-600 bg-red-50';
    if (engagement >= 10) return 'text-orange-600 bg-orange-50';
    if (engagement >= 7) return 'text-yellow-600 bg-yellow-50';
    if (engagement >= 5) return 'text-green-600 bg-green-50';
    return 'text-gray-600 bg-gray-50';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30">
      <div className="p-8 space-y-8">
        {/* Enhanced Header */}
        <div className="relative">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Archive className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                    Content Library
                  </h1>
                  <p className="text-gray-600 text-lg">Your personal vault of creative assets</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 px-6 py-3 border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 group">
                <Upload className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />
                <span className="font-medium text-gray-700 group-hover:text-blue-700">Import Content</span>
              </button>
              <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Plus className="w-5 h-5" />
                <span className="font-medium">Add Content</span>
              </button>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="group relative bg-white p-6 rounded-2xl border border-gray-100 hover:border-blue-200 transition-all duration-300 hover:shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Archive className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">247</div>
                  <div className="text-sm text-green-600 font-medium">+12 this week</div>
                </div>
              </div>
              <h3 className="text-gray-600 font-medium">Total Content</h3>
              <div className="mt-2 w-full bg-gray-100 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full w-3/4"></div>
              </div>
            </div>
          </div>

          <div className="group relative bg-white p-6 rounded-2xl border border-gray-100 hover:border-yellow-200 transition-all duration-300 hover:shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                  <Crown className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">34</div>
                  <div className="text-sm text-yellow-600 font-medium">Top 15%</div>
                </div>
              </div>
              <h3 className="text-gray-600 font-medium">High Performers</h3>
              <div className="mt-2 w-full bg-gray-100 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full w-1/2"></div>
              </div>
            </div>
          </div>

          <div className="group relative bg-white p-6 rounded-2xl border border-gray-100 hover:border-purple-200 transition-all duration-300 hover:shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Bookmark className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">28</div>
                  <div className="text-sm text-purple-600 font-medium">Ready to use</div>
                </div>
              </div>
              <h3 className="text-gray-600 font-medium">Templates</h3>
              <div className="mt-2 w-full bg-gray-100 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full w-2/3"></div>
              </div>
            </div>
          </div>

          <div className="group relative bg-white p-6 rounded-2xl border border-gray-100 hover:border-green-200 transition-all duration-300 hover:shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <Activity className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">9.2%</div>
                  <div className="text-sm text-green-600 font-medium">+1.8% vs last month</div>
                </div>
              </div>
              <h3 className="text-gray-600 font-medium">Avg. Engagement</h3>
              <div className="mt-2 w-full bg-gray-100 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full w-4/5"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Search and Filters */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-6 lg:space-y-0 lg:space-x-6">
              {/* Enhanced Search */}
              <div className="relative flex-1 max-w-2xl">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search content, tags, or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg placeholder-gray-400 transition-all duration-200"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center"
                  >
                    <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors">
                      <span className="text-xs text-gray-600">×</span>
                    </div>
                  </button>
                )}
              </div>

              {/* Enhanced Controls */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <SortAsc className="w-4 h-4" />
                    <span className="text-sm font-medium">Sort by</span>
                  </div>
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  >
                    <option value="recent">Most Recent</option>
                    <option value="performance">Performance Score</option>
                    <option value="engagement">Engagement Rate</option>
                    <option value="views">Most Views</option>
                    <option value="alphabetical">Alphabetical</option>
                  </select>
                </div>

                <div className="flex rounded-xl border border-gray-200 overflow-hidden bg-gray-50">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`px-4 py-2 text-sm font-medium transition-all duration-200 ${
                      viewMode === 'grid' 
                        ? 'bg-white text-blue-600 shadow-sm' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                    }`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-4 py-2 text-sm font-medium transition-all duration-200 ${
                      viewMode === 'list' 
                        ? 'bg-white text-blue-600 shadow-sm' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Enhanced Category and Folder Filters */}
            <div className="mt-8 space-y-6">
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-4 flex items-center space-x-2">
                  <Layers className="w-4 h-4" />
                  <span>Content Types</span>
                </h4>
                <div className="flex flex-wrap gap-3">
                  {categories.map((category) => {
                    const Icon = category.icon;
                    return (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                          selectedCategory === category.id
                            ? 'bg-blue-100 text-blue-800 border-2 border-blue-200 shadow-sm'
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-2 border-transparent hover:border-gray-200'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{category.name}</span>
                        <span className="bg-white/80 text-xs px-2 py-1 rounded-full">{category.count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-4 flex items-center space-x-2">
                  <Folder className="w-4 h-4" />
                  <span>Smart Folders</span>
                </h4>
                <div className="flex flex-wrap gap-3">
                  {folders.map((folder) => {
                    const Icon = folder.icon;
                    return (
                      <button
                        key={folder.id}
                        onClick={() => setSelectedFolder(folder.id)}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 group ${
                          selectedFolder === folder.id
                            ? `bg-gradient-to-r ${folder.gradient || 'from-blue-100 to-blue-50'} ${folder.color} border-2 border-current/20 shadow-sm`
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-2 border-transparent hover:border-gray-200'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{folder.name}</span>
                        <span className="bg-white/80 text-xs px-2 py-1 rounded-full">{folder.count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Bulk Actions */}
        {selectedItems.length > 0 && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <span className="text-blue-900 font-semibold text-lg">
                    {selectedItems.length} item{selectedItems.length > 1 ? 's' : ''} selected
                  </span>
                  <p className="text-blue-700 text-sm">Choose an action to apply to selected content</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Folder className="w-4 h-4" />
                  <span>Move to Folder</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 border-2 border-blue-300 text-blue-700 rounded-lg hover:bg-blue-50 transition-colors">
                  <Tag className="w-4 h-4" />
                  <span>Add Tags</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 border-2 border-blue-300 text-blue-700 rounded-lg hover:bg-blue-50 transition-colors">
                  <Download className="w-4 h-4" />
                  <span>Export</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 border-2 border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors">
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Content Grid/List */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6">
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {sortedContent.map((item) => {
                  const platform = platforms[item.platform as keyof typeof platforms];
                  const PlatformIcon = platform.icon;
                  const quality = getQualityIndicator(item.quality, item.performance.score);
                  const QualityIcon = quality.icon;
                  
                  return (
                    <div key={item.id} className="group relative bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-blue-200 hover:shadow-xl transition-all duration-300">
                      {/* Quality Badge */}
                      <div className={`absolute -top-2 -right-2 w-8 h-8 ${quality.bg} rounded-full flex items-center justify-center border-2 border-white shadow-lg`}>
                        <QualityIcon className={`w-4 h-4 ${quality.color}`} />
                      </div>

                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(item.id)}
                            onChange={() => toggleItemSelection(item.id)}
                            className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <div className={`w-10 h-10 ${platform.color} rounded-xl flex items-center justify-center shadow-sm`}>
                            <PlatformIcon className="w-5 h-5 text-white" />
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {item.isFavorite && (
                            <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                              <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            </div>
                          )}
                          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(item.status)}`}>
                            {item.status}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-semibold text-gray-900 text-lg mb-2 line-clamp-2 group-hover:text-blue-900 transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed">
                            {item.content}
                          </p>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                          {item.tags.slice(0, 3).map((tag) => (
                            <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium">
                              {tag}
                            </span>
                          ))}
                          {item.tags.length > 3 && (
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-medium">
                              +{item.tags.length - 3} more
                            </span>
                          )}
                        </div>

                        {/* Performance Metrics */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center space-x-1 text-gray-600">
                                <Eye className="w-4 h-4" />
                                <span>Views</span>
                              </div>
                              <span className="font-semibold text-gray-900">{formatNumber(item.performance.views)}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center space-x-1 text-gray-600">
                                <Heart className="w-4 h-4" />
                                <span>Likes</span>
                              </div>
                              <span className="font-semibold text-gray-900">{formatNumber(item.performance.likes)}</span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center space-x-1 text-gray-600">
                                <MessageCircle className="w-4 h-4" />
                                <span>Comments</span>
                              </div>
                              <span className="font-semibold text-gray-900">{formatNumber(item.performance.comments)}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center space-x-1 text-gray-600">
                                <Activity className="w-4 h-4" />
                                <span>Engagement</span>
                              </div>
                              <span className={`font-semibold px-2 py-1 rounded-lg text-xs ${getEngagementColor(item.performance.engagement)}`}>
                                {item.performance.engagement}%
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Performance Score */}
                        <div className="bg-gray-50 rounded-xl p-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-700">Performance Score</span>
                            <span className="text-lg font-bold text-gray-900">{item.performance.score}/100</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full transition-all duration-500 ${
                                item.performance.score >= 90 ? 'bg-green-500' :
                                item.performance.score >= 80 ? 'bg-yellow-500' :
                                item.performance.score >= 70 ? 'bg-orange-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${item.performance.score}%` }}
                            ></div>
                          </div>
                        </div>

                        {/* Dates */}
                        <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-100">
                          <span>Created {formatDate(item.createdAt)}</span>
                          {item.lastUsed && <span>Used {formatDate(item.lastUsed)}</span>}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between pt-4">
                          <div className="flex items-center space-x-2">
                            <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-200">
                              <Copy className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all duration-200">
                              <Edit className="w-4 h-4" />
                            </button>
                          </div>
                          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium">
                            <Zap className="w-4 h-4" />
                            <span>Use Template</span>
                          </button>
                        </div>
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
                  const quality = getQualityIndicator(item.quality, item.performance.score);
                  const QualityIcon = quality.icon;
                  
                  return (
                    <div key={item.id} className="group border-2 border-gray-100 rounded-2xl p-6 hover:border-blue-200 hover:bg-blue-50/30 transition-all duration-300">
                      <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-4">
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(item.id)}
                            onChange={() => toggleItemSelection(item.id)}
                            className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          
                          <div className={`w-12 h-12 ${platform.color} rounded-xl flex items-center justify-center shadow-sm flex-shrink-0`}>
                            <PlatformIcon className="w-6 h-6 text-white" />
                          </div>
                        </div>

                        <div className="flex-1 min-w-0 space-y-3">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center space-x-4 flex-1">
                              <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-2">
                                  <h3 className="font-semibold text-gray-900 text-lg group-hover:text-blue-900 transition-colors">
                                    {item.title}
                                  </h3>
                                  {item.isFavorite && (
                                    <Star className="w-5 h-5 text-yellow-500 fill-current flex-shrink-0" />
                                  )}
                                  <div className={`w-6 h-6 ${quality.bg} rounded-full flex items-center justify-center flex-shrink-0`}>
                                    <QualityIcon className={`w-3 h-3 ${quality.color}`} />
                                  </div>
                                  <span className={`px-3 py-1 rounded-full text-xs font-medium border flex-shrink-0 ${getStatusColor(item.status)}`}>
                                    {item.status}
                                  </span>
                                </div>
                                <p className="text-gray-600 line-clamp-2 mb-3 leading-relaxed">
                                  {item.content}
                                </p>
                                <div className="flex items-center space-x-6 text-sm text-gray-500">
                                  <span>Created {formatDate(item.createdAt)}</span>
                                  {item.lastUsed && <span>Used {formatDate(item.lastUsed)}</span>}
                                  <div className="flex items-center space-x-4">
                                    <span className="flex items-center space-x-1">
                                      <Eye className="w-4 h-4" />
                                      <span className="font-medium">{formatNumber(item.performance.views)}</span>
                                    </span>
                                    <span className={`flex items-center space-x-1 px-2 py-1 rounded-lg ${getEngagementColor(item.performance.engagement)}`}>
                                      <Activity className="w-4 h-4" />
                                      <span className="font-medium">{item.performance.engagement}%</span>
                                    </span>
                                    <span className="flex items-center space-x-1">
                                      <BarChart3 className="w-4 h-4" />
                                      <span className="font-medium">{item.performance.score}/100</span>
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3 flex-shrink-0">
                          <button className="p-3 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-200">
                            <Eye className="w-5 h-5" />
                          </button>
                          <button className="p-3 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all duration-200">
                            <Copy className="w-5 h-5" />
                          </button>
                          <button className="p-3 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-all duration-200">
                            <Edit className="w-5 h-5" />
                          </button>
                          <button className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-200 font-medium">
                            <Zap className="w-4 h-4" />
                            <span>Use Template</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {sortedContent.length === 0 && (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Archive className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No content found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filters or search terms to find what you're looking for.</p>
                <button className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors mx-auto">
                  <Plus className="w-5 h-5" />
                  <span>Add Your First Content</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentLibrary;
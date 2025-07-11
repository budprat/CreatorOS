import React, { useState } from 'react';
import { Sparkles, Copy, RefreshCw, Send, Twitter, Linkedin, Instagram, Youtube, Users, Target, TrendingUp } from 'lucide-react';

const ContentGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['twitter']);
  const [contentType, setContentType] = useState('post');
  const [tone, setTone] = useState('professional');
  const [targetAudience, setTargetAudience] = useState('general');
  const [audienceDetails, setAudienceDetails] = useState({
    ageRange: '25-34',
    interests: [] as string[],
    profession: '',
    location: '',
    engagementLevel: 'medium'
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState('');

  const platforms = [
    { id: 'twitter', name: 'Twitter', icon: Twitter, color: 'bg-blue-500' },
    { id: 'linkedin', name: 'LinkedIn', icon: Linkedin, color: 'bg-blue-600' },
    { id: 'instagram', name: 'Instagram', icon: Instagram, color: 'bg-pink-500' },
    { id: 'tiktok', name: 'TikTok', icon: Youtube, color: 'bg-black' },
  ];

  const contentTypes = [
    { id: 'post', name: 'Social Post' },
    { id: 'thread', name: 'Thread' },
    { id: 'story', name: 'Story' },
    { id: 'caption', name: 'Caption' },
    { id: 'carousel', name: 'Carousel' },
    { id: 'video-script', name: 'Video Script' },
  ];

  const tones = [
    { id: 'professional', name: 'Professional' },
    { id: 'casual', name: 'Casual' },
    { id: 'enthusiastic', name: 'Enthusiastic' },
    { id: 'authoritative', name: 'Authoritative' },
    { id: 'humorous', name: 'Humorous' },
    { id: 'inspirational', name: 'Inspirational' },
  ];

  const targetAudiences = [
    { id: 'general', name: 'General Audience', description: 'Broad appeal content' },
    { id: 'entrepreneurs', name: 'Entrepreneurs', description: 'Business owners and startup founders' },
    { id: 'marketers', name: 'Digital Marketers', description: 'Marketing professionals and agencies' },
    { id: 'creators', name: 'Content Creators', description: 'Influencers and content professionals' },
    { id: 'developers', name: 'Developers', description: 'Software engineers and tech professionals' },
    { id: 'students', name: 'Students', description: 'University and graduate students' },
    { id: 'professionals', name: 'Working Professionals', description: 'Corporate employees and executives' },
    { id: 'custom', name: 'Custom Audience', description: 'Define your specific target audience' },
  ];

  const ageRanges = ['18-24', '25-34', '35-44', '45-54', '55-64', '65+'];
  const engagementLevels = [
    { id: 'low', name: 'Passive Consumers', description: 'Mostly lurkers, occasional likes' },
    { id: 'medium', name: 'Regular Engagers', description: 'Comments and shares regularly' },
    { id: 'high', name: 'Active Community', description: 'Highly engaged, creates discussions' }
  ];

  const popularInterests = [
    'Technology', 'Business', 'Marketing', 'Design', 'Entrepreneurship',
    'AI & Machine Learning', 'Productivity', 'Leadership', 'Innovation',
    'Social Media', 'Content Creation', 'Personal Development', 'Finance',
    'Startups', 'Remote Work', 'Digital Transformation', 'E-commerce'
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    // Simulate AI generation with audience-specific content
    setTimeout(() => {
      const audienceContext = targetAudience === 'custom' 
        ? `targeting ${audienceDetails.profession || 'professionals'} aged ${audienceDetails.ageRange}`
        : `targeting ${targetAudiences.find(a => a.id === targetAudience)?.name}`;
      
      setGeneratedContent(`🚀 The future of AI-powered content creation is here! 

${targetAudience === 'entrepreneurs' ? 'As business leaders, we know that' : targetAudience === 'developers' ? 'As developers, we understand that' : 'As content creators, we recognize that'} staying ahead of trends while maintaining authenticity is crucial for success.

The latest developments in AI technology are revolutionizing how we approach content strategy, especially for ${audienceContext}.

Key insights for your audience:
• AI tools are becoming more sophisticated in understanding creator voice
• Real-time trend analysis is crucial for ${audienceDetails.engagementLevel === 'high' ? 'highly engaged communities' : 'building engagement'}
• Multi-platform optimization saves hours of manual work
${targetAudience === 'marketers' ? '• ROI tracking and attribution are becoming more precise' : ''}
${targetAudience === 'developers' ? '• API integrations are streamlining content workflows' : ''}

${targetAudience === 'students' ? 'What tools are you using in your studies?' : targetAudience === 'entrepreneurs' ? 'How are you leveraging AI in your business?' : 'What\'s your experience with AI-powered content tools?'} ${audienceDetails.engagementLevel === 'high' ? 'Let\'s discuss in the comments!' : 'Share your thoughts below!'}

#ContentCreation #AITools #CreatorEconomy ${targetAudience === 'entrepreneurs' ? '#Entrepreneurship #BusinessGrowth' : targetAudience === 'developers' ? '#TechInnovation #AI' : '#SocialMediaStrategy'}`);
      setIsGenerating(false);
    }, 2000);
  };

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(platformId) 
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    );
  };

  const toggleInterest = (interest: string) => {
    setAudienceDetails(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI Content Generator</h1>
          <p className="text-gray-600 mt-2">Create engaging content tailored to your voice and target audience.</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-blue-50 rounded-lg">
          <Sparkles className="w-5 h-5 text-blue-600" />
          <span className="text-blue-700 font-medium">AI-Powered</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Content Settings</h3>
            
            {/* Platforms */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">Select Platforms</label>
              <div className="grid grid-cols-2 gap-3">
                {platforms.map((platform) => {
                  const Icon = platform.icon;
                  return (
                    <button
                      key={platform.id}
                      onClick={() => togglePlatform(platform.id)}
                      className={`flex items-center space-x-2 p-3 rounded-lg border transition-colors ${
                        selectedPlatforms.includes(platform.id)
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{platform.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Content Type */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">Content Type</label>
              <select 
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {contentTypes.map((type) => (
                  <option key={type.id} value={type.id}>{type.name}</option>
                ))}
              </select>
            </div>

            {/* Tone */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">Tone</label>
              <select 
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {tones.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>

            {/* Target Audience */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">Target Audience</label>
              <select 
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {targetAudiences.map((audience) => (
                  <option key={audience.id} value={audience.id}>{audience.name}</option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">
                {targetAudiences.find(a => a.id === targetAudience)?.description}
              </p>
            </div>

            {/* Custom Audience Details */}
            {targetAudience === 'custom' && (
              <div className="mb-6 p-4 bg-gray-50 rounded-lg space-y-4">
                <h4 className="font-medium text-gray-900 flex items-center space-x-2">
                  <Target className="w-4 h-4" />
                  <span>Custom Audience Details</span>
                </h4>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Age Range</label>
                  <select 
                    value={audienceDetails.ageRange}
                    onChange={(e) => setAudienceDetails(prev => ({ ...prev, ageRange: e.target.value }))}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {ageRanges.map((range) => (
                      <option key={range} value={range}>{range}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Profession/Industry</label>
                  <input 
                    type="text"
                    value={audienceDetails.profession}
                    onChange={(e) => setAudienceDetails(prev => ({ ...prev, profession: e.target.value }))}
                    placeholder="e.g., Software Engineers, Marketing Managers"
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input 
                    type="text"
                    value={audienceDetails.location}
                    onChange={(e) => setAudienceDetails(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="e.g., United States, Global, San Francisco"
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Engagement Level</label>
                  <select 
                    value={audienceDetails.engagementLevel}
                    onChange={(e) => setAudienceDetails(prev => ({ ...prev, engagementLevel: e.target.value }))}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {engagementLevels.map((level) => (
                      <option key={level.id} value={level.id}>{level.name}</option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-500 mt-1">
                    {engagementLevels.find(l => l.id === audienceDetails.engagementLevel)?.description}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Interests & Topics</label>
                  <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                    {popularInterests.map((interest) => (
                      <button
                        key={interest}
                        onClick={() => toggleInterest(interest)}
                        className={`px-2 py-1 rounded-full text-xs font-medium transition-colors ${
                          audienceDetails.interests.includes(interest)
                            ? 'bg-blue-100 text-blue-800 border border-blue-300'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {interest}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Prompt */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">Content Prompt</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe what you want to create content about..."
                rows={4}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Generate Content</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Generated Content</h3>
              {generatedContent && (
                <div className="flex space-x-2">
                  <button className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 transition-colors">
                    <Copy className="w-4 h-4" />
                    <span>Copy</span>
                  </button>
                  <button className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 transition-colors">
                    <RefreshCw className="w-4 h-4" />
                    <span>Regenerate</span>
                  </button>
                  <button className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <Send className="w-4 h-4" />
                    <span>Schedule</span>
                  </button>
                </div>
              )}
            </div>

            {generatedContent ? (
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="flex space-x-2">
                      {selectedPlatforms.map((platformId) => {
                        const platform = platforms.find(p => p.id === platformId);
                        if (!platform) return null;
                        const Icon = platform.icon;
                        return (
                          <div key={platformId} className={`w-6 h-6 rounded-full ${platform.color} flex items-center justify-center`}>
                            <Icon className="w-3 h-3 text-white" />
                          </div>
                        );
                      })}
                    </div>
                    <span className="text-sm text-gray-600">Optimized for selected platforms</span>
                  </div>
                  <div className="prose prose-sm max-w-none">
                    <pre className="whitespace-pre-wrap text-gray-900 font-sans">{generatedContent}</pre>
                  </div>
                </div>

                {/* Audience Insights */}
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-medium text-purple-900 mb-2 flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span>Audience Optimization</span>
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-purple-700">Target Audience</span>
                      <div className="font-bold text-purple-900">
                        {targetAudiences.find(a => a.id === targetAudience)?.name}
                        {targetAudience === 'custom' && audienceDetails.profession && ` (${audienceDetails.profession})`}
                      </div>
                    </div>
                    <div>
                      <span className="text-purple-700">Audience Fit</span>
                      <div className="font-bold text-purple-900">96%</div>
                    </div>
                    {targetAudience === 'custom' && (
                      <>
                        <div>
                          <span className="text-purple-700">Age Range</span>
                          <div className="font-bold text-purple-900">{audienceDetails.ageRange}</div>
                        </div>
                        <div>
                          <span className="text-purple-700">Engagement Level</span>
                          <div className="font-bold text-purple-900 capitalize">{audienceDetails.engagementLevel}</div>
                        </div>
                      </>
                    )}
                  </div>
                  {audienceDetails.interests.length > 0 && (
                    <div className="mt-3">
                      <span className="text-purple-700 text-sm">Relevant Interests:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {audienceDetails.interests.slice(0, 5).map((interest) => (
                          <span key={interest} className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Performance Prediction */}
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2 flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4" />
                    <span>Performance Prediction</span>
                  </h4>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-blue-700">Engagement Score</span>
                      <div className="font-bold text-blue-900">8.7/10</div>
                    </div>
                    <div>
                      <span className="text-blue-700">Trend Relevance</span>
                      <div className="font-bold text-blue-900">High</div>
                    </div>
                    <div>
                      <span className="text-blue-700">Voice Match</span>
                      <div className="font-bold text-blue-900">94%</div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <Sparkles className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Enter a prompt and select your target audience to create AI-powered content.</p>
                <div className="mt-4 text-sm text-gray-500">
                  <p>✨ Content will be optimized for your specific audience</p>
                  <p>🎯 Includes engagement predictions and audience insights</p>
                  <p>🚀 Ready for multi-platform distribution</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentGenerator;
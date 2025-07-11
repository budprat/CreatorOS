import React, { useState } from 'react';
import { Mic, Upload, BarChart3, Target, CheckCircle, AlertCircle } from 'lucide-react';

const VoiceLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState('training');
  
  const voiceProfile = {
    accuracy: 94,
    samplesAnalyzed: 127,
    topWords: ['innovative', 'strategy', 'growth', 'authentic', 'engagement'],
    toneProfile: {
      professional: 65,
      enthusiastic: 25,
      casual: 10
    },
    writingStyle: {
      avgSentenceLength: 18,
      complexity: 'Medium',
      vocabulary: 'Advanced',
      structure: 'Varied'
    }
  };

  const trainingData = [
    { platform: 'Twitter', posts: 45, engagement: '8.2K', status: 'analyzed' },
    { platform: 'LinkedIn', posts: 23, engagement: '12.5K', status: 'analyzed' },
    { platform: 'Instagram', posts: 18, engagement: '5.8K', status: 'analyzing' },
    { platform: 'Blog', posts: 12, engagement: '3.2K', status: 'pending' },
  ];

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Voice Lab</h1>
          <p className="text-gray-600 mt-2">Train AI to match your unique voice and writing style.</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-purple-50 rounded-lg">
          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
          <span className="text-purple-700 font-medium">94% Voice Match</span>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('training')}
          className={`pb-4 px-2 font-medium transition-colors ${
            activeTab === 'training' 
              ? 'text-purple-600 border-b-2 border-purple-600' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Voice Training
        </button>
        <button
          onClick={() => setActiveTab('analysis')}
          className={`pb-4 px-2 font-medium transition-colors ${
            activeTab === 'analysis' 
              ? 'text-purple-600 border-b-2 border-purple-600' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Style Analysis
        </button>
        <button
          onClick={() => setActiveTab('samples')}
          className={`pb-4 px-2 font-medium transition-colors ${
            activeTab === 'samples' 
              ? 'text-purple-600 border-b-2 border-purple-600' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Training Samples
        </button>
      </div>

      {activeTab === 'training' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Voice Profile Overview */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Voice Profile Overview</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Voice Accuracy</span>
                      <span className="text-sm font-semibold text-purple-600">{voiceProfile.accuracy}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${voiceProfile.accuracy}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-sm font-medium text-gray-700">Samples Analyzed</span>
                    <div className="text-2xl font-bold text-gray-900">{voiceProfile.samplesAnalyzed}</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-sm font-medium text-gray-700">Top Words</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {voiceProfile.topWords.map((word, index) => (
                        <span key={index} className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-medium">
                          {word}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-medium text-gray-900 mb-4">Tone Distribution</h4>
                <div className="space-y-3">
                  {Object.entries(voiceProfile.toneProfile).map(([tone, percentage]) => (
                    <div key={tone} className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 capitalize">{tone}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-purple-600 h-2 rounded-full"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900">{percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Training Data</h3>
              <div className="space-y-4">
                <button className="w-full flex items-center justify-center space-x-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors">
                  <Upload className="w-5 h-5 text-gray-500" />
                  <span className="text-gray-700">Upload Content Files</span>
                </button>
                
                <button className="w-full flex items-center justify-center space-x-3 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
                  <Mic className="w-5 h-5 text-purple-600" />
                  <span className="text-purple-700 font-medium">Connect Social Accounts</span>
                </button>
                
                <button className="w-full flex items-center justify-center space-x-3 p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <BarChart3 className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700">Import from Analytics</span>
                </button>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Training Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Data Collection</span>
                  <CheckCircle className="w-5 h-5 text-green-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Style Analysis</span>
                  <CheckCircle className="w-5 h-5 text-green-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Voice Modeling</span>
                  <div className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Quality Validation</span>
                  <AlertCircle className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'analysis' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Writing Style Analysis</h3>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-sm font-medium text-gray-700">Avg. Sentence Length</span>
                  <div className="text-xl font-bold text-gray-900">{voiceProfile.writingStyle.avgSentenceLength} words</div>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-700">Complexity</span>
                  <div className="text-xl font-bold text-gray-900">{voiceProfile.writingStyle.complexity}</div>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-700">Vocabulary</span>
                  <div className="text-xl font-bold text-gray-900">{voiceProfile.writingStyle.vocabulary}</div>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-700">Structure</span>
                  <div className="text-xl font-bold text-gray-900">{voiceProfile.writingStyle.structure}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Voice Characteristics</h3>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900">Strengths</h4>
                <ul className="mt-2 text-sm text-blue-800 space-y-1">
                  <li>• Consistent professional tone</li>
                  <li>• Strong call-to-action usage</li>
                  <li>• Effective storytelling elements</li>
                </ul>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg">
                <h4 className="font-medium text-yellow-900">Areas for Improvement</h4>
                <ul className="mt-2 text-sm text-yellow-800 space-y-1">
                  <li>• Increase emotional language</li>
                  <li>• Add more personal anecdotes</li>
                  <li>• Vary sentence structures</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'samples' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Training Data Sources</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Platform</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Posts</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Engagement</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {trainingData.map((data, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-4 px-4 font-medium text-gray-900">{data.platform}</td>
                    <td className="py-4 px-4 text-gray-600">{data.posts}</td>
                    <td className="py-4 px-4 text-gray-600">{data.engagement}</td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        data.status === 'analyzed' ? 'bg-green-100 text-green-800' :
                        data.status === 'analyzing' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {data.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <button className="text-purple-600 hover:text-purple-700 font-medium text-sm">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceLab;
import React, { useState } from 'react';
import { Brain, Sparkles, TrendingUp, AlertCircle, CheckCircle, ArrowRight, RefreshCw, Lightbulb, Target } from 'lucide-react';

interface Insight {
  id: number;
  type: 'positive' | 'attention' | 'suggestion';
  title: string;
  description: string;
  action?: string;
}

const AIInsights: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showFullReport, setShowFullReport] = useState(false);

  const weeklyScore = 78;
  const previousScore = 72;
  const scoreChange = weeklyScore - previousScore;

  const insights: Insight[] = [
    {
      id: 1,
      type: 'positive',
      title: 'Consistent Journaling',
      description: 'You\'ve journaled 6 out of 7 days this week. This consistency is linked to improved emotional awareness.',
      action: 'Keep it up!',
    },
    {
      id: 2,
      type: 'attention',
      title: 'Sleep Pattern Shift',
      description: 'Your sleep has decreased by 45 minutes on average. Poor sleep can impact mood and stress resilience.',
      action: 'Try our sleep meditation',
    },
    {
      id: 3,
      type: 'suggestion',
      title: 'Stress Peak Detected',
      description: 'Your stress levels tend to peak on Wednesdays. Consider scheduling a break or self-care activity mid-week.',
      action: 'Set a reminder',
    },
    {
      id: 4,
      type: 'positive',
      title: 'Exercise Impact',
      description: 'Days when you exercised showed 40% better mood scores. Physical activity is clearly benefiting you.',
      action: 'View correlation',
    },
  ];

  const moodTrend = [
    { day: 'Mon', score: 72, label: 'Good' },
    { day: 'Tue', score: 68, label: 'Okay' },
    { day: 'Wed', score: 55, label: 'Low' },
    { day: 'Thu', score: 75, label: 'Good' },
    { day: 'Fri', score: 82, label: 'Great' },
    { day: 'Sat', score: 85, label: 'Great' },
    { day: 'Sun', score: 78, label: 'Good' },
  ];

  const recommendations = [
    { title: 'Morning Meditation', description: 'Start your day with 10 minutes of mindfulness', priority: 'high' },
    { title: 'Midweek Check-in', description: 'Schedule a brief self-care break on Wednesday', priority: 'medium' },
    { title: 'Sleep Hygiene', description: 'Try the 4-7-8 breathing before bed', priority: 'high' },
    { title: 'Social Connection', description: 'Reach out to a friend this week', priority: 'medium' },
  ];

  const handleRefresh = () => {
    setIsAnalyzing(true);
    setTimeout(() => setIsAnalyzing(false), 2000);
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'positive':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'attention':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      case 'suggestion':
        return <Lightbulb className="w-5 h-5 text-blue-500" />;
      default:
        return <Sparkles className="w-5 h-5 text-purple-500" />;
    }
  };

  const getInsightBg = (type: string) => {
    switch (type) {
      case 'positive':
        return 'bg-green-50 border-green-100';
      case 'attention':
        return 'bg-yellow-50 border-yellow-100';
      case 'suggestion':
        return 'bg-blue-50 border-blue-100';
      default:
        return 'bg-gray-50 border-gray-100';
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-white to-purple-50/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full mb-4">
            <Brain className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">AI-Powered Insights</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Your Weekly Wellness Report
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our AI analyzes your mood patterns, activities, and behaviors to provide personalized insights.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Wellness Score Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-800">Wellness Score</h3>
                <button
                  onClick={handleRefresh}
                  className={`p-2 hover:bg-gray-100 rounded-lg transition-colors ${isAnalyzing ? 'animate-spin' : ''}`}
                >
                  <RefreshCw className="w-4 h-4 text-gray-500" />
                </button>
              </div>

              {/* Score Circle */}
              <div className="relative w-40 h-40 mx-auto mb-6">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="#e5e7eb"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="url(#scoreGradient)"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${(weeklyScore / 100) * 440} 440`}
                    className="transition-all duration-1000"
                  />
                  <defs>
                    <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-gray-800">{weeklyScore}</span>
                  <span className="text-sm text-gray-500">out of 100</span>
                </div>
              </div>

              {/* Score Change */}
              <div className={`flex items-center justify-center gap-2 p-3 rounded-xl ${
                scoreChange >= 0 ? 'bg-green-50' : 'bg-red-50'
              }`}>
                <TrendingUp className={`w-5 h-5 ${scoreChange >= 0 ? 'text-green-600' : 'text-red-600 rotate-180'}`} />
                <span className={`font-semibold ${scoreChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {scoreChange >= 0 ? '+' : ''}{scoreChange} points
                </span>
                <span className="text-sm text-gray-500">vs last week</span>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                <div className="p-3 bg-gray-50 rounded-xl text-center">
                  <p className="text-2xl font-bold text-gray-800">6</p>
                  <p className="text-xs text-gray-500">Journal Entries</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl text-center">
                  <p className="text-2xl font-bold text-gray-800">4</p>
                  <p className="text-xs text-gray-500">Meditations</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl text-center">
                  <p className="text-2xl font-bold text-gray-800">52k</p>
                  <p className="text-xs text-gray-500">Steps</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl text-center">
                  <p className="text-2xl font-bold text-gray-800">7.2h</p>
                  <p className="text-xs text-gray-500">Avg Sleep</p>
                </div>
              </div>
            </div>
          </div>

          {/* Insights & Recommendations */}
          <div className="lg:col-span-2 space-y-6">
            {/* Mood Trend Chart */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-semibold text-gray-800 mb-6">Mood Trend This Week</h3>
              <div className="flex items-end justify-between gap-2 h-40">
                {moodTrend.map((day, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex flex-col items-center">
                      <span className="text-xs text-gray-500 mb-1">{day.score}</span>
                      <div
                        className={`w-full rounded-t-lg transition-all duration-500 ${
                          day.score >= 80
                            ? 'bg-gradient-to-t from-green-500 to-green-400'
                            : day.score >= 65
                            ? 'bg-gradient-to-t from-blue-500 to-blue-400'
                            : day.score >= 50
                            ? 'bg-gradient-to-t from-yellow-500 to-yellow-400'
                            : 'bg-gradient-to-t from-red-500 to-red-400'
                        }`}
                        style={{ height: `${day.score}px` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-600">{day.day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Insights */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-purple-500" />
                <h3 className="font-semibold text-gray-800">AI Insights</h3>
              </div>
              <div className="space-y-4">
                {insights.map((insight) => (
                  <div
                    key={insight.id}
                    className={`p-4 rounded-xl border ${getInsightBg(insight.type)}`}
                  >
                    <div className="flex items-start gap-3">
                      {getInsightIcon(insight.type)}
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-800 mb-1">{insight.title}</h4>
                        <p className="text-sm text-gray-600 mb-2">{insight.description}</p>
                        {insight.action && (
                          <button className="text-sm font-medium text-purple-600 hover:text-purple-700 flex items-center gap-1">
                            {insight.action}
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Personalized Recommendations */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white">
              <div className="flex items-center gap-2 mb-6">
                <Target className="w-5 h-5" />
                <h3 className="font-semibold">This Week's Recommendations</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {recommendations.map((rec, index) => (
                  <div key={index} className="p-4 bg-white/10 backdrop-blur-sm rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`w-2 h-2 rounded-full ${
                        rec.priority === 'high' ? 'bg-yellow-400' : 'bg-white/50'
                      }`} />
                      <h4 className="font-medium">{rec.title}</h4>
                    </div>
                    <p className="text-sm text-white/80">{rec.description}</p>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setShowFullReport(!showFullReport)}
                className="mt-6 w-full py-3 bg-white text-purple-600 font-semibold rounded-xl hover:bg-purple-50 transition-colors"
              >
                View Full Weekly Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIInsights;

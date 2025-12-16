import React, { useState } from 'react';
import { Brain, Send, Loader2, AlertTriangle, CheckCircle, Lightbulb, Heart, Activity } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface AnalysisResult {
  sentiment: 'positive' | 'neutral' | 'negative';
  sentimentScore: number;
  detectedEmotions: string[];
  stressIndicators: string[];
  traumaIndicators: string[];
  recommendations: string[];
  insights: string;
}

const AIJournalAnalysis: React.FC = () => {
  const [journalEntry, setJournalEntry] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const analyzeEntry = async () => {
    if (!journalEntry.trim()) return;

    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const { data, error: fnError } = await supabase.functions.invoke('analyze-mood', {
        body: { journalEntry },
      });

      if (fnError) throw fnError;
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Failed to analyze entry');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'from-green-400 to-emerald-500';
      case 'negative': return 'from-orange-400 to-red-400';
      default: return 'from-blue-400 to-cyan-500';
    }
  };

  const getSentimentBg = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-50 border-green-200';
      case 'negative': return 'bg-orange-50 border-orange-200';
      default: return 'bg-blue-50 border-blue-200';
    }
  };

  const getEmotionColor = (emotion: string) => {
    const colors: { [key: string]: string } = {
      anxiety: 'bg-yellow-100 text-yellow-700',
      depression: 'bg-blue-100 text-blue-700',
      anger: 'bg-red-100 text-red-700',
      joy: 'bg-green-100 text-green-700',
      stress: 'bg-orange-100 text-orange-700',
    };
    return colors[emotion] || 'bg-gray-100 text-gray-700';
  };

  return (
    <section className="py-16 bg-gradient-to-b from-purple-50/30 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full mb-4">
            <Brain className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">AI Journal Analysis</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Understand Your Emotions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Write freely about how you're feeling. Our AI will analyze your entry to detect emotions, 
            stress levels, and provide personalized recommendations.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
          {/* Journal Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              How are you feeling today? Write as much or as little as you'd like.
            </label>
            <textarea
              value={journalEntry}
              onChange={(e) => setJournalEntry(e.target.value)}
              placeholder="I've been feeling... Today was... I'm thinking about..."
              className="w-full h-48 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none transition-all"
            />
            <p className="text-xs text-gray-400 mt-2">
              Your entries are private and secure. This analysis is for self-reflection purposes only.
            </p>
          </div>

          {/* Analyze Button */}
          <button
            onClick={analyzeEntry}
            disabled={!journalEntry.trim() || isAnalyzing}
            className={`w-full py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
              journalEntry.trim() && !isAnalyzing
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing your entry...
              </>
            ) : (
              <>
                <Brain className="w-5 h-5" />
                Analyze My Entry
              </>
            )}
          </button>

          {/* Error Message */}
          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-red-800">Analysis Failed</p>
                <p className="text-sm text-red-600">{error}</p>
              </div>
            </div>
          )}

          {/* Analysis Results */}
          {result && (
            <div className="mt-8 space-y-6 animate-fadeIn">
              {/* Sentiment Score */}
              <div className={`p-6 rounded-xl border ${getSentimentBg(result.sentiment)}`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-800">Overall Sentiment</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize bg-gradient-to-r ${getSentimentColor(result.sentiment)} text-white`}>
                    {result.sentiment}
                  </span>
                </div>
                <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`absolute left-0 top-0 h-full bg-gradient-to-r ${getSentimentColor(result.sentiment)} transition-all duration-1000`}
                    style={{ width: `${result.sentimentScore}%` }}
                  />
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Wellness Score: {result.sentimentScore}/100
                </p>
              </div>

              {/* Detected Emotions */}
              {result.detectedEmotions.length > 0 && (
                <div className="p-6 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-2 mb-4">
                    <Heart className="w-5 h-5 text-pink-500" />
                    <h3 className="font-semibold text-gray-800">Detected Emotions</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {result.detectedEmotions.map((emotion) => (
                      <span
                        key={emotion}
                        className={`px-4 py-2 rounded-full text-sm font-medium capitalize ${getEmotionColor(emotion)}`}
                      >
                        {emotion}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Stress Indicators */}
              {result.stressIndicators.length > 0 && (
                <div className="p-6 bg-yellow-50 rounded-xl border border-yellow-200">
                  <div className="flex items-center gap-2 mb-4">
                    <Activity className="w-5 h-5 text-yellow-600" />
                    <h3 className="font-semibold text-gray-800">Stress Indicators Detected</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {result.stressIndicators.map((indicator) => (
                      <span
                        key={indicator}
                        className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm"
                      >
                        {indicator}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Trauma Indicators Warning */}
              {result.traumaIndicators.length > 0 && (
                <div className="p-6 bg-red-50 rounded-xl border border-red-200">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    <h3 className="font-semibold text-red-800">Important Notice</h3>
                  </div>
                  <p className="text-sm text-red-700 mb-4">
                    Your entry contains themes that may benefit from professional support. 
                    Consider reaching out to a trauma-informed therapist or our crisis resources.
                  </p>
                  <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium">
                    View Crisis Resources
                  </button>
                </div>
              )}

              {/* AI Insights */}
              <div className="p-6 bg-purple-50 rounded-xl border border-purple-200">
                <div className="flex items-center gap-2 mb-4">
                  <Brain className="w-5 h-5 text-purple-600" />
                  <h3 className="font-semibold text-gray-800">AI Insights</h3>
                </div>
                <p className="text-gray-700">{result.insights}</p>
              </div>

              {/* Recommendations */}
              <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-5 h-5 text-blue-600" />
                  <h3 className="font-semibold text-gray-800">Personalized Recommendations</h3>
                </div>
                <ul className="space-y-3">
                  {result.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </section>
  );
};

export default AIJournalAnalysis;

import React, { useState, useEffect } from 'react';
import { Smile, Meh, Frown, Sun, Cloud, CloudRain, Zap, Heart, Send, TrendingUp, Calendar, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import useAuth from '@/hooks/useAuth';

interface MoodEntry {
  id: string;
  mood: string;
  energy: string;
  note: string;
  created_at: string;
  factors: string[];
  sentiment?: string;
  sentiment_score?: number;
}

const MoodTracker: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [selectedEnergy, setSelectedEnergy] = useState<string | null>(null);
  const [journalNote, setJournalNote] = useState('');
  const [selectedFactors, setSelectedFactors] = useState<string[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([]);

  const moods = [
    { id: 'great', icon: Smile, label: 'Great', color: 'from-green-400 to-emerald-500', bgColor: 'bg-green-50', textColor: 'text-green-600' },
    { id: 'good', icon: Smile, label: 'Good', color: 'from-blue-400 to-cyan-500', bgColor: 'bg-blue-50', textColor: 'text-blue-600' },
    { id: 'okay', icon: Meh, label: 'Okay', color: 'from-yellow-400 to-orange-400', bgColor: 'bg-yellow-50', textColor: 'text-yellow-600' },
    { id: 'low', icon: Frown, label: 'Low', color: 'from-orange-400 to-red-400', bgColor: 'bg-orange-50', textColor: 'text-orange-600' },
    { id: 'struggling', icon: Frown, label: 'Struggling', color: 'from-red-400 to-pink-500', bgColor: 'bg-red-50', textColor: 'text-red-600' },
  ];

  const energyLevels = [
    { id: 'high', icon: Sun, label: 'High Energy', color: 'text-yellow-500' },
    { id: 'medium', icon: Cloud, label: 'Medium', color: 'text-blue-400' },
    { id: 'low', icon: CloudRain, label: 'Low Energy', color: 'text-gray-400' },
  ];

  const factors = [
    'Good Sleep', 'Poor Sleep', 'Exercise', 'Work Stress', 'Social Connection',
    'Meditation', 'Anxiety', 'Accomplishment', 'Conflict', 'Nature Time'
  ];

  // Fetch mood history when user is authenticated
  useEffect(() => {
    const fetchMoodHistory = async () => {
      if (!isAuthenticated || !user) {
        // Set default demo data for non-authenticated users
        setMoodHistory([
          { id: '1', mood: 'good', energy: 'high', note: 'Had a great morning workout!', created_at: new Date(Date.now() - 86400000).toISOString(), factors: ['Exercise', 'Good Sleep'] },
          { id: '2', mood: 'okay', energy: 'medium', note: 'Feeling a bit stressed about work', created_at: new Date(Date.now() - 172800000).toISOString(), factors: ['Work Stress'] },
          { id: '3', mood: 'great', energy: 'high', note: 'Meditation really helped today', created_at: new Date(Date.now() - 259200000).toISOString(), factors: ['Meditation', 'Social Connection'] },
        ]);
        return;
      }

      setIsFetching(true);
      try {
        const { data, error } = await supabase
          .from('mood_entries')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(10);

        if (error) throw error;
        
        if (data && data.length > 0) {
          setMoodHistory(data);
        }
      } catch (err) {
        console.error('Error fetching mood history:', err);
      } finally {
        setIsFetching(false);
      }
    };

    fetchMoodHistory();
  }, [isAuthenticated, user]);

  const toggleFactor = (factor: string) => {
    setSelectedFactors(prev =>
      prev.includes(factor)
        ? prev.filter(f => f !== factor)
        : [...prev, factor]
    );
  };

  const handleSubmit = async () => {
    if (!selectedMood || !selectedEnergy) return;

    setIsLoading(true);

    try {
      // Analyze mood with AI if there's a journal note
      let analysisResult = null;
      if (journalNote.trim()) {
        const { data } = await supabase.functions.invoke('analyze-mood', {
          body: { journalEntry: journalNote, mood: selectedMood, factors: selectedFactors },
        });
        analysisResult = data;
      }

      // Save to database if authenticated
      if (isAuthenticated && user) {
        const { error } = await supabase.from('mood_entries').insert({
          user_id: user.id,
          mood: selectedMood,
          energy: selectedEnergy,
          note: journalNote,
          factors: selectedFactors,
          sentiment: analysisResult?.sentiment,
          sentiment_score: analysisResult?.sentimentScore,
          detected_emotions: analysisResult?.detectedEmotions,
          stress_indicators: analysisResult?.stressIndicators,
          recommendations: analysisResult?.recommendations,
        });

        if (error) throw error;

        // Refresh mood history
        const { data: newHistory } = await supabase
          .from('mood_entries')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(10);

        if (newHistory) {
          setMoodHistory(newHistory);
        }
      } else {
        // For non-authenticated users, just update local state
        const newEntry: MoodEntry = {
          id: Date.now().toString(),
          mood: selectedMood,
          energy: selectedEnergy,
          note: journalNote,
          created_at: new Date().toISOString(),
          factors: selectedFactors,
          sentiment: analysisResult?.sentiment,
          sentiment_score: analysisResult?.sentimentScore,
        };
        setMoodHistory([newEntry, ...moodHistory]);
      }

      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setSelectedMood(null);
        setSelectedEnergy(null);
        setJournalNote('');
        setSelectedFactors([]);
      }, 2000);
    } catch (err) {
      console.error('Error saving mood entry:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const getMoodIcon = (moodId: string) => {
    const mood = moods.find(m => m.id === moodId);
    return mood ? mood.icon : Meh;
  };

  const getMoodColor = (moodId: string) => {
    const mood = moods.find(m => m.id === moodId);
    return mood ? mood.textColor : 'text-gray-500';
  };

  // Calculate mood trend
  const moodValues: { [key: string]: number } = { great: 5, good: 4, okay: 3, low: 2, struggling: 1 };
  const avgMood = moodHistory.length > 0
    ? moodHistory.reduce((sum, entry) => sum + (moodValues[entry.mood] || 3), 0) / moodHistory.length
    : 0;

  return (
    <section className="py-16 bg-gradient-to-b from-white to-blue-50/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full mb-4">
            <Heart className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">Daily Check-In</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            How Are You Feeling Today?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Track your emotional journey with our AI-powered mood tracker. Your patterns help us provide personalized support.
            {!isAuthenticated && (
              <span className="block mt-2 text-sm text-blue-600">
                Sign in to save your entries and sync across devices.
              </span>
            )}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Mood Selection Card */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6 sm:p-8">
            {showSuccess ? (
              <div className="flex flex-col items-center justify-center py-12 animate-fadeIn">
                <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mb-4">
                  <Heart className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Check-in Complete!</h3>
                <p className="text-gray-600">Thank you for sharing. Your insights help us support you better.</p>
              </div>
            ) : (
              <>
                {/* Mood Selection */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <Smile className="w-5 h-5 text-blue-500" />
                    Select Your Mood
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {moods.map((mood) => (
                      <button
                        key={mood.id}
                        onClick={() => setSelectedMood(mood.id)}
                        className={`flex flex-col items-center p-4 rounded-xl transition-all duration-200 ${
                          selectedMood === mood.id
                            ? `bg-gradient-to-br ${mood.color} text-white shadow-lg scale-105`
                            : `${mood.bgColor} ${mood.textColor} hover:scale-105`
                        }`}
                      >
                        <mood.icon className="w-8 h-8 mb-1" />
                        <span className="text-sm font-medium">{mood.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Energy Level */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-yellow-500" />
                    Energy Level
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {energyLevels.map((energy) => (
                      <button
                        key={energy.id}
                        onClick={() => setSelectedEnergy(energy.id)}
                        className={`flex items-center gap-2 px-5 py-3 rounded-xl transition-all duration-200 ${
                          selectedEnergy === energy.id
                            ? 'bg-blue-600 text-white shadow-lg'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        <energy.icon className={`w-5 h-5 ${selectedEnergy === energy.id ? 'text-white' : energy.color}`} />
                        <span className="font-medium">{energy.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Contributing Factors */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">What's Contributing?</h3>
                  <div className="flex flex-wrap gap-2">
                    {factors.map((factor) => (
                      <button
                        key={factor}
                        onClick={() => toggleFactor(factor)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                          selectedFactors.includes(factor)
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {factor}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Journal Note */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Add a Note (Optional)</h3>
                  <textarea
                    value={journalNote}
                    onChange={(e) => setJournalNote(e.target.value)}
                    placeholder="How are you really feeling? What's on your mind?"
                    className="w-full h-32 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all"
                  />
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  disabled={!selectedMood || !selectedEnergy || isLoading}
                  className={`w-full py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${
                    selectedMood && selectedEnergy && !isLoading
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Submit Check-In
                    </>
                  )}
                </button>
              </>
            )}
          </div>

          {/* Mood History & Stats */}
          <div className="space-y-6">
            {/* Weekly Stats */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-500" />
                Your Wellness Score
              </h3>
              <div className="flex items-center justify-center mb-4">
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#e5e7eb"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="url(#gradient)"
                      strokeWidth="12"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${(avgMood / 5) * 352} 352`}
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold text-gray-800">{Math.round(avgMood * 20)}</span>
                    <span className="text-sm text-gray-500">out of 100</span>
                  </div>
                </div>
              </div>
              <p className="text-center text-sm text-gray-600">
                {avgMood >= 4 ? "You're doing great! Keep it up!" :
                 avgMood >= 3 ? "You're managing well. Consider some self-care." :
                 "We're here for you. Check out our resources."}
              </p>
            </div>

            {/* Recent Entries */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-500" />
                Recent Check-Ins
              </h3>
              {isFetching ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
                </div>
              ) : (
                <div className="space-y-3">
                  {moodHistory.slice(0, 4).map((entry) => {
                    const MoodIcon = getMoodIcon(entry.mood);
                    return (
                      <div key={entry.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className={`p-2 rounded-lg bg-white ${getMoodColor(entry.mood)}`}>
                          <MoodIcon className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-800 capitalize">{entry.mood}</p>
                          <p className="text-xs text-gray-500 truncate">{entry.note || 'No note added'}</p>
                          <p className="text-xs text-gray-400 mt-1">
                            {new Date(entry.created_at).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </section>
  );
};

export default MoodTracker;

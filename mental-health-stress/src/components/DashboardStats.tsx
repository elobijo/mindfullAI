import React from 'react';
import { TrendingUp, TrendingDown, Activity, Brain, Moon, Heart, Zap, Target } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ElementType;
  color: string;
  bgColor: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon: Icon, color, bgColor }) => (
  <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
    <div className="flex items-start justify-between mb-4">
      <div className={`p-3 rounded-xl ${bgColor}`}>
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
      <div className={`flex items-center gap-1 text-sm font-medium ${change >= 0 ? 'text-green-600' : 'text-red-500'}`}>
        {change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
        {Math.abs(change)}%
      </div>
    </div>
    <p className="text-2xl font-bold text-gray-800 mb-1">{value}</p>
    <p className="text-sm text-gray-500">{title}</p>
  </div>
);

const DashboardStats: React.FC = () => {
  const stats = [
    { title: 'Wellness Score', value: '78/100', change: 8, icon: Heart, color: 'text-pink-600', bgColor: 'bg-pink-100' },
    { title: 'Mood Average', value: 'Good', change: 12, icon: Brain, color: 'text-purple-600', bgColor: 'bg-purple-100' },
    { title: 'Sleep Quality', value: '7.5 hrs', change: -5, icon: Moon, color: 'text-indigo-600', bgColor: 'bg-indigo-100' },
    { title: 'Stress Level', value: 'Low', change: 15, icon: Zap, color: 'text-yellow-600', bgColor: 'bg-yellow-100' },
    { title: 'Active Minutes', value: '45 min', change: 20, icon: Activity, color: 'text-green-600', bgColor: 'bg-green-100' },
    { title: 'Goals Met', value: '5/7', change: 10, icon: Target, color: 'text-blue-600', bgColor: 'bg-blue-100' },
  ];

  const weeklyProgress = [
    { day: 'Mon', completed: true, mood: 'good' },
    { day: 'Tue', completed: true, mood: 'great' },
    { day: 'Wed', completed: true, mood: 'okay' },
    { day: 'Thu', completed: true, mood: 'good' },
    { day: 'Fri', completed: true, mood: 'great' },
    { day: 'Sat', completed: false, mood: null },
    { day: 'Sun', completed: false, mood: null },
  ];

  const getMoodColor = (mood: string | null) => {
    switch (mood) {
      case 'great': return 'bg-green-500';
      case 'good': return 'bg-blue-500';
      case 'okay': return 'bg-yellow-500';
      case 'low': return 'bg-orange-500';
      default: return 'bg-gray-200';
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50/50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Welcome back, Alex!</h2>
            <p className="text-gray-600">Here's your wellness overview for this week</p>
          </div>
          <div className="mt-4 sm:mt-0 flex items-center gap-2 px-4 py-2 bg-green-100 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-green-700">5 Day Streak!</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Weekly Progress */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">This Week's Check-ins</h3>
          <div className="flex justify-between items-center">
            {weeklyProgress.map((day, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all ${
                    day.completed
                      ? getMoodColor(day.mood)
                      : 'bg-gray-100 border-2 border-dashed border-gray-300'
                  }`}
                >
                  {day.completed && (
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className={`text-sm font-medium ${day.completed ? 'text-gray-800' : 'text-gray-400'}`}>
                  {day.day}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm text-gray-600">Great</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-sm text-gray-600">Good</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="text-sm text-gray-600">Okay</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500" />
              <span className="text-sm text-gray-600">Low</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid sm:grid-cols-3 gap-4 mt-8">
          <button className="p-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 font-medium">
            <Brain className="w-5 h-5" />
            Start Check-in
          </button>
          <button className="p-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 font-medium">
            <Activity className="w-5 h-5" />
            Log Activity
          </button>
          <button className="p-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 font-medium">
            <Moon className="w-5 h-5" />
            Log Sleep
          </button>
        </div>
      </div>
    </section>
  );
};

export default DashboardStats;

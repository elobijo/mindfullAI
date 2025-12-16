import React, { useState, useEffect } from 'react';
import { Activity, Footprints, Heart, Moon, Flame, TrendingUp, Plus, Clock, Dumbbell, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import useAuth from '@/hooks/useAuth';

interface WorkoutEntry {
  id: string;
  workout_type: string;
  duration: number;
  calories: number;
  logged_at: string;
}

const FitnessTracker: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'workouts' | 'sleep'>('overview');
  const [showAddWorkout, setShowAddWorkout] = useState(false);
  const [workoutType, setWorkoutType] = useState('');
  const [workoutDuration, setWorkoutDuration] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [workouts, setWorkouts] = useState<WorkoutEntry[]>([
    { id: '1', workout_type: 'Running', duration: 30, calories: 320, logged_at: new Date().toISOString() },
    { id: '2', workout_type: 'Yoga', duration: 45, calories: 180, logged_at: new Date(Date.now() - 86400000).toISOString() },
    { id: '3', workout_type: 'Strength Training', duration: 50, calories: 400, logged_at: new Date(Date.now() - 172800000).toISOString() },
  ]);

  const stats = {
    steps: 8432,
    stepsGoal: 10000,
    heartRate: 72,
    hrvScore: 45,
    sleepHours: 7.5,
    sleepGoal: 8,
    calories: 1850,
    caloriesGoal: 2200,
    activeMinutes: 45,
    activeGoal: 60,
    stressLevel: 'Low',
  };

  const weeklySteps = [6500, 8200, 7800, 9100, 8432, 0, 0];
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const sleepData = [
    { day: 'Mon', hours: 7.2, quality: 85 },
    { day: 'Tue', hours: 6.5, quality: 72 },
    { day: 'Wed', hours: 8.1, quality: 92 },
    { day: 'Thu', hours: 7.8, quality: 88 },
    { day: 'Fri', hours: 7.5, quality: 85 },
  ];

  const workoutTypes = ['Running', 'Walking', 'Cycling', 'Yoga', 'Strength Training', 'Swimming', 'HIIT', 'Meditation'];

  // Fetch workouts when authenticated
  useEffect(() => {
    const fetchWorkouts = async () => {
      if (!isAuthenticated || !user) return;

      setIsFetching(true);
      try {
        const { data, error } = await supabase
          .from('fitness_logs')
          .select('*')
          .eq('user_id', user.id)
          .eq('log_type', 'workout')
          .order('logged_at', { ascending: false })
          .limit(10);

        if (error) throw error;
        
        if (data && data.length > 0) {
          setWorkouts(data);
        }
      } catch (err) {
        console.error('Error fetching workouts:', err);
      } finally {
        setIsFetching(false);
      }
    };

    fetchWorkouts();
  }, [isAuthenticated, user]);

  const handleAddWorkout = async () => {
    if (!workoutType || !workoutDuration) return;

    setIsLoading(true);

    const caloriesPerMin: { [key: string]: number } = {
      'Running': 10, 'Walking': 5, 'Cycling': 8, 'Yoga': 4,
      'Strength Training': 8, 'Swimming': 9, 'HIIT': 12, 'Meditation': 2
    };

    const duration = parseInt(workoutDuration);
    const calories = Math.round(duration * (caloriesPerMin[workoutType] || 6));

    try {
      if (isAuthenticated && user) {
        const { data, error } = await supabase
          .from('fitness_logs')
          .insert({
            user_id: user.id,
            log_type: 'workout',
            workout_type: workoutType,
            duration: duration,
            calories: calories,
            logged_at: new Date().toISOString(),
          })
          .select()
          .single();

        if (error) throw error;

        if (data) {
          setWorkouts([data, ...workouts]);
        }
      } else {
        // For non-authenticated users
        const newWorkout: WorkoutEntry = {
          id: Date.now().toString(),
          workout_type: workoutType,
          duration: duration,
          calories: calories,
          logged_at: new Date().toISOString(),
        };
        setWorkouts([newWorkout, ...workouts]);
      }

      setShowAddWorkout(false);
      setWorkoutType('');
      setWorkoutDuration('');
    } catch (err) {
      console.error('Error adding workout:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const getStressColor = (level: string) => {
    switch (level) {
      case 'Low': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'High': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50/30 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 rounded-full mb-4">
            <Activity className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-700">Fitness & Wellness</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Track Your Physical Health
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Monitor your fitness metrics and understand how physical activity impacts your mental wellness.
            {!isAuthenticated && (
              <span className="block mt-2 text-sm text-blue-600">
                Sign in to save your workouts and sync across devices.
              </span>
            )}
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-gray-100 rounded-xl p-1">
            {[
              { id: 'overview', label: 'Overview', icon: Activity },
              { id: 'workouts', label: 'Workouts', icon: Dumbbell },
              { id: 'sleep', label: 'Sleep', icon: Moon },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Steps Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <Footprints className="w-6 h-6 text-blue-600" />
                </div>
                <span className="text-sm text-gray-500">Today</span>
              </div>
              <p className="text-3xl font-bold text-gray-800 mb-1">{stats.steps.toLocaleString()}</p>
              <p className="text-sm text-gray-500 mb-3">of {stats.stepsGoal.toLocaleString()} steps</p>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((stats.steps / stats.stepsGoal) * 100, 100)}%` }}
                />
              </div>
            </div>

            {/* Heart Rate Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-red-100 rounded-xl">
                  <Heart className="w-6 h-6 text-red-500" />
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStressColor(stats.stressLevel)}`}>
                  {stats.stressLevel} Stress
                </span>
              </div>
              <p className="text-3xl font-bold text-gray-800 mb-1">{stats.heartRate} <span className="text-lg font-normal text-gray-500">bpm</span></p>
              <p className="text-sm text-gray-500 mb-3">Resting heart rate</p>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-500">HRV Score:</span>
                <span className="font-semibold text-green-600">{stats.hrvScore}ms</span>
                <TrendingUp className="w-4 h-4 text-green-500" />
              </div>
            </div>

            {/* Sleep Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-purple-100 rounded-xl">
                  <Moon className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-sm text-gray-500">Last night</span>
              </div>
              <p className="text-3xl font-bold text-gray-800 mb-1">{stats.sleepHours} <span className="text-lg font-normal text-gray-500">hrs</span></p>
              <p className="text-sm text-gray-500 mb-3">of {stats.sleepGoal} hr goal</p>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-purple-600 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((stats.sleepHours / stats.sleepGoal) * 100, 100)}%` }}
                />
              </div>
            </div>

            {/* Calories Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-orange-100 rounded-xl">
                  <Flame className="w-6 h-6 text-orange-500" />
                </div>
                <span className="text-sm text-gray-500">Today</span>
              </div>
              <p className="text-3xl font-bold text-gray-800 mb-1">{stats.calories.toLocaleString()}</p>
              <p className="text-sm text-gray-500 mb-3">of {stats.caloriesGoal.toLocaleString()} cal</p>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((stats.calories / stats.caloriesGoal) * 100, 100)}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Weekly Steps Chart */}
        {activeTab === 'overview' && (
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Weekly Activity</h3>
            <div className="flex items-end justify-between gap-2 h-48">
              {weeklySteps.map((steps, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex flex-col items-center">
                    <span className="text-xs text-gray-500 mb-1">{steps > 0 ? steps.toLocaleString() : '-'}</span>
                    <div
                      className={`w-full rounded-t-lg transition-all duration-500 ${
                        steps >= stats.stepsGoal
                          ? 'bg-gradient-to-t from-green-500 to-green-400'
                          : steps > 0
                          ? 'bg-gradient-to-t from-blue-500 to-blue-400'
                          : 'bg-gray-200'
                      }`}
                      style={{ height: `${steps > 0 ? Math.max((steps / stats.stepsGoal) * 140, 20) : 20}px` }}
                    />
                  </div>
                  <span className={`text-sm font-medium ${index === 4 ? 'text-blue-600' : 'text-gray-500'}`}>
                    {weekDays[index]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Workouts Tab */}
        {activeTab === 'workouts' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800">Recent Workouts</h3>
              <button
                onClick={() => setShowAddWorkout(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Workout
              </button>
            </div>

            {/* Add Workout Form */}
            {showAddWorkout && (
              <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
                <h4 className="font-medium text-gray-800 mb-4">Log New Workout</h4>
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Workout Type</label>
                    <select
                      value={workoutType}
                      onChange={(e) => setWorkoutType(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select type</option>
                      {workoutTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes)</label>
                    <input
                      type="number"
                      value={workoutDuration}
                      onChange={(e) => setWorkoutDuration(e.target.value)}
                      placeholder="30"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleAddWorkout}
                    disabled={!workoutType || !workoutDuration || isLoading}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                    Save Workout
                  </button>
                  <button
                    onClick={() => setShowAddWorkout(false)}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Workout List */}
            {isFetching ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
              </div>
            ) : (
              <div className="space-y-3">
                {workouts.map((workout) => (
                  <div key={workout.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white rounded-xl shadow-sm">
                        <Dumbbell className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{workout.workout_type}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(workout.logged_at).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-gray-600">
                          <Clock className="w-4 h-4" />
                          <span className="font-medium">{workout.duration} min</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-orange-600">
                          <Flame className="w-4 h-4" />
                          <span className="font-medium">{workout.calories} cal</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Sleep Tab */}
        {activeTab === 'sleep' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Sleep Analysis</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Sleep Duration Chart */}
              <div>
                <h4 className="text-sm font-medium text-gray-600 mb-4">Sleep Duration (hours)</h4>
                <div className="space-y-3">
                  {sleepData.map((day) => (
                    <div key={day.day} className="flex items-center gap-4">
                      <span className="w-10 text-sm font-medium text-gray-600">{day.day}</span>
                      <div className="flex-1 h-6 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-end pr-2"
                          style={{ width: `${(day.hours / 10) * 100}%` }}
                        >
                          <span className="text-xs text-white font-medium">{day.hours}h</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sleep Quality */}
              <div>
                <h4 className="text-sm font-medium text-gray-600 mb-4">Sleep Quality Score</h4>
                <div className="space-y-3">
                  {sleepData.map((day) => (
                    <div key={day.day} className="flex items-center gap-4">
                      <span className="w-10 text-sm font-medium text-gray-600">{day.day}</span>
                      <div className="flex-1 h-6 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full flex items-center justify-end pr-2 ${
                            day.quality >= 85
                              ? 'bg-gradient-to-r from-green-400 to-emerald-500'
                              : day.quality >= 70
                              ? 'bg-gradient-to-r from-yellow-400 to-orange-400'
                              : 'bg-gradient-to-r from-red-400 to-pink-500'
                          }`}
                          style={{ width: `${day.quality}%` }}
                        >
                          <span className="text-xs text-white font-medium">{day.quality}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sleep Insights */}
            <div className="mt-8 p-4 bg-purple-50 rounded-xl border border-purple-100">
              <h4 className="font-medium text-purple-800 mb-2">Sleep Insights</h4>
              <p className="text-sm text-purple-700">
                Your average sleep duration this week is 7.4 hours with an 84% quality score. 
                Consider going to bed 30 minutes earlier to reach your 8-hour goal. 
                Better sleep can significantly improve your stress resilience and mood.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FitnessTracker;

import React, { useState } from 'react';
import { Headphones, Play, Pause, Clock, Star, Filter, Search, Heart, Volume2 } from 'lucide-react';

interface Meditation {
  id: number;
  title: string;
  category: string;
  duration: number;
  instructor: string;
  rating: number;
  plays: number;
  image: string;
  description: string;
  isFavorite: boolean;
}

const MeditationLibrary: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [meditations, setMeditations] = useState<Meditation[]>([
    {
      id: 1,
      title: 'Morning Calm',
      category: 'Morning',
      duration: 10,
      instructor: 'Sarah Chen',
      rating: 4.9,
      plays: 12500,
      image: 'https://d64gsuwffb70l.cloudfront.net/6941a339e30032df760b07f9_1765909454597_3463e263.jpg',
      description: 'Start your day with peace and intention',
      isFavorite: false,
    },
    {
      id: 2,
      title: 'Anxiety Relief',
      category: 'Anxiety',
      duration: 15,
      instructor: 'Dr. Michael Ross',
      rating: 4.8,
      plays: 28000,
      image: 'https://d64gsuwffb70l.cloudfront.net/6941a339e30032df760b07f9_1765909452943_3d22e38a.jpg',
      description: 'Gentle guidance to ease anxious thoughts',
      isFavorite: true,
    },
    {
      id: 3,
      title: 'Deep Sleep Journey',
      category: 'Sleep',
      duration: 30,
      instructor: 'Emma Williams',
      rating: 4.9,
      plays: 45000,
      image: 'https://d64gsuwffb70l.cloudfront.net/6941a339e30032df760b07f9_1765909453191_cf06def5.jpg',
      description: 'Drift into restful, restorative sleep',
      isFavorite: false,
    },
    {
      id: 4,
      title: 'Focus & Clarity',
      category: 'Focus',
      duration: 12,
      instructor: 'James Park',
      rating: 4.7,
      plays: 18000,
      image: 'https://d64gsuwffb70l.cloudfront.net/6941a339e30032df760b07f9_1765909453013_956035c4.jpg',
      description: 'Sharpen your mind for peak performance',
      isFavorite: false,
    },
    {
      id: 5,
      title: 'Trauma Healing',
      category: 'Trauma',
      duration: 20,
      instructor: 'Dr. Lisa Thompson',
      rating: 4.9,
      plays: 15000,
      image: 'https://d64gsuwffb70l.cloudfront.net/6941a339e30032df760b07f9_1765909459870_a0e58045.png',
      description: 'Gentle, trauma-informed healing practice',
      isFavorite: true,
    },
    {
      id: 6,
      title: 'Stress Release',
      category: 'Stress',
      duration: 15,
      instructor: 'Sarah Chen',
      rating: 4.8,
      plays: 32000,
      image: 'https://d64gsuwffb70l.cloudfront.net/6941a339e30032df760b07f9_1765909457705_a0cb24de.jpg',
      description: 'Let go of tension and find peace',
      isFavorite: false,
    },
  ]);

  const categories = ['All', 'Morning', 'Anxiety', 'Sleep', 'Focus', 'Trauma', 'Stress'];

  const toggleFavorite = (id: number) => {
    setMeditations(meditations.map(m =>
      m.id === id ? { ...m, isFavorite: !m.isFavorite } : m
    ));
  };

  const togglePlay = (id: number) => {
    setPlayingId(playingId === id ? null : id);
  };

  const filteredMeditations = meditations.filter(m => {
    const matchesSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         m.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || m.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatPlays = (plays: number): string => {
    if (plays >= 1000) {
      return `${(plays / 1000).toFixed(1)}k`;
    }
    return plays.toString();
  };

  return (
    <section className="py-16 bg-gradient-to-b from-purple-50/30 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 rounded-full mb-4">
            <Headphones className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-medium text-indigo-700">Guided Meditations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Find Your Inner Peace
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our library of guided meditations designed to support your mental health journey.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search meditations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
            <Filter className="w-5 h-5 text-gray-400 flex-shrink-0" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Meditation Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMeditations.map((meditation) => (
            <div
              key={meditation.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={meditation.image}
                  alt={meditation.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Play Button */}
                <button
                  onClick={() => togglePlay(meditation.id)}
                  className="absolute bottom-4 left-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all shadow-lg"
                >
                  {playingId === meditation.id ? (
                    <Pause className="w-5 h-5 text-indigo-600" />
                  ) : (
                    <Play className="w-5 h-5 text-indigo-600 ml-0.5" />
                  )}
                </button>

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(meditation.id)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all"
                >
                  <Heart
                    className={`w-5 h-5 transition-colors ${
                      meditation.isFavorite ? 'text-red-500 fill-red-500' : 'text-gray-400'
                    }`}
                  />
                </button>

                {/* Duration Badge */}
                <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full flex items-center gap-1">
                  <Clock className="w-3 h-3 text-white" />
                  <span className="text-xs text-white font-medium">{meditation.duration} min</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs font-medium rounded-full">
                    {meditation.category}
                  </span>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-medium text-gray-700">{meditation.rating}</span>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-1">{meditation.title}</h3>
                <p className="text-sm text-gray-500 mb-3">{meditation.description}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">by {meditation.instructor}</span>
                  <span className="text-xs text-gray-400">{formatPlays(meditation.plays)} plays</span>
                </div>
              </div>

              {/* Now Playing Indicator */}
              {playingId === meditation.id && (
                <div className="px-5 pb-4">
                  <div className="flex items-center gap-3 p-3 bg-indigo-50 rounded-xl">
                    <Volume2 className="w-5 h-5 text-indigo-600 animate-pulse" />
                    <div className="flex-1">
                      <div className="h-1 bg-indigo-200 rounded-full overflow-hidden">
                        <div className="h-full w-1/3 bg-indigo-600 rounded-full animate-pulse" />
                      </div>
                    </div>
                    <span className="text-xs text-indigo-600 font-medium">Playing</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredMeditations.length === 0 && (
          <div className="text-center py-12">
            <Headphones className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No meditations found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Featured Section */}
        <div className="mt-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 sm:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                Start Your 7-Day Mindfulness Journey
              </h3>
              <p className="text-indigo-100 mb-6">
                Join thousands who have transformed their mental health with our guided program. 
                Daily meditations, progress tracking, and personalized recommendations.
              </p>
              <button className="px-8 py-4 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition-colors">
                Begin Free Trial
              </button>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6, 7].slice(0, 6).map((day) => (
                <div
                  key={day}
                  className={`aspect-square rounded-xl flex items-center justify-center font-bold text-lg ${
                    day <= 3 ? 'bg-white/20' : 'bg-white/10'
                  }`}
                >
                  Day {day}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeditationLibrary;

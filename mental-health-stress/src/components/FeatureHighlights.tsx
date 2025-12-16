import React from 'react';
import { Brain, Activity, Wind, Users, Shield, Sparkles, Heart, Moon, MessageSquare, Target } from 'lucide-react';

const FeatureHighlights: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Insights',
      description: 'Our AI analyzes your mood patterns, journal entries, and behaviors to provide personalized mental health insights.',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Activity,
      title: 'Fitness Tracking',
      description: 'Monitor steps, heart rate variability, sleep quality, and exercise to understand how physical health impacts your mood.',
      color: 'from-green-500 to-teal-500',
      bgColor: 'bg-green-50',
    },
    {
      icon: Wind,
      title: 'Breathing Exercises',
      description: 'Guided breathing techniques including box breathing and 4-7-8 to reduce anxiety and promote relaxation.',
      color: 'from-cyan-500 to-blue-500',
      bgColor: 'bg-cyan-50',
    },
    {
      icon: Heart,
      title: 'Mood Tracking',
      description: 'Daily check-ins to track your emotional state, energy levels, and contributing factors over time.',
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-50',
    },
    {
      icon: Moon,
      title: 'Guided Meditations',
      description: 'Library of meditations for anxiety, sleep, focus, and trauma recovery led by expert instructors.',
      color: 'from-indigo-500 to-purple-500',
      bgColor: 'bg-indigo-50',
    },
    {
      icon: Users,
      title: 'Therapist Matching',
      description: 'Connect with licensed therapists who specialize in your specific needs with easy online booking.',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
    },
    {
      icon: MessageSquare,
      title: 'Community Support',
      description: 'Join moderated peer support groups to share experiences and find understanding from others.',
      color: 'from-orange-500 to-amber-500',
      bgColor: 'bg-orange-50',
    },
    {
      icon: Shield,
      title: 'Crisis Resources',
      description: '24/7 access to crisis hotlines, grounding techniques, and immediate support when you need it most.',
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-50',
    },
    {
      icon: Target,
      title: 'Goal Setting',
      description: 'Set and track wellness goals with personalized recommendations to help you achieve them.',
      color: 'from-emerald-500 to-green-500',
      bgColor: 'bg-emerald-50',
    },
    {
      icon: Sparkles,
      title: 'Weekly Reports',
      description: 'Comprehensive weekly wellness reports combining all your data into actionable insights.',
      color: 'from-violet-500 to-purple-500',
      bgColor: 'bg-violet-50',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">Comprehensive Features</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need for Mental Wellness
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A complete toolkit combining AI technology, professional support, and evidence-based techniques 
            to support your mental health journey.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`${feature.bgColor} rounded-2xl p-6 hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 group`}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '50K+', label: 'Active Users' },
            { value: '500+', label: 'Licensed Therapists' },
            { value: '1M+', label: 'Meditations Played' },
            { value: '92%', label: 'Feel Better' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-gray-600 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureHighlights;

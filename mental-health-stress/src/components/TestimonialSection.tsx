import React, { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
  highlight: string;
}

const TestimonialSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah M.',
      role: 'Anxiety Recovery',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/6941a339e30032df760b07f9_1765909426994_797feaa2.png',
      content: 'MindfulAI has been a game-changer for my anxiety. The breathing exercises and AI insights helped me understand my triggers and develop coping strategies. I feel more in control of my mental health than ever before.',
      rating: 5,
      highlight: 'Reduced anxiety by 70%',
    },
    {
      id: 2,
      name: 'Michael R.',
      role: 'Depression Recovery',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/6941a339e30032df760b07f9_1765909433431_ea22fd3a.png',
      content: 'After struggling with depression for years, finding MindfulAI was like finding a light in the darkness. The mood tracking helped me see patterns I never noticed, and the therapist matching connected me with the perfect professional.',
      rating: 5,
      highlight: 'Found the right therapist',
    },
    {
      id: 3,
      name: 'Emily W.',
      role: 'Stress Management',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/6941a339e30032df760b07f9_1765909429041_0fb5fd4f.png',
      content: 'As a busy professional, I needed something that fit into my hectic schedule. The quick meditations and fitness tracking integration helped me maintain balance. My stress levels have dropped significantly.',
      rating: 5,
      highlight: 'Better work-life balance',
    },
    {
      id: 4,
      name: 'David K.',
      role: 'PTSD Recovery',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/6941a339e30032df760b07f9_1765909424984_6637c16f.jpg',
      content: 'The trauma-informed approach and crisis resources gave me the support I needed during my darkest moments. The grounding exercises have become an essential part of my recovery toolkit.',
      rating: 5,
      highlight: 'Effective crisis support',
    },
    {
      id: 5,
      name: 'Lisa T.',
      role: 'Sleep Improvement',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/6941a339e30032df760b07f9_1765909426623_b1f9f83e.jpg',
      content: 'I used to struggle with insomnia for months. The sleep meditations and the 4-7-8 breathing technique have transformed my nights. I now fall asleep within 15 minutes and wake up refreshed.',
      rating: 5,
      highlight: 'Sleep quality improved 80%',
    },
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm mb-4">
            <Quote className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">Success Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Real People, Real Results
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from members of our community who have transformed their mental health journey with MindfulAI.
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <img
                    src={testimonials[activeIndex].avatar}
                    alt={testimonials[activeIndex].name}
                    className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl object-cover"
                  />
                  <div className="absolute -bottom-2 -right-2 px-3 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-medium rounded-full">
                    {testimonials[activeIndex].highlight}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                <Quote className="w-10 h-10 text-purple-200 mb-4 mx-auto md:mx-0" />
                <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-6">
                  "{testimonials[activeIndex].content}"
                </p>
                <div className="flex items-center justify-center md:justify-start gap-1 mb-2">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="font-semibold text-gray-800">{testimonials[activeIndex].name}</p>
                <p className="text-sm text-gray-500">{testimonials[activeIndex].role}</p>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-6 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-6 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === activeIndex
                  ? 'bg-purple-600 w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* Mini Testimonials Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
          {[
            { stat: '4.9/5', label: 'App Store Rating' },
            { stat: '50K+', label: 'Active Users' },
            { stat: '92%', label: 'Report Improvement' },
            { stat: '24/7', label: 'Support Available' },
          ].map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-6 text-center shadow-sm">
              <p className="text-2xl font-bold text-purple-600">{item.stat}</p>
              <p className="text-sm text-gray-600">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;

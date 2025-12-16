import React, { useState, useEffect } from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
import FeatureHighlights from './FeatureHighlights';
import DashboardStats from './DashboardStats';
import MoodTracker from './MoodTracker';
import FitnessTracker from './FitnessTracker';
import BreathingExercise from './BreathingExercise';
import MeditationLibrary from './MeditationLibrary';
import TherapistMatching from './TherapistMatching';
import CommunityForum from './CommunityForum';
import CrisisSupport from './CrisisSupport';
import AIInsights from './AIInsights';
import AIJournalAnalysis from './AIJournalAnalysis';
import TestimonialSection from './TestimonialSection';
import Footer from './Footer';

const AppLayout: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    
    // Scroll to section
    const sectionMap: { [key: string]: string } = {
      home: 'hero-section',
      dashboard: 'dashboard-section',
      journal: 'mood-section',
      fitness: 'fitness-section',
      meditations: 'meditation-section',
      therapists: 'therapist-section',
      community: 'community-section',
    };

    const targetId = sectionMap[section];
    if (targetId) {
      const element = document.getElementById(targetId);
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header onNavigate={handleNavigate} activeSection={activeSection} />

      {/* Main Content */}
      <main className="pt-16">
        {/* Hero Section */}
        <div id="hero-section">
          <HeroSection onNavigate={handleNavigate} />
        </div>

        {/* Feature Highlights */}
        <div id="features-section">
          <FeatureHighlights />
        </div>

        {/* Dashboard Stats */}
        <div id="dashboard-section">
          <DashboardStats />
        </div>


        {/* AI Insights */}
        <div id="insights-section">
          <AIInsights />
        </div>

        {/* Mood Tracker / Journal */}
        <div id="mood-section">
          <MoodTracker />
        </div>

        {/* AI Journal Analysis */}
        <div id="ai-journal-section">
          <AIJournalAnalysis />
        </div>

        {/* Fitness Tracker */}
        <div id="fitness-section">
          <FitnessTracker />
        </div>

        {/* Breathing Exercise */}
        <div id="breathing-section">
          <BreathingExercise />
        </div>

        {/* Meditation Library */}
        <div id="meditation-section">
          <MeditationLibrary />
        </div>

        {/* Therapist Matching */}
        <div id="therapist-section">
          <TherapistMatching />
        </div>

        {/* Community Forum */}
        <div id="community-section">
          <CommunityForum />
        </div>

        {/* Crisis Support */}
        <div id="crisis-section">
          <CrisisSupport />
        </div>

        {/* Testimonials */}
        <div id="testimonials-section">
          <TestimonialSection />
        </div>
      </main>


      {/* Footer */}
      <Footer />

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 flex items-center justify-center z-40"
          aria-label="Scroll to top"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}

      {/* Global Styles */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #7c3aed);
        }
      `}</style>
    </div>
  );
};

export default AppLayout;

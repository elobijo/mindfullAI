import React, { useState } from 'react';
import { Phone, MessageCircle, AlertTriangle, Heart, ExternalLink, Shield, Clock, MapPin } from 'lucide-react';

const CrisisSupport: React.FC = () => {
  const [showGroundingExercise, setShowGroundingExercise] = useState(false);
  const [groundingStep, setGroundingStep] = useState(0);

  const crisisLines = [
    {
      name: 'National Suicide Prevention Lifeline',
      phone: '988',
      description: '24/7 free and confidential support',
      available: '24/7',
      country: 'USA',
    },
    {
      name: 'Crisis Text Line',
      phone: 'Text HOME to 741741',
      description: 'Free crisis counseling via text',
      available: '24/7',
      country: 'USA',
    },
    {
      name: 'SAMHSA National Helpline',
      phone: '1-800-662-4357',
      description: 'Treatment referrals and information',
      available: '24/7',
      country: 'USA',
    },
    {
      name: 'Veterans Crisis Line',
      phone: '988, Press 1',
      description: 'Support for veterans and their families',
      available: '24/7',
      country: 'USA',
    },
  ];

  const groundingSteps = [
    { sense: 'SEE', instruction: 'Name 5 things you can see around you', count: 5, color: 'from-blue-400 to-blue-600' },
    { sense: 'TOUCH', instruction: 'Name 4 things you can physically feel', count: 4, color: 'from-green-400 to-green-600' },
    { sense: 'HEAR', instruction: 'Name 3 things you can hear right now', count: 3, color: 'from-purple-400 to-purple-600' },
    { sense: 'SMELL', instruction: 'Name 2 things you can smell', count: 2, color: 'from-orange-400 to-orange-600' },
    { sense: 'TASTE', instruction: 'Name 1 thing you can taste', count: 1, color: 'from-pink-400 to-pink-600' },
  ];

  const quickCopingTips = [
    { title: 'Deep Breathing', description: 'Take 5 slow, deep breaths. Inhale for 4 counts, hold for 4, exhale for 4.' },
    { title: 'Cold Water', description: 'Splash cold water on your face or hold ice cubes to activate your dive reflex.' },
    { title: 'Movement', description: 'Do 10 jumping jacks or walk around the room to release tension.' },
    { title: 'Safe Place', description: 'Visualize a place where you feel completely safe and peaceful.' },
  ];

  const startGrounding = () => {
    setShowGroundingExercise(true);
    setGroundingStep(0);
  };

  const nextGroundingStep = () => {
    if (groundingStep < groundingSteps.length - 1) {
      setGroundingStep(groundingStep + 1);
    } else {
      setShowGroundingExercise(false);
      setGroundingStep(0);
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-red-50/30 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Emergency Banner */}
        <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl p-6 mb-12 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-xl">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Need Immediate Help?</h2>
                <p className="text-red-100">If you're in crisis, please reach out. You're not alone.</p>
              </div>
            </div>
            <a
              href="tel:988"
              className="px-8 py-4 bg-white text-red-600 font-bold rounded-xl hover:bg-red-50 transition-colors flex items-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Call 988 Now
            </a>
          </div>
        </div>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 rounded-full mb-4">
            <Shield className="w-4 h-4 text-red-600" />
            <span className="text-sm font-medium text-red-700">Crisis Resources</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            You Matter. Help is Available.
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Whether you're in crisis or just need someone to talk to, these resources are here for you 24/7.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Crisis Hotlines */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Phone className="w-5 h-5 text-red-500" />
              Crisis Hotlines
            </h3>
            <div className="space-y-4">
              {crisisLines.map((line, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-800">{line.name}</h4>
                      <p className="text-sm text-gray-500 mb-2">{line.description}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {line.available}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {line.country}
                        </span>
                      </div>
                    </div>
                    <a
                      href={`tel:${line.phone.replace(/\D/g, '')}`}
                      className="px-4 py-2 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 transition-colors text-sm whitespace-nowrap"
                    >
                      {line.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <a
              href="https://findahelpline.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 mt-4 text-blue-600 hover:text-blue-700 font-medium"
            >
              Find helplines in your country
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Grounding Exercise */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Heart className="w-5 h-5 text-pink-500" />
              5-4-3-2-1 Grounding Technique
            </h3>
            
            {!showGroundingExercise ? (
              <div>
                <p className="text-gray-600 mb-6">
                  This technique helps bring you back to the present moment when you're feeling overwhelmed, 
                  anxious, or disconnected. It uses your five senses to ground you.
                </p>
                <div className="grid grid-cols-5 gap-2 mb-6">
                  {groundingSteps.map((step, index) => (
                    <div
                      key={index}
                      className={`aspect-square rounded-xl bg-gradient-to-br ${step.color} flex flex-col items-center justify-center text-white`}
                    >
                      <span className="text-2xl font-bold">{step.count}</span>
                      <span className="text-xs">{step.sense}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={startGrounding}
                  className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
                >
                  Start Grounding Exercise
                </button>
              </div>
            ) : (
              <div className="text-center">
                <div className={`w-32 h-32 mx-auto rounded-full bg-gradient-to-br ${groundingSteps[groundingStep].color} flex flex-col items-center justify-center text-white mb-6`}>
                  <span className="text-4xl font-bold">{groundingSteps[groundingStep].count}</span>
                  <span className="text-sm">{groundingSteps[groundingStep].sense}</span>
                </div>
                <p className="text-xl font-medium text-gray-800 mb-6">
                  {groundingSteps[groundingStep].instruction}
                </p>
                <p className="text-sm text-gray-500 mb-6">
                  Take your time. There's no rush.
                </p>
                <div className="flex gap-3 justify-center">
                  <button
                    onClick={() => setShowGroundingExercise(false)}
                    className="px-6 py-3 bg-gray-100 text-gray-600 font-medium rounded-xl hover:bg-gray-200 transition-colors"
                  >
                    Exit
                  </button>
                  <button
                    onClick={nextGroundingStep}
                    className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-xl hover:shadow-lg transition-all"
                  >
                    {groundingStep < groundingSteps.length - 1 ? 'Next' : 'Complete'}
                  </button>
                </div>
                {/* Progress */}
                <div className="flex justify-center gap-2 mt-6">
                  {groundingSteps.map((_, index) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index <= groundingStep ? 'bg-purple-500' : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Coping Tips */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
          <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">Quick Coping Strategies</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickCopingTips.map((tip, index) => (
              <div key={index} className="bg-white rounded-xl p-5 shadow-sm">
                <h4 className="font-semibold text-gray-800 mb-2">{tip.title}</h4>
                <p className="text-sm text-gray-600">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Safety Plan Prompt */}
        <div className="mt-12 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
            <MessageCircle className="w-12 h-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Create Your Safety Plan</h3>
            <p className="text-gray-600 mb-6">
              A safety plan is a personalized, practical plan that includes ways to recognize warning signs, 
              coping strategies, and people to contact during a crisis.
            </p>
            <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors">
              Build My Safety Plan
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CrisisSupport;

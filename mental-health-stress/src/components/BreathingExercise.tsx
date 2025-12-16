import React, { useState, useEffect, useRef } from 'react';
import { Wind, Play, Pause, RotateCcw, Check, Info } from 'lucide-react';

interface BreathingPattern {
  id: string;
  name: string;
  description: string;
  inhale: number;
  hold1: number;
  exhale: number;
  hold2: number;
  cycles: number;
  benefit: string;
}

const BreathingExercise: React.FC = () => {
  const [selectedPattern, setSelectedPattern] = useState<BreathingPattern | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold1' | 'exhale' | 'hold2'>('inhale');
  const [timeLeft, setTimeLeft] = useState(0);
  const [currentCycle, setCurrentCycle] = useState(1);
  const [completed, setCompleted] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const patterns: BreathingPattern[] = [
    {
      id: 'box',
      name: 'Box Breathing',
      description: 'Equal duration for all phases. Great for focus and calm.',
      inhale: 4,
      hold1: 4,
      exhale: 4,
      hold2: 4,
      cycles: 4,
      benefit: 'Reduces stress and improves concentration',
    },
    {
      id: '478',
      name: '4-7-8 Technique',
      description: 'Dr. Weil\'s relaxing breath for sleep and anxiety.',
      inhale: 4,
      hold1: 7,
      exhale: 8,
      hold2: 0,
      cycles: 4,
      benefit: 'Promotes sleep and reduces anxiety',
    },
    {
      id: 'calm',
      name: 'Calming Breath',
      description: 'Extended exhale activates parasympathetic system.',
      inhale: 4,
      hold1: 2,
      exhale: 6,
      hold2: 0,
      cycles: 6,
      benefit: 'Activates relaxation response',
    },
    {
      id: 'energize',
      name: 'Energizing Breath',
      description: 'Quick inhales with longer holds for energy.',
      inhale: 2,
      hold1: 4,
      exhale: 2,
      hold2: 0,
      cycles: 8,
      benefit: 'Increases alertness and energy',
    },
  ];

  const getPhaseTime = (pattern: BreathingPattern, currentPhase: string): number => {
    switch (currentPhase) {
      case 'inhale': return pattern.inhale;
      case 'hold1': return pattern.hold1;
      case 'exhale': return pattern.exhale;
      case 'hold2': return pattern.hold2;
      default: return 0;
    }
  };

  const getNextPhase = (currentPhase: string, pattern: BreathingPattern): { phase: 'inhale' | 'hold1' | 'exhale' | 'hold2'; newCycle: boolean } => {
    switch (currentPhase) {
      case 'inhale':
        return pattern.hold1 > 0 ? { phase: 'hold1', newCycle: false } : { phase: 'exhale', newCycle: false };
      case 'hold1':
        return { phase: 'exhale', newCycle: false };
      case 'exhale':
        return pattern.hold2 > 0 ? { phase: 'hold2', newCycle: false } : { phase: 'inhale', newCycle: true };
      case 'hold2':
        return { phase: 'inhale', newCycle: true };
      default:
        return { phase: 'inhale', newCycle: false };
    }
  };

  const getPhaseInstruction = (currentPhase: string): string => {
    switch (currentPhase) {
      case 'inhale': return 'Breathe In';
      case 'hold1': return 'Hold';
      case 'exhale': return 'Breathe Out';
      case 'hold2': return 'Hold';
      default: return '';
    }
  };

  const getPhaseColor = (currentPhase: string): string => {
    switch (currentPhase) {
      case 'inhale': return 'from-blue-400 to-cyan-400';
      case 'hold1': return 'from-purple-400 to-pink-400';
      case 'exhale': return 'from-teal-400 to-green-400';
      case 'hold2': return 'from-orange-400 to-yellow-400';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  useEffect(() => {
    if (isActive && selectedPattern) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            const { phase: nextPhase, newCycle } = getNextPhase(phase, selectedPattern);
            
            if (newCycle) {
              if (currentCycle >= selectedPattern.cycles) {
                setIsActive(false);
                setCompleted(true);
                return 0;
              }
              setCurrentCycle((c) => c + 1);
            }
            
            setPhase(nextPhase);
            return getPhaseTime(selectedPattern, nextPhase);
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, phase, currentCycle, selectedPattern]);

  const startExercise = (pattern: BreathingPattern) => {
    setSelectedPattern(pattern);
    setPhase('inhale');
    setTimeLeft(pattern.inhale);
    setCurrentCycle(1);
    setCompleted(false);
    setIsActive(true);
  };

  const togglePause = () => {
    setIsActive(!isActive);
  };

  const resetExercise = () => {
    setIsActive(false);
    setSelectedPattern(null);
    setPhase('inhale');
    setTimeLeft(0);
    setCurrentCycle(1);
    setCompleted(false);
  };

  const getCircleScale = (): number => {
    if (!selectedPattern || !isActive) return 1;
    const phaseTime = getPhaseTime(selectedPattern, phase);
    const progress = (phaseTime - timeLeft) / phaseTime;
    
    switch (phase) {
      case 'inhale':
        return 0.6 + (progress * 0.4);
      case 'exhale':
        return 1 - (progress * 0.4);
      default:
        return phase === 'hold1' ? 1 : 0.6;
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-white to-purple-50/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-100 rounded-full mb-4">
            <Wind className="w-4 h-4 text-teal-600" />
            <span className="text-sm font-medium text-teal-700">Breathing Exercises</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Calm Your Mind with Guided Breathing
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Scientifically-proven breathing techniques to reduce stress, anxiety, and promote relaxation.
          </p>
        </div>

        {!selectedPattern ? (
          /* Pattern Selection */
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {patterns.map((pattern) => (
              <button
                key={pattern.id}
                onClick={() => startExercise(pattern)}
                className="bg-white rounded-2xl shadow-lg p-6 text-left hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 border border-gray-100"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-blue-500 rounded-xl flex items-center justify-center mb-4">
                  <Wind className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{pattern.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{pattern.description}</p>
                <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
                  <span className="px-2 py-1 bg-gray-100 rounded">{pattern.inhale}s in</span>
                  {pattern.hold1 > 0 && <span className="px-2 py-1 bg-gray-100 rounded">{pattern.hold1}s hold</span>}
                  <span className="px-2 py-1 bg-gray-100 rounded">{pattern.exhale}s out</span>
                </div>
                <p className="text-xs text-teal-600 font-medium">{pattern.benefit}</p>
              </button>
            ))}
          </div>
        ) : completed ? (
          /* Completion Screen */
          <div className="max-w-md mx-auto text-center">
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Great Job!</h3>
              <p className="text-gray-600 mb-6">
                You completed {selectedPattern.cycles} cycles of {selectedPattern.name}. 
                Take a moment to notice how you feel.
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => startExercise(selectedPattern)}
                  className="px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
                >
                  Repeat Exercise
                </button>
                <button
                  onClick={resetExercise}
                  className="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-all"
                >
                  Choose Another
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Active Exercise */
          <div className="max-w-lg mx-auto">
            <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-800">{selectedPattern.name}</h3>
                <span className="text-sm text-gray-500">
                  Cycle {currentCycle} of {selectedPattern.cycles}
                </span>
              </div>

              {/* Breathing Circle */}
              <div className="relative w-64 h-64 mx-auto mb-8">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className={`w-48 h-48 rounded-full bg-gradient-to-br ${getPhaseColor(phase)} opacity-20 transition-transform duration-1000`}
                    style={{ transform: `scale(${getCircleScale()})` }}
                  />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className={`w-40 h-40 rounded-full bg-gradient-to-br ${getPhaseColor(phase)} opacity-40 transition-transform duration-1000`}
                    style={{ transform: `scale(${getCircleScale()})` }}
                  />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className={`w-32 h-32 rounded-full bg-gradient-to-br ${getPhaseColor(phase)} flex items-center justify-center transition-transform duration-1000`}
                    style={{ transform: `scale(${getCircleScale()})` }}
                  >
                    <div className="text-center text-white">
                      <p className="text-4xl font-bold">{timeLeft}</p>
                      <p className="text-sm font-medium opacity-90">{getPhaseInstruction(phase)}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Phase Indicators */}
              <div className="flex justify-center gap-2 mb-8">
                {['inhale', 'hold1', 'exhale', 'hold2'].map((p) => {
                  const time = getPhaseTime(selectedPattern, p);
                  if (time === 0) return null;
                  return (
                    <div
                      key={p}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        phase === p
                          ? `bg-gradient-to-r ${getPhaseColor(p)} text-white`
                          : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {p === 'inhale' ? 'In' : p === 'exhale' ? 'Out' : 'Hold'} ({time}s)
                    </div>
                  );
                })}
              </div>

              {/* Controls */}
              <div className="flex justify-center gap-4">
                <button
                  onClick={togglePause}
                  className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center hover:shadow-lg transition-all"
                >
                  {isActive ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                </button>
                <button
                  onClick={resetExercise}
                  className="w-14 h-14 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center hover:bg-gray-200 transition-all"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
              </div>

              {/* Info */}
              <div className="mt-6 p-4 bg-blue-50 rounded-xl flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-blue-700 text-left">{selectedPattern.benefit}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default BreathingExercise;

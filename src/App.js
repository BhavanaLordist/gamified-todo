import React, { useState, useEffect } from 'react';
import { 
  Trophy, Zap, Target, Plus, Star, 
  CheckCircle, XCircle, Flame, 
  Crown, Award, Rocket
} from 'lucide-react';
import Confetti from 'react-confetti';

const GamifiedTodoApp = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Complete project proposal', done: false, xp: 10 },
    { id: 2, text: 'Review code changes', done: false, xp: 15 },
    { id: 3, text: 'Team standup meeting', done: false, xp: 5 }
  ]);
  
  const [input, setInput] = useState('');
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [streak, setStreak] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [animatedTaskId, setAnimatedTaskId] = useState(null);
  const [particles, setParticles] = useState([]);

  const completedTasks = tasks.filter(t => t.done).length;
  const progress = tasks.length > 0 ? (completedTasks / tasks.length) * 100 : 0;
  const xpToNextLevel = level * 100;

  // Generate particles for background
  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      speed: Math.random() * 0.5 + 0.2,
    }));
    setParticles(newParticles);
  }, []);

  const addTask = () => {
    if (input.trim()) {
      const newTask = {
        id: Date.now(),
        text: input,
        done: false,
        xp: Math.floor(Math.random() * 20) + 5
      };
      setTasks([...tasks, newTask]);
      setInput('');
    }
  };

  const toggleTask = (id) => {
    const task = tasks.find(t => t.id === id);
    const wasCompleted = task.done;
    
    setTasks(tasks.map(t => 
      t.id === id ? { ...t, done: !t.done } : t
    ));

    if (!wasCompleted) {
      // XP and streak logic
      setXp(prev => {
        const newXp = prev + task.xp;
        if (newXp >= xpToNextLevel) {
          setLevel(prevLevel => prevLevel + 1);
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 3000);
        }
        return newXp;
      });
      
      setStreak(prev => prev + 1);
      setAnimatedTaskId(id);
      setTimeout(() => setAnimatedTaskId(null), 1000);
    } else {
      setStreak(prev => Math.max(0, prev - 1));
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') addTask();
  };

  const getLevelColor = () => {
    if (level < 5) return 'from-blue-400 to-cyan-400';
    if (level < 10) return 'from-purple-400 to-pink-400';
    return 'from-yellow-400 to-orange-400';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animation: `float ${5/particle.speed}s infinite linear`,
            }}
          />
        ))}
        
        {/* Gradient Orbs */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      {/* Confetti */}
      {showConfetti && <Confetti recycle={false} numberOfPieces={500} />}

      <div className="relative z-10 max-w-4xl mx-auto p-4 md:p-6">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Rocket className="w-10 h-10 text-yellow-400 animate-bounce" />
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 text-transparent bg-clip-text">
              QuestDo
            </h1>
            <Crown className="w-10 h-10 text-yellow-400 animate-pulse" />
          </div>
          <p className="text-gray-300 text-lg mb-6">Turn tasks into adventures, level up as you progress!</p>
        </header>

        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5 hover:scale-105 transition-transform">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
                <Zap className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Current Streak</p>
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-orange-400" />
                  <p className="text-2xl font-bold text-white">{streak} days</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5 hover:scale-105 transition-transform">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20">
                <Award className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Level & XP</p>
                <p className="text-2xl font-bold text-white">
                  <span className={`bg-gradient-to-r ${getLevelColor()} text-transparent bg-clip-text`}>
                    Lvl {level}
                  </span>
                  <span className="text-gray-300 ml-2">{xp}/{xpToNextLevel} XP</span>
                </p>
              </div>
            </div>
            <div className="mt-3 h-2 bg-gray-700/50 rounded-full overflow-hidden">
              <div 
                className={`h-full bg-gradient-to-r ${getLevelColor()} rounded-full transition-all duration-500`}
                style={{ width: `${(xp % xpToNextLevel) / xpToNextLevel * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5 hover:scale-105 transition-transform">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20">
                <Target className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Progress</p>
                <p className="text-2xl font-bold text-white">
                  {completedTasks}/{tasks.length}
                </p>
                <p className="text-green-400 text-sm">{Math.round(progress)}% Complete</p>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Track */}
        <div className="mb-8 relative">
          <div className="h-32 bg-gradient-to-r from-gray-800/40 to-gray-900/40 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden relative">
            {/* Track Background */}
            <div className="absolute inset-0 flex items-center px-8">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="flex-1 h-1 bg-white/10 rounded-full" />
              ))}
            </div>
            
            {/* Progress Fill */}
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 transition-all duration-1000 ease-out rounded-3xl"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
            </div>

            {/* Character */}
            <div 
              className="absolute top-1/2 -translate-y-1/2 transition-all duration-1000 ease-out"
              style={{ left: `calc(${Math.min(progress, 98)}% - 40px)` }}
            >
              <div className={`text-5xl ${animatedTaskId ? 'animate-bounce' : 'animate-float'}`}>
                {progress < 50 ? '🚶' : progress < 90 ? '🏃' : '🚀'}
              </div>
            </div>

            {/* Finish Line */}
            <div className="absolute right-6 top-1/2 -translate-y-1/2">
              <div className="relative">
                <Trophy className="w-12 h-12 text-yellow-400 animate-pulse" />
                <div className="absolute inset-0 bg-yellow-400/30 blur-xl rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Add Task */}
        <div className="mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur opacity-50" />
            <div className="flex gap-3 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="What's your next quest?..."
                className="flex-1 px-6 py-4 bg-gray-900/80 backdrop-blur-lg border border-white/10 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
              <button
                onClick={addTask}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-bold hover:shadow-2xl hover:shadow-purple-500/50 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 group"
              >
                <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                Add Quest
              </button>
            </div>
          </div>
        </div>

        {/* Task List */}
        <div className="space-y-4">
          {tasks.map((task, index) => (
            <div
              key={task.id}
              className={`group bg-gradient-to-r from-gray-800/60 to-gray-900/60 backdrop-blur-lg border ${
                task.done ? 'border-green-500/30' : 'border-white/10'
              } rounded-2xl p-5 hover:scale-[1.02] transition-all duration-300 relative overflow-hidden ${
                animatedTaskId === task.id ? 'animate-celebrate' : ''
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* XP Badge */}
              <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                +{task.xp} XP
              </div>

              <div className="flex items-center gap-4">
                {/* Checkbox */}
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`flex-shrink-0 w-10 h-10 rounded-xl border-2 transition-all duration-300 ${
                    task.done
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 border-green-500 shadow-lg shadow-green-500/50'
                      : 'border-gray-500 hover:border-purple-500 hover:scale-110 bg-gray-800/50'
                  } flex items-center justify-center`}
                >
                  {task.done ? (
                    <CheckCircle className="w-6 h-6 text-white" />
                  ) : (
                    <div className="w-4 h-4 rounded bg-gray-600" />
                  )}
                </button>
                
                {/* Task Text */}
                <div className="flex-1">
                  <p className={`text-lg font-medium ${
                    task.done ? 'text-gray-400 line-through' : 'text-white'
                  }`}>
                    {task.text}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      {task.xp} XP
                    </span>
                    {task.done && (
                      <span className="text-xs text-green-400 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Completed
                      </span>
                    )}
                  </div>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => deleteTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-400 transition-all hover:scale-110 p-2"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>

              {/* Celebration Effect */}
              {animatedTaskId === task.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 pointer-events-none" />
              )}
            </div>
          ))}
        </div>

        {/* Victory Message */}
        {tasks.length > 0 && completedTasks === tasks.length && (
          <div className="mt-8 animate-fadeIn">
            <div className="bg-gradient-to-r from-yellow-500/20 via-pink-500/20 to-purple-500/20 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center">
              <div className="flex items-center justify-center gap-4 mb-4">
                <Trophy className="w-12 h-12 text-yellow-400 animate-bounce" />
                <h2 className="text-3xl font-bold text-white">
                  🎉 Mission Accomplished! 🏆
                </h2>
                <Trophy className="w-12 h-12 text-yellow-400 animate-bounce" />
              </div>
              <p className="text-gray-300 text-lg">
                You've completed all quests! Ready for the next challenge?
              </p>
              <div className="mt-4 flex items-center justify-center gap-2 text-yellow-300">
                <Star className="w-5 h-5" />
                <span className="font-bold">+{xp} Total XP Earned</span>
                <Star className="w-5 h-5" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Custom CSS */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0); }
          50% { transform: translateY(-20px) translateX(5px); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes celebrate {
          0%, 100% { transform: scale(1); box-shadow: 0 0 0 rgba(255, 215, 0, 0); }
          50% { transform: scale(1.03); box-shadow: 0 0 40px rgba(255, 215, 0, 0.4); }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
        
        .animate-celebrate {
          animation: celebrate 0.6s ease-in-out;
        }
        
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
};

export default GamifiedTodoApp;
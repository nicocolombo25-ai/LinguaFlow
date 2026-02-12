import React, { useState } from 'react';
import { Settings, Target, BookOpen, MessageCircle, BarChart2, Plus, X } from 'lucide-react';
import { Language, Proficiency, Mode, Goal } from '../types';

interface SidebarProps {
  language: Language;
  setLanguage: (l: Language) => void;
  proficiency: Proficiency;
  setProficiency: (p: Proficiency) => void;
  mode: Mode;
  setMode: (m: Mode) => void;
  goals: Goal[];
  setGoals: React.Dispatch<React.SetStateAction<Goal[]>>;
  currentView: 'chat' | 'dashboard';
  setCurrentView: (v: 'chat' | 'dashboard') => void;
  isOpen: boolean;
  setIsOpen: (o: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  language, setLanguage,
  proficiency, setProficiency,
  mode, setMode,
  goals, setGoals,
  currentView, setCurrentView,
  isOpen, setIsOpen
}) => {
  const [newGoalText, setNewGoalText] = useState('');

  const toggleGoal = (id: string) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  };

  const addGoal = () => {
    if (!newGoalText.trim()) return;
    const newGoal: Goal = {
      id: Date.now().toString(),
      text: newGoalText,
      completed: false
    };
    setGoals([...goals, newGoal]);
    setNewGoalText('');
  };

  const removeGoal = (id: string) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <div className={`
        fixed inset-y-0 left-0 z-30 w-72 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0
      `}>
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <div className="flex items-center gap-2 text-indigo-600">
            <BookOpen className="w-6 h-6" />
            <h1 className="text-xl font-bold tracking-tight">LinguaFlow</h1>
          </div>
          <button onClick={() => setIsOpen(false)} className="md:hidden text-gray-400">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Navigation */}
          <div className="space-y-1">
            <button
              onClick={() => setCurrentView('chat')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${currentView === 'chat' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <MessageCircle className="w-5 h-5" />
              <span className="font-medium">Tutor Chat</span>
            </button>
            <button
              onClick={() => setCurrentView('dashboard')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${currentView === 'dashboard' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <BarChart2 className="w-5 h-5" />
              <span className="font-medium">Progress</span>
            </button>
          </div>

          {/* Settings */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Settings</h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Target Language</label>
                <select 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="w-full text-sm border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                >
                  {Object.values(Language).map(l => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Proficiency</label>
                <select 
                  value={proficiency}
                  onChange={(e) => setProficiency(e.target.value as Proficiency)}
                  className="w-full text-sm border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                >
                  {Object.values(Proficiency).map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mode</label>
                <div className="flex bg-gray-100 p-1 rounded-lg">
                  {Object.values(Mode).map((m) => (
                    <button
                      key={m}
                      onClick={() => setMode(m)}
                      className={`flex-1 text-xs py-1.5 rounded-md font-medium transition-all ${mode === m ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                      {m === Mode.CASUAL ? 'Casual' : 'Lesson'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Goals */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Current Goals</h3>
              <Target className="w-4 h-4 text-gray-400" />
            </div>
            
            <ul className="space-y-2">
              {goals.map(goal => (
                <li key={goal.id} className="flex items-start gap-2 group">
                  <input
                    type="checkbox"
                    checked={goal.completed}
                    onChange={() => toggleGoal(goal.id)}
                    className="mt-1 h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded cursor-pointer"
                  />
                  <span className={`text-sm flex-1 ${goal.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                    {goal.text}
                  </span>
                  <button 
                    onClick={() => removeGoal(goal.id)}
                    className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex gap-2 mt-2">
              <input
                type="text"
                value={newGoalText}
                onChange={(e) => setNewGoalText(e.target.value)}
                placeholder="Add new goal..."
                className="flex-1 text-sm border border-gray-300 rounded-md px-2 py-1 focus:ring-indigo-500 focus:border-indigo-500"
                onKeyDown={(e) => e.key === 'Enter' && addGoal()}
              />
              <button 
                onClick={addGoal}
                className="bg-indigo-50 text-indigo-600 p-1 rounded-md hover:bg-indigo-100 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
              U
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">Student User</p>
              <p className="text-xs text-gray-500">{language} • {proficiency}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
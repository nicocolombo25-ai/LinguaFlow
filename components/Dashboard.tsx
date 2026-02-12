import React from 'react';
import { LearningStats } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, Book, Clock } from 'lucide-react';

interface DashboardProps {
  stats: LearningStats;
}

const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  return (
    <div className="flex-1 bg-gray-50 p-4 md:p-8 overflow-y-auto">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-gray-900">Learning Progress</h2>
          <span className="text-sm text-gray-500">Last updated: Just now</span>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
            <div className="flex items-center gap-3 text-indigo-600 mb-2">
              <div className="p-2 bg-indigo-50 rounded-lg">
                <Book className="w-5 h-5" />
              </div>
              <span className="font-semibold text-sm uppercase tracking-wide">Vocabulary</span>
            </div>
            <div className="mt-2">
              <span className="text-3xl font-bold text-gray-900">{stats.vocabularyCount}</span>
              <span className="text-sm text-gray-500 ml-2">words learned</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
             <div className="flex items-center gap-3 text-emerald-600 mb-2">
              <div className="p-2 bg-emerald-50 rounded-lg">
                <TrendingUp className="w-5 h-5" />
              </div>
              <span className="font-semibold text-sm uppercase tracking-wide">Grammar Score</span>
            </div>
            <div className="mt-2">
              <span className="text-3xl font-bold text-gray-900">{stats.grammarScore}%</span>
              <span className="text-sm text-gray-500 ml-2">accuracy</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
             <div className="flex items-center gap-3 text-amber-600 mb-2">
              <div className="p-2 bg-amber-50 rounded-lg">
                <Clock className="w-5 h-5" />
              </div>
              <span className="font-semibold text-sm uppercase tracking-wide">Day Streak</span>
            </div>
            <div className="mt-2">
              <span className="text-3xl font-bold text-gray-900">{stats.streakDays}</span>
              <span className="text-sm text-gray-500 ml-2">days active</span>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-80">
            <h3 className="font-semibold text-gray-800 mb-6">Performance History</h3>
            <ResponsiveContainer width="100%" height="85%">
              <LineChart data={stats.history}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                  cursor={{stroke: '#e2e8f0'}}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#4f46e5" 
                  strokeWidth={3} 
                  dot={{fill: '#4f46e5', strokeWidth: 2, r: 4}} 
                  activeDot={{r: 6}}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-80">
            <h3 className="font-semibold text-gray-800 mb-6">Session Activity</h3>
            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={stats.history}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                   contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                   cursor={{fill: '#f8fafc'}}
                />
                <Bar dataKey="score" fill="#818cf8" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-indigo-900 rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-2">Review your Journal</h3>
            <p className="text-indigo-200 mb-4 max-w-lg">
              Your recent conversations focused heavily on past tense verbs. Consider reviewing irregular conjugations in your next structured lesson.
            </p>
            <button className="bg-white text-indigo-900 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-50 transition-colors">
              Start Review Session
            </button>
          </div>
          <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-12 translate-y-12">
            <Book className="w-64 h-64" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
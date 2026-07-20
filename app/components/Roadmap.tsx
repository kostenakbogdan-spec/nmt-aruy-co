'use client';

import React from 'react';
import roadmapData from '@/data/roadmap.json';

interface Topic {
  id: string;
  subject: string;
  title: string;
  week: number;
  description: string;
  xp_reward: number;
}

interface RoadmapProps {
  subject: string;
  completedTopics: string[];
  onToggleTopic: (id: string) => void;
}

export default function Roadmap({ subject, completedTopics, onToggleTopic }: RoadmapProps) {
  const topics = roadmapData as Topic[];
  const filteredTopics = topics.filter((t) => t.subject === subject);

  if (filteredTopics.length === 0) {
    return (
      <div className="max-w-md mx-auto p-8 bg-slate-900 border border-slate-800 rounded-2xl text-center shadow-xl">
        <div className="text-4xl mb-3">🗺️</div>
        <h3 className="text-lg font-bold text-white mb-1">План у розробці</h3>
        <p className="text-sm text-slate-400">
          Дорожня карта для цього предмета готується до публікації!
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto w-full">
      <div className="space-y-4 relative before:absolute before:inset-0 before:left-6 before:w-0.5 before:bg-slate-800">
        {filteredTopics.map((topic) => {
          const isCompleted = completedTopics.includes(topic.id);

          return (
            <div key={topic.id} className="relative pl-12 transition-all">
              <div
                className={`absolute left-4 top-5 -translate-x-1/2 w-4 h-4 rounded-full border-2 ${
                  isCompleted
                    ? 'bg-emerald-500 border-emerald-400'
                    : 'bg-indigo-600 border-indigo-400 animate-pulse'
                }`}
              />

              <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-lg hover:border-slate-700 transition">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block mb-1">
                      Тиждень {topic.week}
                    </span>
                    <h3 className="text-lg font-bold text-white">{topic.title}</h3>
                  </div>
                  {isCompleted ? (
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold">
                      ✓ Пройдено
                    </span>
                  ) : (
                    <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-semibold">
                      ⚡ Доступно
                    </span>
                  )}
                </div>

                <p className="text-sm text-slate-400 mb-4">{topic.description}</p>

                <div className="flex justify-between items-center pt-2 border-t border-slate-800/60">
                  <span className="text-xs font-bold text-amber-400">
                    +{topic.xp_reward} XP
                  </span>

                  <button
                    onClick={() => onToggleTopic(topic.id)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                      isCompleted
                        ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md'
                    }`}
                  >
                    {isCompleted ? 'Скасувати' : 'Завершити тему (+50 XP)'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
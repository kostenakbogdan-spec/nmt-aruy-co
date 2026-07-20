'use client';

import React, { useState } from 'react';
import Calculator from './components/Calculator';
import Flashcards from './components/Flashcards';
import Roadmap from './components/Roadmap';
import { useProgress } from './hooks/useProgress';

// Розширений список усіх предметів НМТ
const SUBJECTS = [
  { id: 'history', name: 'Історія України', icon: '📜', color: 'from-amber-500/20 to-orange-500/10 border-amber-500/30' },
  { id: 'ukr_language', name: 'Українська мова', icon: '✍️', color: 'from-blue-500/20 to-indigo-500/10 border-blue-500/30' },
  { id: 'math', name: 'Математика', icon: '📐', color: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/30' },
  { id: 'physics', name: 'Фізика', icon: '🧲', color: 'from-purple-500/20 to-violet-500/10 border-purple-500/30' },
  { id: 'biology', name: 'Біологія', icon: '🧬', color: 'from-rose-500/20 to-pink-500/10 border-rose-500/30' },
  { id: 'foreign_language', name: 'Англійська мова', icon: '🇬🇧', color: 'from-sky-500/20 to-cyan-500/10 border-sky-500/30' },
];

export default function Home() {
  const [mainTab, setMainTab] = useState<'study' | 'calculator'>('study');
  const [selectedSubject, setSelectedSubject] = useState<string>('history');
  const [studyTab, setStudyTab] = useState<'roadmap' | 'cards'>('roadmap');

  const { progress, isLoaded, addXp, toggleTopic } = useProgress();

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-slate-500 animate-pulse">Завантаження профілю...</div>
      </main>
    );
  }

  const activeSubjectObj = SUBJECTS.find((s) => s.id === selectedSubject);

  return (
    <main className="min-h-screen bg-slate-950 text-white py-10 px-4 flex flex-col items-center">
      {/* Шапка сайту з прогресом */}
      <div className="w-full max-w-2xl flex justify-between items-center mb-6 bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight">
            nmt <span className="text-indigo-500">aruy&co</span>
          </h1>
        </div>
        <div className="flex gap-3 items-center">
          <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-3 py-1.5 rounded-xl border border-amber-400/20">
            ⚡ {progress.xp} XP
          </span>
          <span className="text-xs font-bold text-orange-400 bg-orange-400/10 px-3 py-1.5 rounded-xl border border-orange-400/20">
            🔥 {progress.streak} дн
          </span>
        </div>
      </div>

      {/* НАВІГАЦІЯ 1-ГО РІВНЯ */}
      <div className="flex bg-slate-900 p-1.5 rounded-2xl border border-slate-800 mb-8 w-full max-w-2xl">
        <button
          onClick={() => setMainTab('study')}
          className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition ${
            mainTab === 'study'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          📚 Навчання
        </button>
        <button
          onClick={() => setMainTab('calculator')}
          className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition ${
            mainTab === 'calculator'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          🧮 Калькулятор Вступу
        </button>
      </div>

      {/* ВКЛАДКА "НАВЧАННЯ" */}
      {mainTab === 'study' && (
        <div className="w-full max-w-2xl">
          {/* СІТКА ВСІХ ПРЕДМЕТІВ ОДРАЗУ */}
          <div className="mb-8">
            <h2 className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3 px-1">
              Обери предмет НМТ:
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {SUBJECTS.map((sub) => {
                const isSelected = selectedSubject === sub.id;
                return (
                  <button
                    key={sub.id}
                    onClick={() => setSelectedSubject(sub.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between relative overflow-hidden bg-gradient-to-br ${
                      sub.color
                    } ${
                      isSelected
                        ? 'ring-2 ring-indigo-500 border-transparent shadow-lg scale-[1.02]'
                        : 'bg-slate-900 border-slate-800/80 hover:border-slate-700 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="text-2xl mb-2">{sub.icon}</div>
                    <div className="font-bold text-sm text-white">{sub.name}</div>
                    {isSelected && (
                      <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ПІД-ПЕРЕМИКАЧ (ПЛАН / КАРТКИ) ДЛЯ ОБРАНОГО ПРЕДМЕТА */}
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 mb-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-bold text-slate-300 flex items-center gap-2">
                <span>{activeSubjectObj?.icon}</span>
                <span>{activeSubjectObj?.name}</span>
              </span>

              <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
                <button
                  onClick={() => setStudyTab('roadmap')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    studyTab === 'roadmap'
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🗺️ План 180 днів
                </button>
                <button
                  onClick={() => setStudyTab('cards')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    studyTab === 'cards'
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🎴 10 хв Картки
                </button>
              </div>
            </div>

            {/* КОНТЕНТ */}
            {studyTab === 'roadmap' ? (
              <Roadmap
                subject={selectedSubject}
                completedTopics={progress.completedTopics}
                onToggleTopic={toggleTopic}
              />
            ) : (
              <Flashcards subject={selectedSubject} onAddXp={addXp} />
            )}
          </div>
        </div>
      )}

      {/* ВКЛАДКА "КАЛЬКУЛЯТОР" */}
      {mainTab === 'calculator' && (
        <div className="w-full max-w-2xl">
          <Calculator />
        </div>
      )}
    </main>
  );
}
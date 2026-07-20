'use client';

import React, { useState } from 'react';
import specialtiesData from '@/data/specialties.json';

interface Specialty {
  id: string;
  code: string;
  name: string;
  coefficients: Record<string, number | undefined>;
}

export default function Calculator() {
  const specialties = specialtiesData as unknown as Specialty[];
  const [selectedSpecId, setSelectedSpecId] = useState<string>(specialties[0]?.id || '');
  const [scores, setScores] = useState({
    ukr_language: 150,
    math: 150,
    history: 150,
    fourth_subject: 150,
  });
  const [fourthSubjectKey, setFourthSubjectKey] = useState<string>('physics');

  const currentSpec = specialties.find((s) => s.id === selectedSpecId);

  // Формула розрахунку конкурсного бала
  const calculateScore = () => {
    if (!currentSpec) return 0;

    const k1 = currentSpec.coefficients.ukr_language ?? 0.2;
    const k2 = currentSpec.coefficients.math ?? 0.2;
    const k3 = currentSpec.coefficients.history ?? 0.2;
    const k4 = currentSpec.coefficients[fourthSubjectKey] ?? 0.2;

    const sumCoeffs = k1 + k2 + k3 + k4;
    
    if (sumCoeffs === 0) return 0;

    const rawScore =
      (scores.ukr_language * k1 +
        scores.math * k2 +
        scores.history * k3 +
        scores.fourth_subject * k4) /
      sumCoeffs;

    return Math.round(rawScore * 100) / 100;
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-slate-900 text-white rounded-2xl shadow-xl border border-slate-800">
      <h2 className="text-2xl font-bold mb-4 text-center text-indigo-400">
        🧮 Калькулятор Конкурсного Бала
      </h2>

      {/* Вибір спеціальності */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2 text-slate-300">
          Обери спеціальність:
        </label>
        <select
          value={selectedSpecId}
          onChange={(e) => setSelectedSpecId(e.target.value)}
          className="w-full p-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {specialties.map((spec) => (
            <option key={spec.id} value={spec.id}>
              {spec.code} — {spec.name}
            </option>
          ))}
        </select>
      </div>

      {/* Слайдери балів */}
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Українська мова</span>
            <span className="font-semibold text-indigo-400">{scores.ukr_language}</span>
          </div>
          <input
            type="range"
            min="100"
            max="200"
            value={scores.ukr_language}
            onChange={(e) => setScores({ ...scores, ukr_language: Number(e.target.value) })}
            className="w-full accent-indigo-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Математика</span>
            <span className="font-semibold text-indigo-400">{scores.math}</span>
          </div>
          <input
            type="range"
            min="100"
            max="200"
            value={scores.math}
            onChange={(e) => setScores({ ...scores, math: Number(e.target.value) })}
            className="w-full accent-indigo-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Історія України</span>
            <span className="font-semibold text-indigo-400">{scores.history}</span>
          </div>
          <input
            type="range"
            min="100"
            max="200"
            value={scores.history}
            onChange={(e) => setScores({ ...scores, history: Number(e.target.value) })}
            className="w-full accent-indigo-500 cursor-pointer"
          />
        </div>

        {/* 4-й предмет на вибір */}
        <div className="pt-2 border-t border-slate-800">
          <div className="flex justify-between text-sm mb-2">
            <select
              value={fourthSubjectKey}
              onChange={(e) => setFourthSubjectKey(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg p-1 text-xs text-indigo-300"
            >
              <option value="physics">Фізика</option>
              <option value="foreign_language">Іноземна мова</option>
              <option value="biology">Біологія</option>
              <option value="chemistry">Хімія</option>
            </select>
            <span className="font-semibold text-indigo-400">{scores.fourth_subject}</span>
          </div>
          <input
            type="range"
            min="100"
            max="200"
            value={scores.fourth_subject}
            onChange={(e) => setScores({ ...scores, fourth_subject: Number(e.target.value) })}
            className="w-full accent-indigo-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Результат */}
      <div className="mt-6 p-4 bg-indigo-950/50 border border-indigo-500/30 rounded-xl text-center">
        <span className="text-sm text-slate-400 block">Твій конкурсний бал:</span>
        <span className="text-4xl font-extrabold text-indigo-400">{calculateScore()}</span>
      </div>
    </div>
  );
}
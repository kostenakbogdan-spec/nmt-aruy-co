'use client';

import React, { useState, useEffect } from 'react';
import cardsData from '@/data/flashcards.json';

interface FlashcardItem {
  id: string;
  subject: string;
  level?: number;
  question: string;
  answer: string;
  hint?: string;
}

interface FlashcardsProps {
  subject: string;
  onAddXp: (amount: number) => void;
}

export default function Flashcards({ subject, onAddXp }: FlashcardsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [sessionXp, setSessionXp] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const allCards = cardsData as unknown as FlashcardItem[];
  const filteredCards = allCards.filter((card) => card.subject === subject);

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setIsCompleted(false);
    setSessionXp(0);
  }, [subject]);

  if (filteredCards.length === 0) {
    return (
      <div className="max-w-md mx-auto p-8 bg-slate-900 border border-slate-800 rounded-2xl text-center shadow-xl">
        <div className="text-4xl mb-3">📦</div>
        <h3 className="text-lg font-bold text-white mb-1">Картки в розробці</h3>
        <p className="text-sm text-slate-400">
          Для цього предмета картки з'являться зовсім скоро!
        </p>
      </div>
    );
  }

  const currentCard = filteredCards[currentIndex];

  const handleAnswer = (known: boolean) => {
    setIsFlipped(false);

    if (known) {
      setSessionXp((prev) => prev + 15);
      onAddXp(15);
    }

    if (currentIndex + 1 < filteredCards.length) {
      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, 150);
    } else {
      setIsCompleted(true);
    }
  };

  const restartDeck = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setIsCompleted(false);
    setSessionXp(0);
  };

  if (isCompleted) {
    return (
      <div className="max-w-md mx-auto p-8 bg-slate-900 border border-slate-800 rounded-2xl text-center shadow-xl">
        <div className="text-5xl mb-4">🎉</div>
        <h3 className="text-2xl font-bold text-white mb-2">Бліц завершено!</h3>
        <p className="text-slate-400 mb-6">
          За сесію зароблено{' '}
          <span className="text-amber-400 font-bold">+{sessionXp} XP</span>
        </p>
        <button
          onClick={restartDeck}
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition"
        >
          Пройти ще раз
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto w-full">
      <div className="flex justify-between items-center mb-4 px-2">
        <span className="text-sm font-medium text-slate-400">
          Картка {currentIndex + 1} з {filteredCards.length}
        </span>
        <span className="text-sm font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
          ⚡ +{sessionXp} XP
        </span>
      </div>

      <div
        onClick={() => setIsFlipped(!isFlipped)}
        className="min-h-[220px] bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 flex flex-col justify-between cursor-pointer transition-all duration-300 shadow-xl relative overflow-hidden"
      >
        <div className="text-xs uppercase tracking-wider text-indigo-400 font-semibold mb-2">
          {currentCard.subject.replace('_', ' ')}
        </div>

        <div className="my-auto text-center">
          <p className="text-xl font-medium text-white">
            {isFlipped ? currentCard.answer : currentCard.question}
          </p>
          {isFlipped && currentCard.hint && (
            <p className="text-sm text-slate-400 mt-3 italic border-t border-slate-800 pt-2">
              💡 {currentCard.hint}
            </p>
          )}
        </div>

        <div className="text-center text-xs text-slate-500 mt-4">
          {isFlipped ? 'Клацни, щоб згорнути' : 'Натисни, щоб дізнатися відповідь'}
        </div>
      </div>

      {isFlipped && (
        <div className="grid grid-cols-2 gap-4 mt-4 animate-in fade-in duration-200">
          <button
            onClick={() => handleAnswer(false)}
            className="py-3 bg-slate-800 hover:bg-rose-950/40 border border-slate-700 hover:border-rose-500/50 text-rose-400 font-medium rounded-xl transition"
          >
            🤔 Не впевнений
          </button>
          <button
            onClick={() => handleAnswer(true)}
            className="py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition shadow-lg shadow-indigo-600/20"
          >
            🔥 Знаю це! (+15 XP)
          </button>
        </div>
      )}
    </div>
  );
}
'use client';

import React, { useState } from 'react';
import { QuestionItem } from '@/data/nmtHistoryData';

interface QuizTestProps {
  questions: QuestionItem[];
}

export default function QuizTest({ questions }: QuizTestProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleSelect = (qId: number, optionIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswers({ ...selectedAnswers, [qId]: optionIndex });
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correct) score++;
    });
    return score;
  };

  return (
    <div className="quiz-container" style={{ margin: '20px 0' }}>
      <h3>Тестування у форматі НМТ</h3>
      {questions.map((q, qIndex) => {
        return (
          <div key={q.id} style={{ marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
            <p><strong>{qIndex + 1}. {q.question}</strong></p>
            {q.options.map((option, optIndex) => {
              let backgroundColor = '#fff';
              if (isSubmitted) {
                if (optIndex === q.correct) backgroundColor = '#d4edda';
                else if (selectedAnswers[q.id] === optIndex) backgroundColor = '#f8d7da';
              } else if (selectedAnswers[q.id] === optIndex) {
                backgroundColor = '#e2e3e5';
              }

              return (
                <div 
                  key={optIndex}
                  onClick={() => handleSelect(q.id, optIndex)}
                  style={{
                    padding: '8px 12px',
                    margin: '5px 0',
                    borderRadius: '5px',
                    border: '1px solid #ddd',
                    backgroundColor,
                    cursor: isSubmitted ? 'default' : 'pointer'
                  }}
                >
                  {option}
                </div>
              );
            })}
          </div>
        );
      })}

      {!isSubmitted ? (
        <button 
          onClick={() => setIsSubmitted(true)}
          style={{ padding: '10px 20px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          Завершити тест
        </button>
      ) : (
        <div>
          <h4>Результат: {calculateScore()} з {questions.length} правильних відповідей!</h4>
          <button 
            onClick={() => { setIsSubmitted(false); setSelectedAnswers({}); }}
            style={{ padding: '10px 20px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' }}
          >
            Спробувати знову
          </button>
        </div>
      )}
    </div>
  );
}
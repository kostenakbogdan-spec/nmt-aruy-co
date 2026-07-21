'use client';

import React, { useState } from 'react';
import { nmtData } from '@/data/nmtHistoryData';
import { historyRoadmaps } from '@/data/roadmapHistoryData';
import QuizTest from '@/components/QuizTest';
import Calculator from '@/components/Calculator';
import Flashcards from '@/components/Flashcards';

export default function HomePage() {
  const [currentTab, setCurrentTab] = useState<'study' | 'calculator'>('study');
  const [selectedSubject, setSelectedSubject] = useState<string>('history');
  
  const [selectedSection, setSelectedSection] = useState<'main' | 'roadmap-menu' | 'cards-menu' | 'tests-menu'>('main');
  const [activeRoadmapDays, setActiveRoadmapDays] = useState<number>(180);
  const [activeCardsTheme, setActiveCardsTheme] = useState<string | null>('theme2');
  
  // Нові стани для режиму навчання та обраного тижня
  const [scheduleMode, setScheduleMode] = useState<'weekdays' | 'full'>('weekdays');
  const [selectedWeekNumber, setSelectedWeekNumber] = useState<number | null>(null);

  const subjects = [
    { id: 'history', name: 'Історія України', icon: '📜', bg: '#1c1917', border: '#78350f', activeBorder: '#d97706' },
    { id: 'ukrainian', name: 'Українська мова', icon: '✏️', bg: '#1e1b2e', border: '#5b21b6', activeBorder: '#8b5cf6' },
    { id: 'math', name: 'Математика', icon: '📐', bg: '#0f172a', border: '#1e3a8a', activeBorder: '#3b82f6' },
    { id: 'biology', name: 'Біологія', icon: '🧬', bg: '#14221e', border: '#065f46', activeBorder: '#10b981' },
    { id: 'geography', name: 'Географія', icon: '🌍', bg: '#231f15', border: '#854d0e', activeBorder: '#eab308' },
    { id: 'physics', name: 'Фізика', icon: '🧲', bg: '#22162b', border: '#581c87', activeBorder: '#a855f7' },
    { id: 'chemistry', name: 'Хімія', icon: '⚗️', bg: '#27171d', border: '#831843', activeBorder: '#ec4899' },
    { id: 'ukr-lit', name: 'Українська література', icon: '📖', bg: '#291724', border: '#831843', activeBorder: '#f43f5e' },
    { id: 'english', name: 'Англійська мова', icon: '🇬🇧', bg: '#10222b', border: '#164e63', activeBorder: '#06b6d4' },
    { id: 'german', name: 'Німецька мова', icon: '🇩🇪', bg: '#11221c', border: '#14532d', activeBorder: '#22c55e' },
    { id: 'french', name: 'Французька мова', icon: '🇫🇷', bg: '#252010', border: '#713f12', activeBorder: '#f59e0b' },
    { id: 'spanish', name: 'Іспанська мова', icon: '🇪🇸', bg: '#261911', border: '#7c2d12', activeBorder: '#f97316' },
  ];

  const currentSubjectObj = subjects.find(s => s.id === selectedSubject);
  const currentThemeData = activeCardsTheme ? nmtData[activeCardsTheme] : null;
  const currentRoadmap = historyRoadmaps[activeRoadmapDays];

  const activeWeekData = currentRoadmap?.weeks.find(w => w.weekNumber === selectedWeekNumber);

  return (
    <main style={{ padding: '30px 40px', maxWidth: '1280px', width: '100%', margin: '0 auto', fontFamily: 'sans-serif', color: '#fff', backgroundColor: '#0b0f19', minHeight: '100vh' }}>
      
      {/* Головна шапка платформи */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#131b2e', padding: '16px 24px', borderRadius: '16px', border: '1px solid #1e293b', marginBottom: '20px' }}>
        <h2 style={{ margin: 0, fontSize: '1.4rem', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => { setSelectedSection('main'); setCurrentTab('study'); setSelectedWeekNumber(null); }}>
          nmt <span style={{ color: '#818cf8' }}>aruy&co</span>
        </h2>
        <div style={{ display: 'flex', gap: '15px' }}>
          <span style={{ backgroundColor: '#1e293b', padding: '6px 12px', borderRadius: '12px', fontSize: '0.9rem', color: '#fbbf24', fontWeight: 'bold', border: '1px solid #334155' }}>
            ⚡ 15 XP
          </span>
          <span style={{ backgroundColor: '#1e293b', padding: '6px 12px', borderRadius: '12px', fontSize: '0.9rem', color: '#f97316', fontWeight: 'bold', border: '1px solid #334155' }}>
            🔥 1 дн
          </span>
        </div>
      </div>

      {/* Меню розділів */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
        <button 
          onClick={() => { setCurrentTab('study'); setSelectedSection('main'); setSelectedWeekNumber(null); }}
          style={{ backgroundColor: currentTab === 'study' ? '#4f46e5' : '#131b2e', color: currentTab === 'study' ? '#fff' : '#94a3b8', border: currentTab === 'study' ? 'none' : '1px solid #1e293b', padding: '10px 20px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}
        >
          📚 Навчання
        </button>
        <button 
          onClick={() => { setCurrentTab('calculator'); }}
          style={{ backgroundColor: currentTab === 'calculator' ? '#4f46e5' : '#131b2e', color: currentTab === 'calculator' ? '#fff' : '#94a3b8', border: currentTab === 'calculator' ? 'none' : '1px solid #1e293b', padding: '10px 20px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}
        >
          🧮 Калькулятор Вступу
        </button>
      </div>

      {currentTab === 'calculator' ? (
        <div style={{ backgroundColor: '#131b2e', padding: '30px', borderRadius: '16px', border: '1px solid #1e293b' }}>
          <Calculator />
        </div>
      ) : (
        <div>
          {/* Сітка вибору предметів */}
          <div style={{ marginBottom: '30px' }}>
            <p style={{ fontSize: '0.85rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>
              Обери предмет НМТ:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '15px' }}>
              {subjects.map((sub) => {
                const isSelected = selectedSubject === sub.id;
                return (
                  <div 
                    key={sub.id}
                    onClick={() => { 
                      setSelectedSubject(sub.id); 
                      setSelectedSection('main'); 
                      setActiveRoadmapDays(180);
                      setActiveCardsTheme('theme2');
                      setSelectedWeekNumber(null);
                    }}
                    style={{ 
                      backgroundColor: sub.bg, 
                      padding: '20px', 
                      borderRadius: '16px', 
                      width: '220px',
                      border: isSelected ? `2px solid ${sub.activeBorder}` : `1px solid ${sub.border}`,
                      cursor: 'pointer',
                      transform: isSelected ? 'translateY(-4px)' : 'translateY(0)',
                      boxShadow: isSelected ? `0 10px 25px -5px ${sub.activeBorder}40` : 'none',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}
                  >
                    <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{sub.icon}</div>
                    <h3 style={{ fontSize: '1rem', margin: 0, color: isSelected ? '#fff' : '#cbd5e1' }}>{sub.name}</h3>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Інтерфейс обраного предмета */}
          <div style={{ backgroundColor: '#131b2e', padding: '30px', borderRadius: '16px', border: '1px solid #1e293b' }}>
            <h2 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span>{currentSubjectObj?.icon}</span> {currentSubjectObj?.name}
            </h2>

            {selectedSection === 'main' ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '20px' }}>
                <div 
                  onClick={() => setSelectedSection('roadmap-menu')}
                  style={{ backgroundColor: '#1e293b', padding: '24px', borderRadius: '14px', border: '1px solid #334155', cursor: 'pointer', transition: '0.2s' }}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '10px' }}>📅</div>
                  <h3 style={{ margin: '0 0 8px 0', fontSize: '1.2rem' }}>План підготовки</h3>
                  <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.9rem' }}>Оберіть інтенсивність та розклад на кожен день.</p>
                </div>

                <div 
                  onClick={() => setSelectedSection('cards-menu')}
                  style={{ backgroundColor: '#1e293b', padding: '24px', borderRadius: '14px', border: '1px solid #334155', cursor: 'pointer', transition: '0.2s' }}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🔥</div>
                  <h3 style={{ margin: '0 0 8px 0', fontSize: '1.2rem' }}>Інтерактивні картки</h3>
                  <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.9rem' }}>Повторення термінів і дат по темах.</p>
                </div>

                <div 
                  onClick={() => setSelectedSection('tests-menu')}
                  style={{ backgroundColor: '#1e293b', padding: '24px', borderRadius: '14px', border: '1px solid #334155', cursor: 'pointer', transition: '0.2s' }}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '10px' }}>✍️</div>
                  <h3 style={{ margin: '0 0 8px 0', fontSize: '1.2rem' }}>Тести</h3>
                  <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.9rem' }}>Імітація НМТ або тести за темами.</p>
                </div>
              </div>
            ) : selectedSection === 'roadmap-menu' ? (
              <div>
                <button 
                  onClick={() => { setSelectedSection('main'); setSelectedWeekNumber(null); }} 
                  style={{ marginBottom: '20px', padding: '8px 16px', backgroundColor: '#334155', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
                >
                  ← Назад до вибору розділів
                </button>

                {selectedSubject === 'history' ? (
                  <div>
                    {/* Перемикач інтенсивності плану та режиму днів */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', marginBottom: '20px', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button onClick={() => { setActiveRoadmapDays(180); setSelectedWeekNumber(null); }} style={{ padding: '8px 16px', backgroundColor: activeRoadmapDays === 180 ? '#6366f1' : '#1e293b', color: '#fff', border: '1px solid #334155', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>180 днів</button>
                        <button onClick={() => { setActiveRoadmapDays(90); setSelectedWeekNumber(null); }} style={{ padding: '8px 16px', backgroundColor: activeRoadmapDays === 90 ? '#6366f1' : '#1e293b', color: '#fff', border: '1px solid #334155', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>90 днів</button>
                        <button onClick={() => { setActiveRoadmapDays(60); setSelectedWeekNumber(null); }} style={{ padding: '8px 16px', backgroundColor: activeRoadmapDays === 60 ? '#6366f1' : '#1e293b', color: '#fff', border: '1px solid #334155', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>60 днів</button>
                      </div>

                      {/* Вибір: Будні чи Весь тиждень */}
                      <div style={{ display: 'flex', gap: '8px', backgroundColor: '#0f172a', padding: '4px', borderRadius: '10px', border: '1px solid #334155' }}>
                        <button 
                          onClick={() => setScheduleMode('weekdays')}
                          style={{ padding: '6px 12px', backgroundColor: scheduleMode === 'weekdays' ? '#4f46e5' : 'transparent', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 'bold' }}
                        >
                          Тільки будні (Пн-Пт)
                        </button>
                        <button 
                          onClick={() => setScheduleMode('full')}
                          style={{ padding: '6px 12px', backgroundColor: scheduleMode === 'full' ? '#4f46e5' : 'transparent', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 'bold' }}
                        >
                          Весь тиждень (Пн-Нд)
                        </button>
                      </div>
                    </div>

                    {/* Якщо обрано конкретний тиждень — показуємо дні */}
                    {selectedWeekNumber !== null && activeWeekData ? (
                      <div style={{ backgroundColor: '#0f172a', padding: '24px', borderRadius: '16px', border: '1px solid #334155' }}>
                        <button 
                          onClick={() => setSelectedWeekNumber(null)}
                          style={{ marginBottom: '20px', padding: '6px 14px', backgroundColor: '#334155', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem' }}
                        >
                          ← Назад до списку тижнів
                        </button>
                        <h3 style={{ margin: '0 0 15px 0', color: '#38bdf8' }}>{activeWeekData.title} (Розклад по днях)</h3>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          {activeWeekData.days
                            .filter(day => scheduleMode === 'weekdays' ? day.dayNumber <= 5 : true)
                            .map((day) => (
                              <div key={day.dayNumber} style={{ backgroundColor: '#131b2e', padding: '16px', borderRadius: '12px', border: '1px solid #1e293b' }}>
                                <h4 style={{ margin: '0 0 8px 0', color: '#fbbf24' }}>{day.title}</h4>
                                <ul style={{ margin: 0, paddingLeft: '20px', color: '#cbd5e1', fontSize: '0.9rem' }}>
                                  {day.tasks && day.tasks.map((task, i) => (
                                    <li key={i} style={{ marginBottom: '4px' }}>{task}</li>
                                  ))}
                                </ul>
                              </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      /* Список тижнів */
                      <div style={{ backgroundColor: '#0f172a', padding: '24px', borderRadius: '16px', border: '1px solid #334155' }}>
                        <h3 style={{ margin: '0 0 15px 0', color: '#38bdf8' }}>{currentRoadmap.title}</h3>
                        <p style={{ color: '#94a3b8', fontSize: '0.95rem', marginBottom: '20px' }}>{currentRoadmap.description} Оберіть тиждень, щоб переглянути детальний план на кожний день:</p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          {currentRoadmap.weeks.map((week) => (
                            <div 
                              key={week.weekNumber} 
                              onClick={() => setSelectedWeekNumber(week.weekNumber)}
                              style={{ backgroundColor: '#131b2e', padding: '18px', borderRadius: '12px', border: '1px solid #1e293b', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: '0.2s' }}
                              onMouseEnter={e => e.currentTarget.style.borderColor = '#6366f1'}
                              onMouseLeave={e => e.currentTarget.style.borderColor = '#1e293b'}
                            >
                              <h4 style={{ margin: 0, color: '#fbbf24', fontSize: '1.05rem' }}>{week.title}</h4>
                              <span style={{ color: '#818cf8', fontSize: '0.9rem', fontWeight: 'bold' }}>Відкрити дні →</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
                    План підготовки для цього предмета готується до публікації.
                  </div>
                )}
              </div>
            ) : selectedSection === 'cards-menu' ? (
              <div>
                <button onClick={() => setSelectedSection('main')} style={{ marginBottom: '20px', padding: '8px 16px', backgroundColor: '#334155', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
                  ← Назад до вибору розділів
                </button>

                {selectedSubject === 'history' ? (
                  <div>
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                      <button onClick={() => setActiveCardsTheme('theme2')} style={{ padding: '8px 16px', backgroundColor: activeCardsTheme === 'theme2' ? '#6366f1' : '#1e293b', color: '#fff', border: '1px solid #334155', borderRadius: '8px', cursor: 'pointer' }}>Тема 2. Стародавня історія</button>
                      <button onClick={() => setActiveCardsTheme('theme3')} style={{ padding: '8px 16px', backgroundColor: activeCardsTheme === 'theme3' ? '#6366f1' : '#1e293b', color: '#fff', border: '1px solid #334155', borderRadius: '8px', cursor: 'pointer' }}>Тема 3. Київська Держава</button>
                    </div>

                    {currentThemeData && (
                      <div style={{ display: 'flex', gap: '15px', overflowX: 'auto', padding: '10px 0' }}>
                        {currentThemeData.cards.map((card) => (
                          <div key={card.id} style={{ minWidth: '250px', backgroundColor: '#0f172a', padding: '20px', borderRadius: '12px', border: '1px solid #334155' }}>
                            <p style={{ fontWeight: 'bold', color: '#38bdf8' }}>{card.term}</p>
                            <p style={{ fontSize: '0.9rem', marginTop: '8px', color: '#94a3b8' }}>{card.definition}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
                    <h3>📦 Картки в розробці</h3>
                    <p style={{ fontSize: '0.9rem', marginTop: '5px' }}>Для цього предмета картки з'являться зовсім скоро!</p>
                  </div>
                )}
              </div>
            ) : selectedSection === 'tests-menu' ? (
              <div>
                <button onClick={() => setSelectedSection('main')} style={{ marginBottom: '20px', padding: '8px 16px', backgroundColor: '#334155', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
                  ← Назад до вибору розділів
                </button>
                {selectedSubject === 'history' && nmtData.theme2 ? (
                  <QuizTest questions={nmtData.theme2.questions} />
                ) : (
                  <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>Тести для цього предмета готуються до публікації.</div>
                )}
              </div>
            ) : null}

          </div>
        </div>
      )}

    </main>
  );
}
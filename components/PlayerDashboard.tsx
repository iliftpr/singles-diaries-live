import React, { useState, useEffect } from 'react';
import { SessionData, Player, Question } from '../types';
import { QUESTION_SETS } from '../constants';
import { gameService } from '../services/gameService';
import { Button, Input, Select, Card } from './ui';

interface PlayerDashboardProps {
  session: SessionData | null;
  onJoinSession: (code: string, profile: any) => Promise<string | void>;
}

export const PlayerDashboard: React.FC<PlayerDashboardProps> = ({ session, onJoinSession }) => {
  // Join Form State
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [ageRange, setAgeRange] = useState('25-34');
  const [wantsStage, setWantsStage] = useState(false);
  const [wantsMatch, setWantsMatch] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Game State
  const [playerId, setPlayerId] = useState<string | null>(null);
  const [submittedAnswers, setSubmittedAnswers] = useState<Record<string, string>>({});

  // Derived
  const currentQuestionId = session?.currentQuestionId;
  const currentQuestion = QUESTION_SETS.find(q => q.id === currentQuestionId);
  const hasAnsweredCurrent = currentQuestionId ? !!submittedAnswers[currentQuestionId] : false;

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !name) {
        setError("Please fill in all fields.");
        return;
    }
    setError(null);
    setIsJoining(true);

    try {
        const id = await onJoinSession(code, { 
            name, 
            ageRange, 
            wantsStage, 
            wantsMatch 
        });
        if (id) setPlayerId(id);
    } catch (err: any) {
        setError(err.message || "Failed to join.");
    } finally {
        setIsJoining(false);
    }
  };

  const handleSubmitAnswer = (choiceId: string) => {
    if (!playerId || !currentQuestionId) return;
    
    // Optimistic update
    setSubmittedAnswers(prev => ({ ...prev, [currentQuestionId]: choiceId }));
    gameService.submitAnswer(playerId, currentQuestionId, choiceId);
  };

  // --- View: Join Screen ---
  if (!playerId || !session) {
    return (
      <div className="max-w-md mx-auto pt-10 px-4 pb-20">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                Singles Diaries
            </h1>
            <p className="text-slate-400 mt-2">Join the live interactive game.</p>
        </div>

        <Card>
            <form onSubmit={handleJoin} className="space-y-4">
                <Input 
                    label="Session Code" 
                    placeholder="e.g. 4821" 
                    value={code}
                    onChange={e => setCode(e.target.value)}
                    maxLength={4}
                    className="text-center font-mono text-lg tracking-widest uppercase"
                />
                
                <div className="h-px bg-slate-700 my-4" />

                <Input 
                    label="Your Name" 
                    placeholder="First Name" 
                    value={name}
                    onChange={e => setName(e.target.value)}
                />

                <Select 
                    label="Age Range"
                    value={ageRange}
                    onChange={e => setAgeRange(e.target.value)}
                    options={[
                        { value: '18-24', label: '18 - 24' },
                        { value: '25-34', label: '25 - 34' },
                        { value: '35-44', label: '35 - 44' },
                        { value: '45-54', label: '45 - 54' },
                        { value: '55-64', label: '55 - 64' },
                        { value: '65+', label: '65+' },
                    ]}
                />

                <div className="space-y-3 pt-2">
                    <label className="flex items-center p-3 rounded-xl bg-slate-800 border border-slate-700 cursor-pointer hover:bg-slate-700 transition">
                        <input 
                            type="checkbox" 
                            className="w-5 h-5 rounded text-emerald-500 focus:ring-emerald-500 bg-slate-900 border-slate-600"
                            checked={wantsStage}
                            onChange={e => setWantsStage(e.target.checked)}
                        />
                        <span className="ml-3 text-sm text-slate-300">Open to going on stage 🎤</span>
                    </label>

                    <label className="flex items-center p-3 rounded-xl bg-slate-800 border border-slate-700 cursor-pointer hover:bg-slate-700 transition">
                        <input 
                            type="checkbox" 
                            className="w-5 h-5 rounded text-emerald-500 focus:ring-emerald-500 bg-slate-900 border-slate-600"
                            checked={wantsMatch}
                            onChange={e => setWantsMatch(e.target.checked)}
                        />
                        <span className="ml-3 text-sm text-slate-300">Open to match / mock date 💕</span>
                    </label>
                </div>

                {error && <div className="text-red-400 text-sm text-center bg-red-400/10 p-2 rounded">{error}</div>}

                <Button type="submit" fullWidth disabled={isJoining}>
                    {isJoining ? 'Joining...' : 'Enter Game'}
                </Button>
            </form>
        </Card>
      </div>
    );
  }

  // --- View: Waiting State ---
  if (!currentQuestion) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-6 animate-pulse">
                <span className="text-3xl">⏳</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">You're In!</h2>
            <p className="text-slate-400 max-w-xs">
                Welcome, {name}. Keep your phone open. Waiting for the host to start the next question.
            </p>
        </div>
    );
  }

  // --- View: Question Active ---
  return (
    <div className="max-w-md mx-auto pt-8 px-4 pb-20">
        <div className="mb-6 flex justify-between items-center text-xs text-slate-500 uppercase tracking-widest font-semibold">
            <span>Live Question</span>
            {hasAnsweredCurrent && <span className="text-emerald-400">Answer Sent</span>}
        </div>

        <h2 className="text-2xl font-bold text-white mb-8 leading-snug">
            {currentQuestion.text}
        </h2>

        <div className="space-y-4">
            {currentQuestion.choices.map((choice) => {
                const isSelected = submittedAnswers[currentQuestion.id] === choice.id;
                
                return (
                    <button
                        key={choice.id}
                        onClick={() => handleSubmitAnswer(choice.id)}
                        disabled={hasAnsweredCurrent}
                        className={`
                            w-full text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden group
                            ${isSelected 
                                ? 'bg-emerald-500 border-emerald-500 text-slate-900 shadow-[0_0_20px_rgba(16,185,129,0.3)] scale-[1.02]' 
                                : hasAnsweredCurrent 
                                    ? 'bg-slate-800/50 border-slate-700 text-slate-500 opacity-50 cursor-not-allowed'
                                    : 'bg-slate-800 border-slate-700 text-slate-200 hover:border-emerald-500/50 hover:bg-slate-700'
                            }
                        `}
                    >
                        <div className="relative z-10 flex items-center justify-between">
                            <span className="font-medium text-lg">{choice.label}</span>
                            {isSelected && (
                                <svg className="w-6 h-6 ml-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                            )}
                        </div>
                    </button>
                );
            })}
        </div>

        {hasAnsweredCurrent && (
            <div className="mt-8 text-center animate-in fade-in duration-700">
                <p className="text-slate-400 text-sm">Waiting for next question...</p>
            </div>
        )}
    </div>
  );
};

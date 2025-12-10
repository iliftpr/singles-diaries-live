import React, { useState, useEffect } from 'react';
import { SessionData, MatchSuggestion, Player } from '../types';
import { QUESTION_SETS } from '../constants';
import { gameService } from '../services/gameService';
import { geminiService } from '../services/geminiService';
import { Button, Card, Select, Badge } from './ui';

interface HostDashboardProps {
  session: SessionData | null;
  onCreateSession: () => void;
}

export const HostDashboard: React.FC<HostDashboardProps> = ({ session, onCreateSession }) => {
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>(QUESTION_SETS[0].id);
  const [matches, setMatches] = useState<MatchSuggestion[]>([]);
  const [isMatching, setIsMatching] = useState(false);

  // Auto-select next question if available
  useEffect(() => {
    if (session?.currentQuestionId) {
      // Find current index
      const idx = QUESTION_SETS.findIndex(q => q.id === session.currentQuestionId);
      if (idx >= 0 && idx < QUESTION_SETS.length - 1) {
        setSelectedQuestionId(QUESTION_SETS[idx + 1].id);
      }
    }
  }, [session?.currentQuestionId]);

  const handleSendQuestion = () => {
    gameService.setQuestion(selectedQuestionId);
  };

  const handleGenerateMatches = async () => {
    if (!session) return;
    setIsMatching(true);
    setMatches([]);
    
    try {
      const suggestions = await geminiService.getMatchSuggestions(session.players, session.answers);
      setMatches(suggestions);
    } catch (e) {
      console.error(e);
      alert("Failed to generate matches. Check console or API Key.");
    } finally {
      setIsMatching(false);
    }
  };

  const playersList: Player[] = session ? Object.values(session.players) : [];

  if (!session) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <h2 className="text-3xl font-bold text-white mb-6">Host Dashboard</h2>
        <Card>
            <p className="text-slate-400 mb-6">Start a new game session to let players join.</p>
            <Button onClick={onCreateSession} fullWidth>Create New Session</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-20">
        
        {/* Header / Session Info */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
                <h2 className="text-2xl font-bold text-white">Host Dashboard</h2>
                <div className="flex items-center gap-2 mt-2">
                    <span className="text-slate-400">Session Code:</span>
                    <span className="text-3xl font-mono font-bold text-emerald-400 tracking-wider bg-slate-800 px-3 py-1 rounded-lg border border-slate-700">{session.code}</span>
                </div>
            </div>
            <div className="text-right">
                <div className="text-4xl font-bold text-white">{playersList.length}</div>
                <div className="text-sm text-slate-400 uppercase tracking-wide font-semibold">Active Players</div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Left Column: Game Control */}
            <div className="space-y-6">
                
                {/* Question Control */}
                <Card className="relative overflow-hidden border-t-4 border-t-emerald-500">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <span>🎙️</span> Broadcast Question
                    </h3>
                    
                    <Select 
                        label="Select Question"
                        value={selectedQuestionId}
                        onChange={(e) => setSelectedQuestionId(e.target.value)}
                        options={QUESTION_SETS.map(q => ({ value: q.id, label: q.text }))}
                    />
                    
                    <div className="mt-4">
                         <div className="text-sm text-slate-400 mb-2">Preview Choices:</div>
                         <div className="flex flex-wrap gap-2 mb-6">
                            {QUESTION_SETS.find(q => q.id === selectedQuestionId)?.choices.map(c => (
                                <span key={c.id} className="px-3 py-1 rounded-lg bg-slate-700 text-slate-300 text-xs">{c.label.substring(0, 30)}...</span>
                            ))}
                         </div>
                    </div>

                    <Button onClick={handleSendQuestion} fullWidth>
                        {session.currentQuestionId === selectedQuestionId ? 'Resend Question' : 'Send to Players'}
                    </Button>

                    {session.currentQuestionId && (
                        <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-sm text-emerald-200 text-center">
                            Currently showing: <strong>{QUESTION_SETS.find(q => q.id === session.currentQuestionId)?.text}</strong>
                        </div>
                    )}
                </Card>

                {/* Matchmaking */}
                <Card>
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <span>💘</span> AI Matchmaker
                    </h3>
                    <p className="text-slate-400 text-sm mb-4">
                        Use Gemini to analyze player answers and find compatible vibes.
                    </p>
                    
                    <Button 
                        variant="secondary" 
                        fullWidth 
                        onClick={handleGenerateMatches}
                        disabled={isMatching || playersList.length < 2}
                        className="mb-4"
                    >
                        {isMatching ? 'Analyzing Vibes...' : 'Suggest Matches'}
                    </Button>

                    {matches.length > 0 && (
                        <div className="space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            {matches.map((m, i) => (
                                <div key={i} className="p-4 rounded-xl bg-gradient-to-r from-slate-800 to-slate-700/50 border border-slate-700">
                                    <div className="flex justify-between items-start mb-1">
                                        <h4 className="font-bold text-emerald-400">{m.couple}</h4>
                                        <Badge color="emerald">{m.score}% Match</Badge>
                                    </div>
                                    <p className="text-sm text-slate-300 leading-relaxed">{m.reason}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>
            </div>

            {/* Right Column: Player List */}
            <div>
                <Card className="h-full max-h-[600px] overflow-y-auto">
                    <h3 className="text-lg font-semibold text-white mb-4 sticky top-0 bg-slate-800/95 p-2 -mx-2 backdrop-blur-sm z-10">
                        Player Roster
                    </h3>
                    
                    {playersList.length === 0 ? (
                        <div className="text-center py-12 text-slate-500">
                            Waiting for players to join...
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {playersList.map(player => (
                                <div key={player.id} className="p-3 rounded-xl bg-slate-700/30 border border-slate-700 flex items-center justify-between">
                                    <div>
                                        <div className="font-semibold text-slate-200">{player.name}</div>
                                        <div className="text-xs text-slate-500 mt-1 flex gap-2">
                                            <span>{player.ageRange}</span>
                                            {player.wantsMatch && <span className="text-pink-400">Gets matched</span>}
                                            {player.wantsStage && <span className="text-blue-400">Stage ok</span>}
                                        </div>
                                    </div>
                                    <div className="flex gap-1">
                                        {/* Simple visualization of answers count */}
                                        {Object.keys(session.answers[player.id] || {}).length > 0 && (
                                             <Badge color="gray">{Object.keys(session.answers[player.id] || {}).length} ans</Badge>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>
            </div>
        </div>
    </div>
  );
};
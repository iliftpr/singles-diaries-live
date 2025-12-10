import React, { useState, useEffect } from 'react';
import { Role, SessionData, Player } from './types';
import { gameService } from './services/gameService';
import { HostDashboard } from './components/HostDashboard';
import { PlayerDashboard } from './components/PlayerDashboard';
import { Button, Card } from './components/ui';

const App: React.FC = () => {
  const [role, setRole] = useState<Role>(null);
  const [sessionData, setSessionData] = useState<SessionData | null>(null);

  // Subscribe to game service updates
  useEffect(() => {
    const unsubscribe = gameService.subscribe((data) => {
      setSessionData(data);
    });
    return () => unsubscribe();
  }, []);

  // Handlers
  const handleCreateSession = () => {
    gameService.createSession();
  };

  const handleJoinSession = async (code: string, profile: any) => {
    return gameService.joinSession(code, profile);
  };

  // --- View: Role Selection (Home) ---
  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 to-slate-950">
        <div className="max-w-md w-full">
            <div className="text-center mb-10">
                <div className="inline-block p-3 rounded-2xl bg-slate-800 mb-4 shadow-xl">
                    <span className="text-4xl">❤️‍🔥</span>
                </div>
                <h1 className="text-4xl font-extrabold text-white mb-2 tracking-tight">Singles Diaries</h1>
                <p className="text-slate-400">Live Interactive Experience</p>
            </div>

            <Card className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-700/50 mb-6">
                    <p className="text-sm text-slate-300 text-center leading-relaxed">
                        Are you running the event or playing along? <br/>
                        <span className="text-xs text-slate-500">(Hosts use laptops, Players use phones)</span>
                    </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <button 
                        onClick={() => setRole('host')}
                        className="flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-b from-slate-700 to-slate-800 hover:from-emerald-600 hover:to-emerald-800 border border-slate-600 hover:border-emerald-400 transition-all duration-300 group"
                    >
                        <span className="text-3xl mb-2 grayscale group-hover:grayscale-0 transition-all">🎤</span>
                        <span className="font-bold text-white">Host</span>
                    </button>

                    <button 
                        onClick={() => setRole('player')}
                        className="flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-b from-slate-700 to-slate-800 hover:from-blue-600 hover:to-blue-800 border border-slate-600 hover:border-blue-400 transition-all duration-300 group"
                    >
                        <span className="text-3xl mb-2 grayscale group-hover:grayscale-0 transition-all">📱</span>
                        <span className="font-bold text-white">Player</span>
                    </button>
                </div>
            </Card>

            <div className="mt-8 text-center">
               <p className="text-xs text-slate-600">
                  Powered by Gemini 2.5 • Real-time Sync
               </p>
            </div>
        </div>
      </div>
    );
  }

  // --- View: Application ---
  return (
    <div className="min-h-screen bg-slate-900 p-4 md:p-8">
        
        {/* Navigation Bar */}
        <nav className="max-w-6xl mx-auto flex justify-between items-center mb-8">
            <div 
                className="font-bold text-xl text-white cursor-pointer hover:text-emerald-400 transition-colors"
                onClick={() => setRole(null)} // Easy way to go back for demo
            >
                Singles Diaries <span className="text-emerald-500 text-sm align-top">Live</span>
            </div>
            
            <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-slate-500 bg-slate-800 px-2 py-1 rounded border border-slate-700">
                    {role === 'host' ? 'HOST MODE' : 'PLAYER MODE'}
                </span>
                {role === 'player' && sessionData && (
                    <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                        CONNECTED
                    </span>
                )}
            </div>
        </nav>

        {/* Main Content */}
        <main>
            {role === 'host' ? (
                <HostDashboard 
                    session={sessionData} 
                    onCreateSession={handleCreateSession} 
                />
            ) : (
                <PlayerDashboard 
                    session={sessionData} 
                    onJoinSession={handleJoinSession}
                />
            )}
        </main>
    </div>
  );
};

export default App;

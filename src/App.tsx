import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Github, Twitter, Music, Gamepad2 } from 'lucide-react';

export default function App() {
  return (
    <div className="relative min-h-screen font-sans selection:bg-cyan-500/30">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 contrast-150 brightness-150"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Header */}
      <header className="relative z-20 flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center shadow-lg neon-border-cyan">
            <span className="text-xl font-black text-white italic">N</span>
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-[0.2em] uppercase text-white neon-text-cyan underline decoration-cyan-500/50 underline-offset-4">
              Neon Rift
            </h1>
            <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">
              Retro Execution Environment
            </p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-[11px] font-bold tracking-widest uppercase text-slate-400">
          <a href="#" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
            <Gamepad2 size={14} /> Games
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-pink-400 transition-colors">
            <Music size={14} /> Playlist
          </a>
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center pt-10 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <SnakeGame />
        </motion.div>
      </main>

      {/* Sidebar Socials (Mock) */}
      <div className="fixed left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-6 text-slate-600">
        <div className="w-[1px] h-20 bg-slate-800 mx-auto"></div>
        <Github size={20} className="hover:text-white cursor-pointer transition-colors" />
        <Twitter size={20} className="hover:text-white cursor-pointer transition-colors" />
        <div className="w-[1px] h-20 bg-slate-800 mx-auto"></div>
      </div>

      {/* Music Player */}
      <MusicPlayer />

      {/* Footer Details */}
      <footer className="fixed bottom-0 left-0 w-full p-8 flex justify-between items-end pointer-events-none opacity-40">
        <div className="font-mono text-[8px] uppercase tracking-widest leading-loose">
          Terminal v2.4.0 <br />
          Core Status: <span className="text-cyan-400">Stable</span> <br />
          Sync: <span className="text-pink-400">Active</span>
        </div>
        <div className="text-right">
          <p className="font-mono text-[8px] uppercase tracking-[0.3em]">
            Built with AI Studio
          </p>
        </div>
      </footer>
    </div>
  );
}

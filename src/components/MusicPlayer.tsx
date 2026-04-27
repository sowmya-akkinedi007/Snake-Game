import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

const INITIAL_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Drift',
    artist: 'SynthWave AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=300&h=300&auto=format&fit=crop',
    duration: 372
  },
  {
    id: '2',
    title: 'Cyber Pulse',
    artist: 'Vector Runner',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=300&h=300&auto=format&fit=crop',
    duration: 425
  },
  {
    id: '3',
    title: 'Digital Sunset',
    artist: 'Binary Soul',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=300&h=300&auto=format&fit=crop',
    duration: 388
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = INITIAL_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio playback error", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % INITIAL_TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + INITIAL_TRACKS.length) % INITIAL_TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-50">
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-panel rounded-2xl p-4 shadow-2xl flex items-center gap-4"
      >
        {/* Album Art */}
        <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 neon-border-cyan">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentTrack.id}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={currentTrack.coverUrl}
              alt={currentTrack.title}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>
          {isPlaying && (
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <div className="flex gap-1 items-end h-6">
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [4, 16, 8, 20, 6] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.5 + i * 0.1,
                      ease: "easeInOut"
                    }}
                    className="w-1 bg-cyan-400 rounded-full"
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Info & Controls */}
        <div className="flex-grow min-w-0">
          <h3 className="text-sm font-bold text-white truncate neon-text-cyan">
            {currentTrack.title}
          </h3>
          <p className="text-xs text-slate-400 truncate tracking-wider">
            {currentTrack.artist}
          </p>

          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={prevTrack}
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Previous track"
              >
                <SkipBack size={20} />
              </button>
              <button 
                onClick={togglePlay}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all active:scale-95 neon-border-pink"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <Pause size={20} fill="white" /> : <Play size={20} fill="white" className="ml-1" />}
              </button>
              <button 
                onClick={nextTrack}
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Next track"
              >
                <SkipForward size={20} />
              </button>
            </div>
            
            <div className="flex items-center gap-2 text-slate-500">
              <Volume2 size={16} />
              <div className="w-16 h-1 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-2/3 h-full bg-pink-500" />
              </div>
            </div>
          </div>
        </div>

        <audio
          ref={audioRef}
          src={currentTrack.url}
          onEnded={nextTrack}
        />
      </motion.div>
    </div>
  );
}

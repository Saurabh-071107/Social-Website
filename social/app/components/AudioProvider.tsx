"use client";

import React, {
  createContext,
  useContext,
  useRef,
  useState,
  useEffect,
  useCallback,
} from "react";

interface AudioContextValue {
  isPlaying: boolean;
  togglePlay: () => void;
  play: () => void;
  pause: () => void;
}

const AudioContext = createContext<AudioContextValue>({
  isPlaying: false,
  togglePlay: () => {},
  play: () => {},
  pause: () => {},
});

export function useAudio() {
  return useContext(AudioContext);
}

export default function AudioProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const userInteractedRef = useRef<boolean>(false);
  const explicitlyPausedRef = useRef<boolean>(false);

  // Play handler with promise catch for autoplay browser policies
  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    explicitlyPausedRef.current = false;
    audio.volume = 0.65;
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        // Autoplay policy prevented playback
        setIsPlaying(false);
      });
  }, []);

  // Pause handler
  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    explicitlyPausedRef.current = true;
    audio.pause();
    setIsPlaying(false);
  }, []);

  // Toggle play/pause
  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, play, pause]);

  // Global user gesture auto-start listener
  useEffect(() => {
    const handleFirstGesture = () => {
      if (userInteractedRef.current) return;
      userInteractedRef.current = true;

      // Only attempt auto-start if user hasn't explicitly chosen to pause
      if (!explicitlyPausedRef.current) {
        play();
      }

      cleanupListeners();
    };

    const cleanupListeners = () => {
      window.removeEventListener("click", handleFirstGesture);
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
      window.removeEventListener("touchstart", handleFirstGesture);
    };

    window.addEventListener("click", handleFirstGesture, { passive: true });
    window.addEventListener("pointerdown", handleFirstGesture, { passive: true });
    window.addEventListener("keydown", handleFirstGesture, { passive: true });
    window.addEventListener("touchstart", handleFirstGesture, { passive: true });

    return () => {
      cleanupListeners();
    };
  }, [play]);

  // Keep internal audio state synced with native events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, []);

  return (
    <AudioContext.Provider value={{ isPlaying, togglePlay, play, pause }}>
      {/* Single, persistent audio element across the entire website */}
      <audio
        ref={audioRef}
        src="/background_music.mp3"
        loop
        preload="auto"
      />

      {children}

      {/* Floating Global Audio Pill for continuous universal control */}
      <div
        className="fixed bottom-5 left-5 sm:bottom-8 sm:left-8 z-50 select-none animate-in fade-in duration-300"
        role="region"
        aria-label="Soundtrack Controls"
      >
        <button
          onClick={togglePlay}
          aria-label={isPlaying ? "Mute Background Music" : "Play Background Music"}
          title={isPlaying ? "Pause Fest Ambience" : "Play Fest Ambience (Continuous)"}
          className={`group flex items-center gap-2.5 px-3.5 py-2 rounded-full border backdrop-blur-xl transition-all duration-200 shadow-2xl cursor-pointer active:scale-95 text-xs font-mono ${
            isPlaying
              ? "bg-[#141628]/90 border-[#B9B1D0]/30 hover:border-[#B9B1D0]/60 text-[#F4F0E8] shadow-[0_4px_24px_rgba(101,90,134,0.35)]"
              : "bg-[#0d0e1a]/80 border-white/15 hover:border-white/30 text-zinc-400 hover:text-white"
          }`}
        >
          {/* Animated Equalizer bars when playing / Muted icon when paused */}
          <div className="flex items-center justify-center w-4 h-4">
            {isPlaying ? (
              <div className="flex items-end gap-[2px] h-3.5">
                <span className="w-[2px] bg-[#d48b9f] rounded-full animate-pulse h-2" />
                <span className="w-[2px] bg-[#f4f0e8] rounded-full animate-pulse h-3.5" style={{ animationDelay: "150ms" }} />
                <span className="w-[2px] bg-[#B9B1D0] rounded-full animate-pulse h-2.5" style={{ animationDelay: "300ms" }} />
              </div>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            )}
          </div>

          {/* Soundtrack Label */}
          <span className="hidden sm:inline font-medium tracking-tight">
            {isPlaying ? "Fest Soundtrack" : "Soundtrack Paused"}
          </span>

          {/* Status Indicator Dot */}
          <span
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              isPlaying
                ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                : "bg-zinc-500"
            }`}
          />
        </button>
      </div>
    </AudioContext.Provider>
  );
}

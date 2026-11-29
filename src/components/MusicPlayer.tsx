"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import YouTube, {
  type YouTubeEvent,
  type YouTubePlayer,
  type YouTubeProps,
} from "react-youtube";
import { WEDDING_DATA } from "@/lib/weddingData";
import { MusicIcon, MusicMutedIcon } from "./Icons";
import { useInvitation } from "./InvitationProvider";

export function MusicPlayer() {
  const { isOpen, registerMusicStarter, showToast } = useInvitation();
  const playerRef = useRef<YouTubePlayer | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const userPausedRef = useRef(false);
  const wantPlayRef = useRef(false);

  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [origin, setOrigin] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.location.origin &&
      window.location.origin !== "null"
    ) {
      setOrigin(window.location.origin);
    }
  }, []);

  const tryStartPlayback = useCallback(() => {
    wantPlayRef.current = true;
    const player = playerRef.current;
    if (!player || userPausedRef.current) return;

    try {
      player.unMute?.();
      player.setVolume?.(100);
      player.playVideo();
    } catch {
      // Browser autoplay policy may still block until next gesture
    }
  }, []);

  // Register synchronous starter so tapping "Buka undangan" plays audio immediately on iOS/Android
  useEffect(() => {
    registerMusicStarter(tryStartPlayback);
    return () => registerMusicStarter(null);
  }, [registerMusicStarter, tryStartPlayback]);

  // Also attempt playback if player finishes loading right after Cover is opened
  useEffect(() => {
    if (isOpen && isReady && !isPlaying && !userPausedRef.current) {
      tryStartPlayback();
    }
  }, [isOpen, isReady, isPlaying, tryStartPlayback]);

  // Fallback for browsers that still wait for a tap after YouTube iframe becomes ready
  useEffect(() => {
    if (!isOpen || !isReady || isPlaying || hasError || userPausedRef.current) {
      return;
    }

    const handleFirstInteraction = (event: Event) => {
      const target = event.target as Node | null;
      if (target && buttonRef.current?.contains(target)) return;
      tryStartPlayback();
    };

    window.addEventListener("pointerdown", handleFirstInteraction, {
      passive: true,
    });
    window.addEventListener("touchstart", handleFirstInteraction, {
      passive: true,
    });
    window.addEventListener("click", handleFirstInteraction, { passive: true });
    window.addEventListener("keydown", handleFirstInteraction, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };
  }, [isOpen, isReady, isPlaying, hasError, tryStartPlayback]);

  const opts = useMemo<YouTubeProps["opts"]>(
    () => ({
      height: "200",
      width: "200",
      playerVars: {
        playsinline: 1,
        controls: 0,
        loop: 1,
        playlist: WEDDING_DATA.youtubeVideoId,
        rel: 0,
        ...(origin ? { origin } : {}),
      },
    }),
    [origin]
  );

  const handleReady = (event: YouTubeEvent) => {
    playerRef.current = event.target;
    setIsReady(true);

    if (wantPlayRef.current && !userPausedRef.current) {
      try {
        event.target.unMute?.();
        event.target.setVolume?.(100);
        event.target.playVideo();
      } catch {
        // Will start on next user interaction via listener above
      }
    }
  };

  const handleStateChange = (event: YouTubeEvent<number>) => {
    if (event.data === 1) {
      setIsPlaying(true);
    } else if (event.data === 2) {
      setIsPlaying(false);
    } else if (event.data === 0) {
      try {
        event.target.seekTo(0, true);
        event.target.playVideo();
      } catch {
        // Ignore replay error
      }
    }
  };

  const handleError = () => {
    setHasError(true);
    setIsPlaying(false);
  };

  const handleToggle = () => {
    if (!isReady || !playerRef.current) {
      showToast("Musik masih memuat. Coba ketuk kembali sesaat lagi");
      return;
    }

    try {
      const state = playerRef.current.getPlayerState();
      if (state === 1) {
        userPausedRef.current = true;
        wantPlayRef.current = false;
        playerRef.current.pauseVideo();
      } else {
        userPausedRef.current = false;
        wantPlayRef.current = true;
        playerRef.current.unMute?.();
        playerRef.current.setVolume?.(100);
        playerRef.current.playVideo();
      }
    } catch {
      showToast(
        "Musik tidak dapat diputar. Ketuk kembali atau muat ulang halaman"
      );
    }
  };

  return (
    <>
      {isOpen && !hasError && (
        <button
          ref={buttonRef}
          id="music"
          type="button"
          onClick={handleToggle}
          aria-label={isPlaying ? "Jeda musik latar" : "Putar musik latar"}
          aria-pressed={isPlaying}
          title={isPlaying ? "Jeda musik" : "Putar musik"}
          className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-50 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-gold-soft/70 bg-teak text-gold-soft shadow-[0_8px_22px_-8px_rgba(27,17,13,0.65)] transition-[transform,background-color,border-color] duration-150 hover:-translate-y-0.5 hover:border-gold-soft hover:bg-teak-deep active:translate-y-0.5 active:scale-95 lg:right-6 lg:bottom-6"
        >
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-1 rounded-full border border-dashed border-gold-soft/45 ${
              isPlaying ? "spin-disc" : ""
            }`}
          />
          {isPlaying ? (
            <MusicIcon className="relative z-[1] h-5 w-5" />
          ) : (
            <MusicMutedIcon className="relative z-[1] h-5 w-5 opacity-80" />
          )}
        </button>
      )}

      <div
        id="ytbox"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 -left-[9999px] h-[220px] w-[220px] overflow-hidden"
      >
        <YouTube
          videoId={WEDDING_DATA.youtubeVideoId}
          opts={opts}
          onReady={handleReady}
          onStateChange={handleStateChange}
          onError={handleError}
        />
      </div>
    </>
  );
}

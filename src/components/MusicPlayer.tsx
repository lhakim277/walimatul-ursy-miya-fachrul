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
  const { showToast } = useInvitation();
  const playerRef = useRef<YouTubePlayer | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const userPausedRef = useRef(false);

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

  // Fallback for browsers that block unmuted autoplay on load (iOS Safari, Chrome):
  // start playback seamlessly on the first tap, click, or key press anywhere on the page.
  useEffect(() => {
    if (!isReady || isPlaying || hasError || userPausedRef.current) return;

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
  }, [isReady, isPlaying, hasError, tryStartPlayback]);

  const opts = useMemo<YouTubeProps["opts"]>(
    () => ({
      height: "200",
      width: "200",
      playerVars: {
        autoplay: 1,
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

    if (!userPausedRef.current) {
      try {
        event.target.unMute?.();
        event.target.setVolume?.(100);
        event.target.playVideo();
      } catch {
        // Will start on first user interaction via listener above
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
        playerRef.current.pauseVideo();
      } else {
        userPausedRef.current = false;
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

  if (hasError) return null;

  return (
    <>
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

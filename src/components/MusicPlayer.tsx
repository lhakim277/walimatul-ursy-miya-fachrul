"use client";

import { useEffect, useRef, useState } from "react";
import YouTube, {
  type YouTubeEvent,
  type YouTubePlayer,
  type YouTubeProps,
} from "react-youtube";
import { WEDDING_DATA } from "@/lib/weddingData";
import { MusicIcon } from "./Icons";
import { useInvitation } from "./InvitationProvider";

export function MusicPlayer() {
  const { showToast } = useInvitation();
  const playerRef = useRef<YouTubePlayer | null>(null);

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

  const opts: YouTubeProps["opts"] = {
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
  };

  const handleReady = (event: YouTubeEvent) => {
    playerRef.current = event.target;
    setIsReady(true);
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
        playerRef.current.pauseVideo();
      } else {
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
        id="music"
        type="button"
        onClick={handleToggle}
        aria-label={isPlaying ? "Jeda musik latar" : "Putar musik latar"}
        aria-pressed={isPlaying}
        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border border-gold-soft/35 bg-teak-deep/60 px-3 py-2 text-[0.8125rem] font-medium text-pearl transition-colors hover:border-gold-soft"
      >
        {isPlaying ? (
          <span
            aria-hidden="true"
            className="flex h-3.5 items-end justify-center gap-[2px]"
          >
            <span className="eq-bar-1 h-full w-[2px] origin-bottom bg-gold-soft" />
            <span className="eq-bar-2 h-full w-[2px] origin-bottom bg-gold-soft" />
            <span className="eq-bar-3 h-full w-[2px] origin-bottom bg-gold-soft" />
          </span>
        ) : (
          <MusicIcon className="h-4 w-4 text-gold-soft" />
        )}
        <span>{isPlaying ? "Jeda musik" : "Putar musik"}</span>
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

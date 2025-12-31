'use client';

import { useEffect, useRef, useState } from 'react';

interface YouTubePlayerProps {
  videoId: string;
  onEnd?: () => void;
  onReady?: () => void;
}

type YouTubePlayerInstance = {
  loadVideoById(videoId: string): void;
  destroy(): void;
};

type YouTubePlayerState = {
  ENDED: number;
  PLAYING: number;
  PAUSED: number;
  BUFFERING: number;
  CUED: number;
};

type YouTubePlayerConstructor = new (
  elementId: HTMLElement | string,
  config: {
    videoId: string;
    playerVars?: Record<string, unknown>;
    events?: {
      onReady?: () => void;
      onStateChange?: (event: { data: number }) => void;
    };
  },
) => YouTubePlayerInstance;

export default function YouTubePlayer({
  videoId,
  onEnd,
  onReady,
}: YouTubePlayerProps) {
  const playerRef = useRef<HTMLDivElement>(null);
  const playerInstanceRef = useRef<YouTubePlayerInstance | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let player: YouTubePlayerInstance | null = null;

    const loadYouTubeAPI = () => {
      if (window.YT && window.YT.Player) {
        initializePlayer();
        return;
      }

      window.onYouTubeIframeAPIReady = () => {
        initializePlayer();
      };

      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        const firstScriptTag = document.getElementsByTagName('script')[0];
        if (firstScriptTag?.parentNode) {
          firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
        }
      }
    };

    const initializePlayer = () => {
      if (!playerRef.current || !window.YT || !window.YT.Player) return;

      player = new window.YT.Player(playerRef.current, {
        videoId,
        playerVars: {
          autoplay: 0,
          controls: 1,
          rel: 0,
          modestbranding: 1,
        },
        events: {
          onReady: () => {
            setIsReady(true);
            onReady?.();
          },
          onStateChange: event => {
            if (event.data === window.YT.PlayerState.ENDED) {
              onEnd?.();
            }
          },
        },
      });

      playerInstanceRef.current = player;
    };

    loadYouTubeAPI();

    return () => {
      if (player) {
        try {
          player.destroy();
        } catch {
          // 忽略销毁错误
        }
      }
    };
  }, [videoId, onEnd, onReady]);

  useEffect(() => {
    if (playerInstanceRef.current && isReady) {
      playerInstanceRef.current.loadVideoById(videoId);
    }
  }, [videoId, isReady]);

  return (
    <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
      <div ref={playerRef} className="absolute left-0 top-0 h-full w-full" />
      {!isReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
          <div className="text-white">加载中...</div>
        </div>
      )}
    </div>
  );
}

declare global {
  interface Window {
    YT: {
      Player: YouTubePlayerConstructor;
      PlayerState: YouTubePlayerState;
    };
    onYouTubeIframeAPIReady: () => void;
  }
}

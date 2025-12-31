'use client';

import { useEffect, useRef, useState } from 'react';

interface YouTubePlayerProps {
  videoId: string;
  onEnd?: () => void;
  onReady?: () => void;
}

export default function YouTubePlayer({
  videoId,
  onEnd,
  onReady,
}: YouTubePlayerProps) {
  const playerRef = useRef<HTMLDivElement>(null);
  const playerInstanceRef = useRef<YT.Player | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let player: YT.Player | null = null;

    // 加载 YouTube IFrame API
    const loadYouTubeAPI = () => {
      if (window.YT && window.YT.Player) {
        initializePlayer();
        return;
      }

      // 如果 API 还没加载，设置回调
      window.onYouTubeIframeAPIReady = () => {
        initializePlayer();
      };

      // 加载脚本
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        const firstScriptTag = document.getElementsByTagName('script')[0];
        if (firstScriptTag.parentNode) {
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
          onStateChange: (event: { data: number }) => {
            // 视频播放结束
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
        } catch (e) {
          // 忽略销毁错误
        }
      }
    };
  }, [videoId, onEnd, onReady]);

  // 当 videoId 改变时，更新播放器
  useEffect(() => {
    if (playerInstanceRef.current && isReady) {
      playerInstanceRef.current.loadVideoById(videoId);
    }
  }, [videoId, isReady]);

  return (
    <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
      <div
        ref={playerRef}
        className="absolute top-0 left-0 h-full w-full"
      />
      {!isReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
          <div className="text-white">加载中...</div>
        </div>
      )}
    </div>
  );
}

// YouTube API 类型定义
declare namespace YT {
  interface Player {
    loadVideoById(videoId: string): void;
    destroy(): void;
  }

  interface PlayerState {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  }

  interface PlayerConstructor {
    new (
      elementId: HTMLElement | string,
      config: {
        videoId: string;
        playerVars?: Record<string, unknown>;
        events?: {
          onReady?: () => void;
          onStateChange?: (event: { data: number }) => void;
        };
      }
    ): Player;
  }
}

// 扩展 Window 接口以包含 YouTube API
declare global {
  interface Window {
    YT: {
      Player: YT.PlayerConstructor;
      PlayerState: YT.PlayerState;
    };
    onYouTubeIframeAPIReady: () => void;
  }
}


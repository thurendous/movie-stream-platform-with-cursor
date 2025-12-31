'use client';

import type { Chapter } from '@/app/types/course';
import { formatDuration } from '@/app/lib/data';
import Link from 'next/link';

interface ChapterListProps {
  chapters: Chapter[];
  currentVideoId?: string;
  onVideoSelect?: (chapterId: string, videoId: string) => void;
  courseId?: string; // 用于生成链接
  interactive?: boolean; // 是否可交互
  completedVideos?: Set<string>; // 已完成的视频ID集合
}

export default function ChapterList({
  chapters,
  currentVideoId,
  onVideoSelect,
  courseId,
  interactive = true,
  completedVideos = new Set(),
}: ChapterListProps) {
  const getTotalDuration = (chapter: Chapter): number => {
    return chapter.videos.reduce((sum, video) => sum + video.duration, 0);
  };

  return (
    <div className="space-y-4">
      {chapters.map(chapter => (
        <div key={chapter.id} className="border-b border-gray-200 pb-4 last:border-b-0">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">{chapter.title}</h3>
            <span className="text-sm text-gray-500">
              {formatDuration(getTotalDuration(chapter))}
            </span>
          </div>
          <ul className="space-y-1">
            {chapter.videos.map((video, index) => {
              const isActive = video.id === currentVideoId;
              const isCompleted = completedVideos.has(video.id);
              const content = (
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    {isCompleted && (
                      <svg
                        className="w-4 h-4 text-green-600 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                    <span className="truncate">
                      {index + 1}. {video.title}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 flex-shrink-0">
                    {formatDuration(video.duration)}
                  </span>
                </div>
              );

              // 如果有 courseId 且没有 onVideoSelect，使用链接
              if (courseId && !onVideoSelect && interactive) {
                return (
                  <li key={video.id}>
                    <Link
                      href={`/courses/${courseId}/learn?video=${video.id}`}
                      className={`block w-full text-left rounded px-3 py-2 text-sm transition-colors ${
                        isActive
                          ? 'bg-blue-100 text-blue-700 font-medium'
                          : isCompleted
                          ? 'text-gray-600 hover:bg-gray-50'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {content}
                    </Link>
                  </li>
                );
              }

              // 如果有 onVideoSelect，使用按钮
              if (onVideoSelect && interactive) {
                return (
                  <li key={video.id}>
                    <button
                      onClick={() => onVideoSelect(chapter.id, video.id)}
                      className={`w-full text-left rounded px-3 py-2 text-sm transition-colors ${
                        isActive
                          ? 'bg-blue-100 text-blue-700 font-medium'
                          : isCompleted
                          ? 'text-gray-600 hover:bg-gray-50'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {content}
                    </button>
                  </li>
                );
              }

              // 只读模式
              return (
                <li
                  key={video.id}
                  className={`rounded px-3 py-2 text-sm ${
                    isActive
                      ? 'bg-blue-100 text-blue-700 font-medium'
                      : isCompleted
                      ? 'text-gray-600'
                      : 'text-gray-700'
                  }`}
                >
                  {content}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}


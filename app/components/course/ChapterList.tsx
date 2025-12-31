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
        <div
          key={chapter.id}
          className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm"
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-900">{chapter.title}</h3>
              <p className="text-xs text-slate-500">
                {chapter.videos.length} 节课
              </p>
            </div>
            <span className="text-sm font-medium text-slate-600">
              {formatDuration(getTotalDuration(chapter))}
            </span>
          </div>
          <ul className="space-y-3">
            {chapter.videos.map((video, index) => {
              const isActive = video.id === currentVideoId;
              const isCompleted = completedVideos.has(video.id);

              const stateClasses = isActive
                ? 'border-sky-200 bg-sky-50 text-slate-900 shadow-lg shadow-sky-100'
                : isCompleted
                ? 'border-emerald-100 bg-emerald-50 text-emerald-900'
                : 'border-slate-100 bg-white text-slate-700 hover:border-slate-200 hover:bg-slate-50';

              const content = (
                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-1 items-center gap-3 min-w-0">
                    <div
                      className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                        isActive
                          ? 'border-sky-200 bg-white text-slate-900'
                          : 'border-slate-200 text-slate-500'
                      }`}
                    >
                      {index + 1}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-medium">{video.title}</p>
                      {isCompleted && (
                        <span className="text-xs text-emerald-600">已完成</span>
                      )}
                    </div>
                  </div>
                  <span className="text-xs text-slate-500">
                    {formatDuration(video.duration)}
                  </span>
                </div>
              );

              if (courseId && !onVideoSelect && interactive) {
                return (
                  <li key={video.id}>
                    <Link
                      href={`/courses/${courseId}/learn?video=${video.id}`}
                      className={`block w-full rounded-2xl border px-4 py-3 text-left text-sm transition duration-200 ${stateClasses}`}
                    >
                      {content}
                    </Link>
                  </li>
                );
              }

              if (onVideoSelect && interactive) {
                return (
                  <li key={video.id}>
                    <button
                      onClick={() => onVideoSelect(chapter.id, video.id)}
                      className={`w-full rounded-2xl border px-4 py-3 text-left text-sm transition duration-200 ${stateClasses}`}
                    >
                      {content}
                    </button>
                  </li>
                );
              }

              return (
                <li
                  key={video.id}
                  className={`rounded-2xl border px-4 py-3 text-sm ${stateClasses}`}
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


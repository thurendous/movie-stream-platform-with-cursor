'use client';

import { getCourseCompletionPercentage } from '@/app/lib/progress';
import type { Course } from '@/app/types/course';

interface CourseProgressProps {
  course: Course;
}

export default function CourseProgress({ course }: CourseProgressProps) {
  const totalVideos = course.chapters.reduce(
    (sum, chapter) => sum + chapter.videos.length,
    0,
  );
  const percentage = getCourseCompletionPercentage(course.id, totalVideos);

  if (totalVideos === 0) return null;

  return (
    <div
      className="mb-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
      aria-label="学习进度"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-900">学习进度</p>
          <p className="text-xs text-slate-500">
            已完成 {percentage}% · 共 {totalVideos} 节课
          </p>
        </div>
        <span className="text-lg font-semibold text-slate-900">
          {percentage}%
        </span>
      </div>

      <div
        className="mt-4 h-2 rounded-full bg-slate-200"
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-2 rounded-full bg-sky-500 transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}


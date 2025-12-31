'use client';

import { getCourseCompletionPercentage } from '@/app/lib/progress';
import type { Course } from '@/app/types/course';

interface CourseProgressProps {
  course: Course;
}

export default function CourseProgress({ course }: CourseProgressProps) {
  const totalVideos = course.chapters.reduce(
    (sum, chapter) => sum + chapter.videos.length,
    0
  );
  const percentage = getCourseCompletionPercentage(course.id, totalVideos);

  if (totalVideos === 0) return null;

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">学习进度</span>
        <span className="text-sm text-gray-600">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div
          className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}


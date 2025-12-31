'use client';

import { useMemo } from 'react';
import { getCourseProgress } from '@/app/lib/progress';
import ChapterList from './ChapterList';
import type { Chapter } from '@/app/types/course';

interface ChapterListWithProgressProps {
  chapters: Chapter[];
  courseId: string;
}

export default function ChapterListWithProgress({
  chapters,
  courseId,
}: ChapterListWithProgressProps) {
  const completedVideos = useMemo(
    () => getCourseProgress(courseId),
    [courseId],
  );

  return (
    <ChapterList
      chapters={chapters}
      courseId={courseId}
      interactive={true}
      completedVideos={completedVideos}
    />
  );
}


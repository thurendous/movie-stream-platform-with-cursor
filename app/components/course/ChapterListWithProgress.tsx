'use client';

import { useEffect, useState } from 'react';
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
  const [completedVideos, setCompletedVideos] = useState<Set<string>>(new Set());

  useEffect(() => {
    // 在客户端加载进度
    const progress = getCourseProgress(courseId);
    setCompletedVideos(progress);
  }, [courseId]);

  return (
    <ChapterList
      chapters={chapters}
      courseId={courseId}
      interactive={true}
      completedVideos={completedVideos}
    />
  );
}


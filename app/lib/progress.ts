// 学习进度管理工具函数

const STORAGE_KEY_PREFIX = 'course_progress_';

/**
 * 获取课程的学习进度
 */
export function getCourseProgress(courseId: string): Set<string> {
  if (typeof window === 'undefined') return new Set();
  
  try {
    const stored = localStorage.getItem(`${STORAGE_KEY_PREFIX}${courseId}`);
    if (stored) {
      const videoIds = JSON.parse(stored) as string[];
      return new Set(videoIds);
    }
  } catch (error) {
    console.error('Failed to load course progress:', error);
  }
  
  return new Set();
}

/**
 * 标记视频为已完成
 */
export function markVideoCompleted(courseId: string, videoId: string): void {
  if (typeof window === 'undefined') return;
  
  try {
    const progress = getCourseProgress(courseId);
    progress.add(videoId);
    localStorage.setItem(
      `${STORAGE_KEY_PREFIX}${courseId}`,
      JSON.stringify(Array.from(progress))
    );
  } catch (error) {
    console.error('Failed to save course progress:', error);
  }
}

/**
 * 检查视频是否已完成
 */
export function isVideoCompleted(courseId: string, videoId: string): boolean {
  const progress = getCourseProgress(courseId);
  return progress.has(videoId);
}

/**
 * 获取课程的完成百分比
 */
export function getCourseCompletionPercentage(
  courseId: string,
  totalVideos: number
): number {
  if (totalVideos === 0) return 0;
  const progress = getCourseProgress(courseId);
  return Math.round((progress.size / totalVideos) * 100);
}

/**
 * 清除课程进度
 */
export function clearCourseProgress(courseId: string): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(`${STORAGE_KEY_PREFIX}${courseId}`);
  } catch (error) {
    console.error('Failed to clear course progress:', error);
  }
}


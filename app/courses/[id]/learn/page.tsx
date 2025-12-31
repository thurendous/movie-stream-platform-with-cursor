'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { getCourseById } from '@/app/lib/data';
import { markVideoCompleted, getCourseProgress } from '@/app/lib/progress';
import type { Course, Video } from '@/app/types/course';
import YouTubePlayer from '@/app/components/video/YouTubePlayer';
import ChapterList from '@/app/components/course/ChapterList';

export default function LearnPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const courseId = params.id as string;
  const videoIdFromUrl = searchParams.get('video');
  
  const [course, setCourse] = useState<Course | null>(null);
  const [currentVideo, setCurrentVideo] = useState<Video | null>(null);
  const [currentChapterId, setCurrentChapterId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [completedVideos, setCompletedVideos] = useState<Set<string>>(new Set());

  // 根据视频ID查找视频
  const findVideoById = useCallback((videoId: string, courseData: Course): { chapterId: string; video: Video } | null => {
    for (const chapter of courseData.chapters) {
      const video = chapter.videos.find(v => v.id === videoId);
      if (video) {
        return { chapterId: chapter.id, video };
      }
    }
    return null;
  }, []);

  // 获取课程数据
  useEffect(() => {
    async function loadCourse() {
      const courseData = await getCourseById(courseId);
      if (!courseData) {
        router.push('/');
        return;
      }
      setCourse(courseData);
      
      // 加载学习进度
      const progress = getCourseProgress(courseId);
      setCompletedVideos(progress);
      
      // 如果URL中有video参数，尝试加载该视频
      if (videoIdFromUrl) {
        const found = findVideoById(videoIdFromUrl, courseData);
        if (found) {
          setCurrentVideo(found.video);
          setCurrentChapterId(found.chapterId);
          setLoading(false);
          return;
        }
      }
      
      // 否则设置第一个视频为当前视频
      if (courseData.chapters.length > 0 && courseData.chapters[0].videos.length > 0) {
        const firstVideo = courseData.chapters[0].videos[0];
        setCurrentVideo(firstVideo);
        setCurrentChapterId(courseData.chapters[0].id);
      }
      setLoading(false);
    }
    loadCourse();
  }, [courseId, router, videoIdFromUrl, findVideoById]);

  // 查找下一个视频
  const findNextVideo = useCallback((currentVideoId: string): { chapterId: string; video: Video } | null => {
    if (!course) return null;

    let found = false;
    for (const chapter of course.chapters) {
      for (let i = 0; i < chapter.videos.length; i++) {
        if (found) {
          return { chapterId: chapter.id, video: chapter.videos[i] };
        }
        if (chapter.videos[i].id === currentVideoId) {
          found = true;
          // 检查当前章节是否还有下一个视频
          if (i < chapter.videos.length - 1) {
            return { chapterId: chapter.id, video: chapter.videos[i + 1] };
          }
        }
      }
    }
    return null;
  }, [course]);

  // 获取下一个视频
  const getNextVideo = useCallback((): { chapterId: string; video: Video } | null => {
    if (!currentVideo || !course) return null;
    return findNextVideo(currentVideo.id);
  }, [currentVideo, course, findNextVideo]);

  // 跳转到下一个视频
  const goToNextVideo = useCallback(() => {
    const next = getNextVideo();
    if (next) {
      setCurrentVideo(next.video);
      setCurrentChapterId(next.chapterId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [getNextVideo]);

  // 视频播放结束处理
  const handleVideoEnd = useCallback(() => {
    if (!currentVideo || !course) return;

    // 标记当前视频为已完成
    markVideoCompleted(course.id, currentVideo.id);
    
    // 更新本地状态
    setCompletedVideos(prev => {
      const updated = new Set(prev);
      updated.add(currentVideo.id);
      return updated;
    });

    // 自动跳转到下一个视频
    goToNextVideo();
  }, [currentVideo, course, goToNextVideo]);

  // 视频准备完成时标记为已观看（可选）
  const handleVideoReady = useCallback(() => {
    // 可以在这里添加其他逻辑
  }, []);

  // 选择视频
  const handleVideoSelect = useCallback((chapterId: string, videoId: string) => {
    if (!course) return;

    for (const chapter of course.chapters) {
      if (chapter.id === chapterId) {
        const video = chapter.videos.find(v => v.id === videoId);
        if (video) {
          setCurrentVideo(video);
          setCurrentChapterId(chapterId);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        break;
      }
    }
  }, [course]);

  // 计算总视频数
  const totalVideos = course?.chapters.reduce(
    (sum, chapter) => sum + chapter.videos.length,
    0
  ) || 0;

  if (loading || !course || !currentVideo) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-gray-600">加载中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link
              href={`/courses/${courseId}`}
              className="text-blue-600 hover:text-blue-800 transition-colors"
            >
              ← 返回课程详情
            </Link>
            <h1 className="text-lg font-semibold text-gray-900 truncate max-w-md">
              {course.title}
            </h1>
            <div className="w-20" /> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Video Player Section */}
          <div className="flex-1">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">
                  {currentVideo.title}
                </h2>
                {currentVideo.description && (
                  <p className="mt-2 text-gray-600 text-sm">
                    {currentVideo.description}
                  </p>
                )}
              </div>
              <div className="bg-black">
                <YouTubePlayer
                  videoId={currentVideo.youtubeId}
                  onEnd={handleVideoEnd}
                  onReady={handleVideoReady}
                />
              </div>
              {/* Next Video Button */}
              {getNextVideo() && (
                <div className="p-4 border-t border-gray-200">
                  <button
                    onClick={goToNextVideo}
                    className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <span>下一课</span>
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Chapter List Sidebar */}
          <div className="lg:w-80">
            <div className="bg-white rounded-lg shadow-md p-4 sticky top-20">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                课程内容
              </h3>
              <div className="max-h-[calc(100vh-200px)] overflow-y-auto">
                <ChapterList
                  chapters={course.chapters}
                  currentVideoId={currentVideo.id}
                  onVideoSelect={handleVideoSelect}
                  courseId={course.id}
                  completedVideos={completedVideos}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


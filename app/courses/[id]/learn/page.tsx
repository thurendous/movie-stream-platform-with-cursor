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

  const findVideoById = useCallback(
    (videoId: string, courseData: Course): { chapterId: string; video: Video } | null => {
      for (const chapter of courseData.chapters) {
        const video = chapter.videos.find(v => v.id === videoId);
        if (video) {
          return { chapterId: chapter.id, video };
        }
      }
      return null;
    },
    [],
  );

  useEffect(() => {
    async function loadCourse() {
      const courseData = await getCourseById(courseId);
      if (!courseData) {
        router.push('/');
        return;
      }
      setCourse(courseData);

      const progress = getCourseProgress(courseId);
      setCompletedVideos(progress);

      if (videoIdFromUrl) {
        const found = findVideoById(videoIdFromUrl, courseData);
        if (found) {
          setCurrentVideo(found.video);
          setCurrentChapterId(found.chapterId);
          setLoading(false);
          return;
        }
      }

      if (courseData.chapters.length > 0 && courseData.chapters[0].videos.length > 0) {
        const firstVideo = courseData.chapters[0].videos[0];
        setCurrentVideo(firstVideo);
        setCurrentChapterId(courseData.chapters[0].id);
      }
      setLoading(false);
    }
    loadCourse();
  }, [courseId, router, videoIdFromUrl, findVideoById]);

  const findNextVideo = useCallback(
    (currentVideoId: string): { chapterId: string; video: Video } | null => {
      if (!course) return null;

      let found = false;
      for (const chapter of course.chapters) {
        for (let i = 0; i < chapter.videos.length; i++) {
          if (found) {
            return { chapterId: chapter.id, video: chapter.videos[i] };
          }
          if (chapter.videos[i].id === currentVideoId) {
            found = true;
            if (i < chapter.videos.length - 1) {
              return { chapterId: chapter.id, video: chapter.videos[i + 1] };
            }
          }
        }
      }
      return null;
    },
    [course],
  );

  const getNextVideo = useCallback((): { chapterId: string; video: Video } | null => {
    if (!currentVideo || !course) return null;
    return findNextVideo(currentVideo.id);
  }, [currentVideo, course, findNextVideo]);

  const goToNextVideo = useCallback(() => {
    const next = getNextVideo();
    if (next) {
      setCurrentVideo(next.video);
      setCurrentChapterId(next.chapterId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [getNextVideo]);

  const handleVideoEnd = useCallback(() => {
    if (!currentVideo || !course) return;

    markVideoCompleted(course.id, currentVideo.id);

    setCompletedVideos(prev => {
      const updated = new Set(prev);
      updated.add(currentVideo.id);
      return updated;
    });

    goToNextVideo();
  }, [currentVideo, course, goToNextVideo]);

  const handleVideoReady = useCallback(() => {
    // 预留 hook
  }, []);

  const handleVideoSelect = useCallback(
    (chapterId: string, videoId: string) => {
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
    },
    [course],
  );

  const totalVideos =
    course?.chapters.reduce((sum, chapter) => sum + chapter.videos.length, 0) ?? 0;

  if (loading || !course || !currentVideo) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f6fb]">
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-4 text-slate-600 shadow-sm">
          正在加载课程...
        </div>
      </div>
    );
  }

  const progressPercentage =
    totalVideos === 0
      ? 0
      : Math.round((completedVideos.size / totalVideos) * 100);
  const nextVideoData = getNextVideo();
  const currentChapter =
    course.chapters.find(chapter => chapter.id === currentChapterId) ?? null;

  return (
    <div className="min-h-screen bg-[#f5f6fb]">
      <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href={`/courses/${courseId}`}
            className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
          >
            ← 返回课程详情
          </Link>
          <div className="text-xs uppercase tracking-[0.4em] text-slate-400">
            LEARNING MODE
          </div>
          <span className="text-sm text-slate-500">
            {completedVideos.size}/{totalVideos} 节完成
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          <section className="flex-1 space-y-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 px-6 py-5">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
                  {course.title}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                  {currentVideo.title}
                </h2>
                {currentVideo.description && (
                  <p className="mt-2 text-sm text-slate-600">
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
              {nextVideoData && (
                <div className="border-t border-slate-200 px-6 py-5">
                  <button
                    onClick={goToNextVideo}
                    className="flex w-full items-center justify-between rounded-2xl bg-sky-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
                  >
                    <span>下一课：{nextVideoData.video.title}</span>
                    <svg
                      className="h-5 w-5"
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

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs text-slate-500">当前章节</p>
                <p className="mt-2 text-base font-semibold text-slate-900">
                  {currentChapter?.title ?? '尚未选择'}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-500">学习进度</p>
                  <span className="text-xs text-slate-500">
                    {completedVideos.size}/{totalVideos} 节
                  </span>
                </div>
                <p className="mt-2 text-2xl font-semibold text-slate-900">
                  {progressPercentage}%
                </p>
                <div className="mt-3 h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-sky-500 transition-all"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>
            </div>
          </section>

          <aside className="lg:w-[360px]">
            <div className="sticky top-28 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">课程内容</h3>
                <span className="text-xs text-slate-500">
                  {completedVideos.size}/{totalVideos} 完成
                </span>
              </div>
              <div className="max-h-[calc(100vh-220px)] overflow-y-auto pr-1">
                <ChapterList
                  chapters={course.chapters}
                  currentVideoId={currentVideo.id}
                  onVideoSelect={handleVideoSelect}
                  courseId={course.id}
                  completedVideos={completedVideos}
                />
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

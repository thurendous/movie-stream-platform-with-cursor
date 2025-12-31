import Image from 'next/image';
import Link from 'next/link';
import type { Course } from '@/app/types/course';
import { formatDuration } from '@/app/lib/data';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const totalLessons = course.chapters.reduce(
    (sum, chapter) => sum + chapter.videos.length,
    0,
  );

  return (
    <Link
      href={`/courses/${course.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_25px_70px_rgba(15,23,42,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
    >
      <div className="relative mb-5 h-48 w-full overflow-hidden rounded-2xl bg-slate-200">
        <Image
          src={course.thumbnail}
          alt={course.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-white/90 px-3 py-1 text-slate-900">
            {course.chapters.length} 章节
          </span>
          <span className="rounded-full bg-sky-100 px-3 py-1 text-sky-700">
            {totalLessons} 节课
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col">
        <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
          {course.instructor}
        </p>
        <h3 className="mt-3 text-xl font-semibold text-slate-900 line-clamp-2 transition group-hover:text-slate-700">
          {course.title}
        </h3>
        <p className="mt-3 text-sm text-slate-600 line-clamp-3">
          {course.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-6 text-sm text-slate-700">
          <div>
            <p className="text-xs text-slate-500">时长</p>
            <p className="font-semibold">{formatDuration(course.totalDuration)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">章节</p>
            <p className="font-semibold">{course.chapters.length}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">课节</p>
            <p className="font-semibold">{totalLessons}</p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-sm font-semibold text-slate-900">
          <span>探索课程</span>
          <svg
            className="h-5 w-5 transition-transform group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 12h14m-6-6l6 6-6 6"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
}


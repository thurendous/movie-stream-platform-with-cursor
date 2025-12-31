import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { getCourseById, formatDuration } from '@/app/lib/data';
import ChapterListWithProgress from '@/app/components/course/ChapterListWithProgress';
import CourseProgress from '@/app/components/course/CourseProgress';

interface CourseDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: CourseDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const course = await getCourseById(id);

  if (!course) {
    return {
      title: '课程未找到',
    };
  }

  return {
    title: `${course.title} - 在线视频学习平台`,
    description: course.description,
  };
}

export default async function CourseDetailPage({
  params,
}: CourseDetailPageProps) {
  const { id } = await params;
  const course = await getCourseById(id);

  if (!course) {
    notFound();
  }


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-800 transition-colors"
          >
            ← 返回首页
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Course Header */}
          <div className="relative h-64 w-full bg-gray-200">
            <Image
              src={course.thumbnail}
              alt={course.title}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>

          <div className="p-6 md:p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {course.title}
            </h1>
            <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
              <span>讲师：{course.instructor}</span>
              <span>•</span>
              <span>时长：{formatDuration(course.totalDuration)}</span>
            </div>
            <p className="text-gray-700 mb-6 leading-relaxed">
              {course.description}
            </p>

            {/* Course Progress */}
            <CourseProgress course={course} />

            {/* Start Learning Button */}
            <Link
              href={`/courses/${course.id}/learn`}
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors mb-8"
            >
              开始学习
            </Link>

            {/* Chapters */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                课程内容
              </h2>
              <ChapterListWithProgress 
                chapters={course.chapters} 
                courseId={course.id}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}


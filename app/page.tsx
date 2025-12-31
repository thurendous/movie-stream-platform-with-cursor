import { getAllCourses } from '@/app/lib/data';
import CourseList from '@/app/components/course/CourseList';

export default async function HomePage() {
  const courses = await getAllCourses();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">在线视频学习平台</h1>
          <p className="mt-2 text-gray-600">探索我们的课程，开始你的学习之旅</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900">所有课程</h2>
          <p className="mt-1 text-gray-600">选择你感兴趣的课程开始学习</p>
        </div>
        <CourseList courses={courses} />
      </main>
    </div>
  );
}

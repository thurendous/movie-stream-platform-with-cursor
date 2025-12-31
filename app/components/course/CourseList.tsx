import type { Course } from '@/app/types/course';
import CourseCard from './CourseCard';

interface CourseListProps {
  courses: Course[];
}

export default function CourseList({ courses }: CourseListProps) {
  if (courses.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 py-16 text-center">
        <p className="text-lg font-semibold text-slate-600">课程即将上线</p>
        <p className="mt-2 text-sm text-slate-500">
          我们正在准备新内容，敬请期待。
        </p>
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3"
      role="list"
      aria-label="课程列表"
    >
      {courses.map(course => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}


import Image from 'next/image';
import Link from 'next/link';
import type { Course } from '@/app/types/course';
import { formatDuration } from '@/app/lib/data';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Link
      href={`/courses/${course.id}`}
      className="group block overflow-hidden rounded-lg bg-white shadow-md transition-all hover:shadow-xl"
    >
      <div className="relative h-48 w-full overflow-hidden bg-gray-200">
        <Image
          src={course.thumbnail}
          alt={course.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="mb-2 text-lg font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600">
          {course.title}
        </h3>
        <p className="mb-3 text-sm text-gray-600 line-clamp-2">
          {course.description}
        </p>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>{course.instructor}</span>
          <span>{formatDuration(course.totalDuration)}</span>
        </div>
      </div>
    </Link>
  );
}


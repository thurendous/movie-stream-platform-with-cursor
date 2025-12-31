import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ChapterListWithProgress from '@/app/components/course/ChapterListWithProgress';
import CourseProgress from '@/app/components/course/CourseProgress';
import { formatDuration, getCourseById } from '@/app/lib/data';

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

  const totalLessons = course.chapters.reduce(
    (sum, chapter) => sum + chapter.videos.length,
    0,
  );

  const stats = [
    { label: '章节', value: course.chapters.length },
    { label: '课节', value: totalLessons },
    { label: '总时长', value: formatDuration(course.totalDuration) },
  ];

  const takeaways = [
    '按照真实项目流程拆分知识点',
    '同步呈现关键代码与设计思路',
    '以章节为单位可视化学习进度',
  ];

  return (
    <div className="min-h-screen bg-[#f5f6fb]">
      <header className="sticky top-0 z-10 border-b border-slate-200/70 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
          >
            ← 返回首页
          </Link>
          <span className="text-xs tracking-[0.4em] text-slate-400">
            COURSE DETAIL
          </span>
          <span className="text-sm text-slate-400">无需登录即可观看</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.8fr,1fr]">
          <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="relative mb-8 h-64 w-full overflow-hidden rounded-2xl bg-slate-100">
              <Image
                src={course.thumbnail}
                alt={course.title}
                fill
                className="object-cover"
                sizes="100vw"
                priority
              />
            </div>

            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">
              {course.instructor}
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">
              {course.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {course.description}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {stats.map(stat => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <p className="text-xs text-slate-500">{stat.label}</p>
                  <p className="mt-1 text-xl font-semibold text-slate-900">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <CourseProgress course={course} />
          </section>

          <aside className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-slate-900 shadow-sm">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                即刻开始
              </p>
              <h2 className="mt-3 text-2xl font-semibold">
                全流程学习体验
              </h2>
              <p className="mt-3 text-sm text-slate-600">
                一键进入播放页，保留学习进度，随时继续。
              </p>
              <div className="mt-6 space-y-2 text-sm text-slate-700">
                <p>• 自动衔接下一节</p>
                <p>• 左右分屏结构</p>
                <p>• 章节完成标记</p>
              </div>
              <Link
                href={`/courses/${course.id}/learn`}
                className="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
              >
                进入播放页面
              </Link>
              <p className="mt-3 text-center text-xs text-slate-500">
                无需创建账号 · 数据保存在本地
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="text-base font-semibold text-slate-900">
                课程收获
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {takeaways.map(item => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-sky-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-sky-600">课程章节</p>
              <h2 className="text-2xl font-semibold text-slate-900">
                逐章掌握核心知识
              </h2>
            </div>
            <Link
              href={`/courses/${course.id}/learn`}
              className="text-sm font-semibold text-slate-900 underline-offset-4 hover:underline"
            >
              从播放页查看
            </Link>
          </div>
          <ChapterListWithProgress
            chapters={course.chapters}
            courseId={course.id}
          />
        </section>
      </main>
    </div>
  );
}


import Link from 'next/link';
import CourseList from '@/app/components/course/CourseList';
import { getAllCourses } from '@/app/lib/data';

export default async function HomePage() {
  const courses = await getAllCourses();
  const featuredCourse = courses[0];

  const totalChapters = courses.reduce(
    (sum, course) => sum + course.chapters.length,
    0,
  );
  const totalHours = Math.max(
    1,
    Math.round(
      courses.reduce((sum, course) => sum + course.totalDuration, 0) / 3600,
    ),
  );

  const heroHighlights = [
    { label: '上线课程', value: `${courses.length}+` },
    { label: '结构化章节', value: `${totalChapters}+` },
    { label: '高质量内容', value: `${totalHours} 小时` },
  ];

  return (
    <div className="min-h-screen bg-[#f5f6fb]">
      <section className="bg-white text-[#0b1220]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="mb-10 flex items-center justify-between gap-4 text-sm text-slate-500">
            <p className="font-semibold tracking-[0.25em] text-slate-700">
              MOVIE STREAM
            </p>
            <p>专业课程 · 持续更新 · 无需登录</p>
          </div>

          <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
            <div className="flex-1 space-y-8">
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">
                  学习体验升级
                </p>
                <h1 className="text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">
                  用电影级体验的在线课堂
                  <br className="hidden md:block" />
                  重新定义技术学习
                </h1>
                <p className="text-lg text-slate-600">
                  精心打磨的交互、章节结构与播放体验，帮助你以极低的心智负担完成每一门课程。
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="#courses"
                  className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
                >
                  浏览所有课程
                </Link>
                {featuredCourse && (
                  <Link
                    href={`/courses/${featuredCourse.id}`}
                    className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
                  >
                    查看精选课程
                  </Link>
                )}
              </div>

              <dl className="grid gap-6 pt-4 sm:grid-cols-3">
                {heroHighlights.map(item => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <dt className="text-sm text-slate-500">{item.label}</dt>
                    <dd className="mt-1 text-2xl font-semibold text-slate-900">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {featuredCourse && (
              <div className="w-full rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm lg:w-[420px]">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  精选课程
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-slate-900">
                  {featuredCourse.title}
                </h2>
                <p className="mt-3 text-sm text-slate-600 line-clamp-4">
                  {featuredCourse.description}
                </p>
                <div className="mt-6 space-y-3 text-sm text-slate-600">
                  <p>
                    <span className="text-slate-500">讲师：</span>
                    {featuredCourse.instructor}
                  </p>
                  <p>
                    <span className="text-slate-500">章节：</span>
                    {featuredCourse.chapters.length}
                  </p>
                </div>
                <Link
                  href={`/courses/${featuredCourse.id}`}
                  className="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                  立即开始
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="courses" className="bg-white text-[#0b1220]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold text-sky-600">课程目录</p>
              <h2 className="mt-2 text-3xl font-semibold">
                体系化内容，适配每一种学习节奏
              </h2>
              <p className="mt-3 text-base text-slate-600">
                每门课程都经过专业的章节拆分与脚本打磨，保证知识点的连续性与吸收效率。
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600">
                React & Next.js
              </span>
              <span className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600">
                TypeScript
              </span>
              <span className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600">
                全栈体验
              </span>
            </div>
          </div>

          <div className="mt-12">
            <CourseList courses={courses} />
          </div>
        </div>
      </section>
    </div>
  );
}

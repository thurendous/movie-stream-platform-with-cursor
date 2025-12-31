# Next.js 16 最佳实践（禁用 Cache Components）

## 概述

本文档汇总了使用 Next.js 16.1.1（App Router）开发时需要遵循的原则。项目当前**关闭 Cache Components 功能**，因此以下内容均基于传统的逐请求渲染模式。

## App Router 基础

Next.js 16 默认启用 App Router，需要牢记以下文件约定：

- `page.tsx`：页面组件
- `layout.tsx`：布局组件
- `loading.tsx`：加载状态
- `error.tsx`：错误边界
- `not-found.tsx`：404 页面
- `route.ts`：API Route 处理器

## Server/Client 组件使用准则

### 1. Server Components（默认）

默认所有组件都是 Server Component：

```typescript
// app/components/CourseList.tsx
// Server Component（默认）
export default async function CourseList() {
  // 可以直接在服务器读取数据
  const courses = await fetchCourses();
  
  return (
    <div>
      {courses.map(course => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}
```

**特点：**
- 仅在服务器渲染，自动减少客户端 bundle
- 可以直接访问数据库、后端 API、环境变量
- 无法使用 `useState`、`useEffect` 等客户端 Hook

### 2. Client Components

只有需要交互/浏览器 API 时，才在文件顶部添加 `'use client'`：

```typescript
// app/components/VideoPlayer.tsx
'use client';

import { useState, useEffect } from 'react';

export default function VideoPlayer({ videoId }: { videoId: string }) {
  const [isPlaying, setIsPlaying] = useState(false);

  // 播放器交互逻辑
  return (
    <div>
      {/* 例如嵌入 YouTube 播放器 */}
    </div>
  );
}
```

**典型场景：**
- 需要事件处理（点击、输入等）
- 使用浏览器 API（localStorage、window 等）
- 使用 React Hooks（`useState`、`useEffect`、`useRef` 等）
- 需要即时响应用户操作

## 数据获取

### 在 Server Component 中获取数据

```typescript
// app/courses/[id]/page.tsx
export default async function CoursePage({ 
  params 
}: { 
  params: { id: string } 
}) {
  // Server Component 可以直接使用 async/await
  const course = await fetchCourse(params.id);
  
  if (!course) {
    notFound();
  }
  
  return (
    <div>
      <h1>{course.title}</h1>
      {/* ... */}
    </div>
  );
}
```

### 构建独立的数据层

```typescript
// app/lib/courses.ts
export async function fetchCourses() {
  // 真实项目中可换成 API/数据库
  // 此处返回示例数据
  return [
    {
      id: '1',
      title: 'Next.js 入门',
      // ...
    }
  ];
}

export async function fetchCourse(id: string) {
  // 获取课程详情
}
```

## 路由实践

### 动态路由

```typescript
// app/courses/[id]/page.tsx
export default async function CourseDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const course = await fetchCourse(params.id);
  return <CourseDetail course={course} />;
}
```

### 嵌套路由

```
app/
├── courses/
│   ├── [id]/
│   │   ├── page.tsx        # /courses/[id]
│   │   └── learn/
│   │       └── page.tsx    # /courses/[id]/learn
│   └── layout.tsx          # 课程页面通用布局
```

### 路由分组

使用括号为相关页面分组（不影响 URL）：

```
app/
├── (marketing)/
│   ├── about/
│   └── contact/
└── (shop)/
    ├── products/
    └── cart/
```

## 元数据

### 静态/动态元数据

```typescript
// app/courses/[id]/page.tsx
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const course = await fetchCourse(params.id);
  
  return {
    title: course.title,
    description: course.description,
  };
}
```

## Loading 与 Suspense

### `loading.tsx`

```typescript
// app/courses/[id]/loading.tsx
export default function Loading() {
  return <div>正在加载课程...</div>;
}
```

### `Suspense`

```typescript
// app/page.tsx
import { Suspense } from 'react';

export default function HomePage() {
  return (
    <div>
      <Suspense fallback={<div>正在加载...</div>}>
        <CourseList />
      </Suspense>
    </div>
  );
}
```

## 错误处理

### `error.tsx`

```typescript
// app/courses/[id]/error.tsx
'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div>
      <h2>发生错误</h2>
      <button onClick={() => reset()}>重试</button>
    </div>
  );
}
```

## 样式与 UI

### Tailwind CSS（推荐）

```typescript
// app/components/CourseCard.tsx
export default function CourseCard({ course }: { course: Course }) {
  return (
    <div className="rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <h3 className="text-xl font-bold">{course.title}</h3>
      <p className="text-gray-600">{course.description}</p>
    </div>
  );
}
```

### CSS Modules（可选）

```typescript
// app/components/CourseCard.module.css
.card {
  padding: 1.5rem;
  border-radius: 0.5rem;
}

// app/components/CourseCard.tsx
import styles from './CourseCard.module.css';

export default function CourseCard() {
  return <div className={styles.card}>...</div>;
}
```

## 性能优化

### 图片优化

```typescript
import Image from 'next/image';

export default function CourseThumbnail({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={400}
      height={300}
      priority // 若是首屏关键图片可开启 priority
    />
  );
}
```

### 字体优化

```typescript
// app/layout.tsx
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
```

## 类型安全

### 在 `app/types` 中集中管理类型

```typescript
// app/types/course.ts
export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  chapters: Chapter[];
}

// app/components/CourseCard.tsx
import type { Course } from '@/app/types/course';

export default function CourseCard({ course }: { course: Course }) {
  // TypeScript 会在此处进行类型检查
  return <div>{course.title}</div>;
}
```

## 环境变量

### 使用 `.env.local`

```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:3000
DATABASE_URL=postgresql://...
```

```typescript
// 客户端要加 NEXT_PUBLIC_ 前缀
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// 仅服务器可用
const dbUrl = process.env.DATABASE_URL;
```

## 开发注意事项

1. **默认用 Server Component**：只有在需要浏览器能力时再写 Client Component。
2. **数据获取**：Server 端直接 `await`，Client 端用 hooks 或 SWR/TanStack Query。
3. **重新渲染优化**：Server Component 天然免除；Client Component 需要 `useMemo`/`useCallback`。
4. **明确错误/加载状态**：每个复杂路由都应提供 `loading.tsx` 与 `error.tsx`。

## 总结

- ✅ Server Components 优先，Client Components 仅在必要时启用 `'use client'`
- ✅ 全程禁用 Cache Components，与 App Router 的 streaming 行为兼容
- ✅ 明确数据层、类型定义与目录结构，保持可维护性
- ✅ 用 Tailwind + Next.js 原生能力完成样式与性能优化
- ✅ 任何改动前查看 `docs/` 文档与本文件，确保实践一致


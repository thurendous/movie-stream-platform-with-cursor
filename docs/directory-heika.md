# 项目目录结构

## 概述

本文用于说明项目的目录结构与各子目录的职责。开始任何实现之前，请先阅读本文件，确保文件放置位置与命名符合约定。

## 根目录结构

```
movie-stream-platform-with-cursor/
├── app/                    # Next.js App Router 目录
│   ├── favicon.ico        # 网站图标
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 首页
├── docs/                   # 项目文档
│   ├── directory-heika.md # 目录结构说明（本文件）
│   ├── progress.md        # 进度管理
│   ├── requirements.md    # 需求文档
│   ├── tech-stack.md      # 技术栈
│   └── README.md          # 文档索引
├── public/                 # 静态资源
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── .cursor/                # Cursor IDE 配置
│   └── rules/
│       └── project-rules.mdc  # 项目规则
├── node_modules/          # 依赖
├── eslint.config.mjs      # ESLint 配置
├── next.config.ts         # Next.js 配置
├── next-env.d.ts          # Next.js 类型
├── package.json           # 项目信息与依赖
├── package-lock.json      # 依赖锁文件
├── postcss.config.mjs     # PostCSS 配置
├── README.md              # 项目 README
└── tsconfig.json          # TypeScript 配置
```

## 目录说明

### `/app` - 应用主目录

Next.js App Router 的核心目录，放置页面、组件与共享逻辑。

**当前文件：**
- `layout.tsx`：根布局
- `page.tsx`：首页
- `globals.css`：全局样式

**未来规划示例：**
```
app/
├── (home)/                # 首页分组
│   └── page.tsx          # 课程列表页
├── courses/              # 课程相关页面
│   ├── [id]/             # 动态课程详情
│   │   ├── page.tsx      # 课程详情页
│   │   └── learn/        # 学习/播放页
│   │       └── page.tsx
│   └── layout.tsx        # 课程页面公用布局
├── components/           # 可复用组件
│   ├── ui/              # 基础 UI
│   ├── course/          # 课程组件
│   └── video/           # 视频组件
├── lib/                 # 工具函数
│   └── data.ts          # 示例数据
├── types/               # TypeScript 类型
│   └── course.ts
└── ...
```

### `/docs` - 文档目录

存放所有文档：目录结构、需求、技术栈、进度、索引。

### `/public` - 静态资源

放置图片、图标、字体等静态文件，由 Next.js 静态服务直接提供。

### `/.cursor` - Cursor 配置

Cursor IDE 的规则与设置，`project-rules.mdc` 会被系统自动读取。

## 命名规范

### 文件
- 组件：PascalCase（`CourseCard.tsx`）
- 工具函数：camelCase（`formatDate.ts`）
- 页面：固定命名 `page.tsx`
- 布局：固定命名 `layout.tsx`

### 目录
- 路由段：kebab-case（`course-detail`）
- 组件目录：camelCase（`courseCard`）
- 路由分组：使用括号（`(home)`）

## 组件与代码放置指南

### `/app/components`

```
components/
├── ui/              # 通用 UI
│   ├── Button.tsx
│   ├── Card.tsx
│   └── Loading.tsx
├── course/          # 课程相关组件
│   ├── CourseCard.tsx
│   ├── CourseList.tsx
│   └── ChapterList.tsx
└── video/           # 视频相关组件
    ├── YouTubePlayer.tsx
    └── VideoControls.tsx
```

### `/app/lib`

```
lib/
├── data.ts          # 示例数据
├── utils.ts         # 常用工具
└── constants.ts     # 常量
```

### `/app/types`

```
types/
├── course.ts        # 课程类型
├── video.ts         # 视频类型
└── index.ts        # 统一导出
```

## 数据模型示例

```typescript
export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  chapters: Chapter[];
}

export interface Chapter {
  id: string;
  title: string;
  videos: Video[];
}

export interface Video {
  id: string;
  title: string;
  youtubeId: string;
  duration: number;
}
```

## 注意事项

1. **实现前必读**：每次开发前都要确认当前目录结构与命名约定。
2. **遵守结构**：新增文件必须落在对应目录，若结构有调整需同步更新本文件。
3. **保持命名一致**：确保大小写、分隔符符合约定。
4. **充分使用类型**：新增数据结构时先补充 `app/types` 中的类型定义。

## 更新记录

- 2024-XX-XX：初版


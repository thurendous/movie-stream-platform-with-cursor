import type { Course } from '@/app/types/course';

// 示例课程数据
export const sampleCourses: Course[] = [
  {
    id: '1',
    title: 'Next.js 16 完整教程',
    description: '从零开始学习 Next.js 16，包括 App Router、Server Components、数据获取等核心概念。适合初学者和有一定经验的开发者。',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=450&fit=crop',
    instructor: '张三',
    totalDuration: 7200, // 2小时
    chapters: [
      {
        id: '1-1',
        title: '第一章：Next.js 基础',
        order: 1,
        videos: [
          {
            id: '1-1-1',
            title: 'Next.js 简介',
            youtubeId: 'dQw4w9WgXcQ', // 示例ID，实际使用时替换
            duration: 600,
            description: '了解 Next.js 是什么以及它的优势',
          },
          {
            id: '1-1-2',
            title: '项目初始化',
            youtubeId: 'dQw4w9WgXcQ',
            duration: 900,
            description: '学习如何创建和配置 Next.js 项目',
          },
        ],
      },
      {
        id: '1-2',
        title: '第二章：App Router',
        order: 2,
        videos: [
          {
            id: '1-2-1',
            title: 'App Router 概述',
            youtubeId: 'dQw4w9WgXcQ',
            duration: 800,
            description: '理解 App Router 的核心概念',
          },
          {
            id: '1-2-2',
            title: '路由和导航',
            youtubeId: 'dQw4w9WgXcQ',
            duration: 1000,
            description: '学习如何在 App Router 中处理路由',
          },
        ],
      },
    ],
  },
  {
    id: '2',
    title: 'React 19 新特性',
    description: '深入学习 React 19 的最新特性，包括 Server Components、Actions、Suspense 等。',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=450&fit=crop',
    instructor: '李四',
    totalDuration: 5400, // 1.5小时
    chapters: [
      {
        id: '2-1',
        title: 'React 19 新特性介绍',
        order: 1,
        videos: [
          {
            id: '2-1-1',
            title: 'React 19 概览',
            youtubeId: 'dQw4w9WgXcQ',
            duration: 700,
            description: '了解 React 19 的主要更新',
          },
          {
            id: '2-1-2',
            title: 'Server Components 深入',
            youtubeId: 'dQw4w9WgXcQ',
            duration: 1200,
            description: '深入学习 Server Components',
          },
        ],
      },
    ],
  },
  {
    id: '3',
    title: 'TypeScript 进阶',
    description: '掌握 TypeScript 的高级特性，包括泛型、类型推断、工具类型等。',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=450&fit=crop',
    instructor: '王五',
    totalDuration: 10800, // 3小时
    chapters: [
      {
        id: '3-1',
        title: 'TypeScript 基础回顾',
        order: 1,
        videos: [
          {
            id: '3-1-1',
            title: '类型系统基础',
            youtubeId: 'dQw4w9WgXcQ',
            duration: 900,
            description: '回顾 TypeScript 的基础类型系统',
          },
        ],
      },
    ],
  },
];

// 根据ID获取课程
export async function getCourseById(id: string): Promise<Course | null> {
  return sampleCourses.find(course => course.id === id) || null;
}

// 获取所有课程
export async function getAllCourses(): Promise<Course[]> {
  return sampleCourses;
}

// 格式化时长（秒转分钟）
export function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (hours > 0) {
    return `${hours}小时${minutes}分钟`;
  }
  return `${minutes}分钟`;
}


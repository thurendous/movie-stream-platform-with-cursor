# 技术栈文档

## 概述

本文档记录了项目使用的技术栈和开发工具。

## 核心技术

### 前端框架
- **Next.js**: `16.1.1`
  - React 全栈框架
  - 支持服务端渲染（SSR）和静态生成（SSG）
  - App Router 架构
  - 内置路由和 API 路由支持

### UI 框架
- **React**: `19.2.3`
  - 用户界面构建库
  - 最新版本，支持最新的 React 特性

### 样式方案
- **Tailwind CSS**: `^4`
  - 实用优先的 CSS 框架
  - 快速构建现代化 UI
  - 响应式设计支持

### 开发语言
- **TypeScript**: `^5`
  - 类型安全的 JavaScript 超集
  - 提供更好的开发体验和代码质量

## 开发工具

### 代码质量
- **ESLint**: `^9`
  - 代码检查和格式化工具
  - **eslint-config-next**: `16.1.1` - Next.js 官方 ESLint 配置

### 构建工具
- **PostCSS**: `@tailwindcss/postcss ^4`
  - CSS 后处理器
  - Tailwind CSS 集成

### 类型定义
- **@types/node**: `^20` - Node.js 类型定义
- **@types/react**: `^19` - React 类型定义
- **@types/react-dom**: `^19` - React DOM 类型定义

## 项目配置

### TypeScript 配置
- 目标: ES2017
- 模块系统: ESNext
- JSX: react-jsx
- 严格模式: 启用
- 路径别名: `@/*` 指向项目根目录

### Next.js 配置
- 使用 TypeScript 配置文件
- 默认配置，可根据需求扩展

## 视频集成方案

### YouTube 嵌入
- 使用 YouTube iframe API
- 支持视频播放控制和事件监听
- 无需自建视频存储和 CDN

## 开发命令

```bash
# 开发模式
npm run dev

# 生产构建
npm run build

# 启动生产服务器
npm start

# 代码检查
npm run lint
```

## 项目结构

```
/
├── app/              # Next.js App Router 目录
├── docs/             # 项目文档
├── public/           # 静态资源
├── node_modules/     # 依赖包
├── package.json      # 项目配置和依赖
├── tsconfig.json     # TypeScript 配置
├── next.config.ts    # Next.js 配置
└── eslint.config.mjs # ESLint 配置
```

## 未来可能添加的技术

- 状态管理库（如 Zustand、Redux 等）
- UI 组件库（如 shadcn/ui、Radix UI 等）
- 动画库（如 Framer Motion）
- 表单处理库（如 React Hook Form）
- 数据获取库（如 TanStack Query）


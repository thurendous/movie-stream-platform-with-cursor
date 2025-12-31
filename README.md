# 在线视频学习平台

一个类似 Udemy 的在线视频学习平台 MVP 版本，使用 Next.js 16、React 19、TypeScript 和 Tailwind CSS 构建。

## 功能特性

- ✅ **课程浏览**：首页展示所有课程列表
- ✅ **课程详情**：查看课程详细信息、章节列表
- ✅ **视频播放**：使用 YouTube 嵌入播放课程视频
- ✅ **连续播放**：视频播放完成后自动跳转到下一集
- ✅ **章节导航**：侧边栏显示章节列表，支持快速切换
- ✅ **响应式设计**：支持桌面和移动设备

## 技术栈

- **Next.js 16.1.1** - React 全栈框架（App Router）
- **React 19.2.3** - UI 库
- **TypeScript 5** - 类型安全
- **Tailwind CSS 4** - 样式框架

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
app/
├── components/          # 可复用组件
│   ├── course/        # 课程相关组件
│   └── video/         # 视频相关组件
├── courses/           # 课程页面
│   └── [id]/         # 动态路由
│       ├── page.tsx   # 课程详情页
│       └── learn/     # 学习页面
├── lib/              # 工具函数和数据
├── types/            # TypeScript 类型定义
└── page.tsx          # 首页
```

## 使用说明

1. **浏览课程**：访问首页查看所有可用课程
2. **查看详情**：点击课程卡片查看课程详细信息
3. **开始学习**：点击"开始学习"按钮进入视频播放页面
4. **观看视频**：视频播放完成后会自动跳转到下一集
5. **切换视频**：使用右侧章节列表快速切换视频

## 注意事项

- 当前为 Demo 版本，所有课程免费观看
- 视频使用 YouTube 嵌入，需要有效的 YouTube 视频 ID
- 示例数据位于 `app/lib/data.ts`，可以替换为真实数据源

## 开发规范

请参考 `docs/` 目录下的文档：
- `docs/requirements.md` - 需求文档
- `docs/directory-heika.md` - 目录结构说明
- `docs/nextjs-best-practices.md` - Next.js 最佳实践
- `docs/progress.md` - 项目进度跟踪

## 后续计划

- [ ] 用户认证系统
- [ ] 支付功能（按月订阅）
- [ ] 学习进度跟踪
- [ ] 课程评价和评论
- [ ] 搜索和筛选功能

## License

MIT

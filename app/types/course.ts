// 课程相关类型定义

export interface Video {
  id: string;
  title: string;
  youtubeId: string;
  duration: number; // 秒数
  description?: string;
}

export interface Chapter {
  id: string;
  title: string;
  videos: Video[];
  order: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  instructor: string;
  chapters: Chapter[];
  totalDuration: number; // 总时长（秒）
  createdAt?: string;
}


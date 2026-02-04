
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  demoUrl: string;
  downloadUrl: string;
  version: string;
  isActive: boolean;
  createdAt: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  slug: string;
  authorId: string;
  authorName: string;
  featuredImage: string;
  isPublished: boolean;
  publishedAt: string;
  createdAt: string;
}

export interface Comment {
  id: string;
  content: string;
  userId: string;
  userName: string;
  postId: string;
  parentId?: string;
  isApproved: boolean;
  createdAt: string;
}

export interface Download {
  id: string;
  projectId: string;
  userId?: string;
  ipAddress: string;
  downloadedAt: string;
}


import { Project, Post, User, UserRole } from './types';

export const INITIAL_USER: User = {
  id: 'u1',
  name: 'SHREE HOSTEL Admin',
  email: 'admin@123',
  role: UserRole.ADMIN,
  avatar: 'https://picsum.photos/seed/hosteladmin/200'
};

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Smart Inventory & Room Manager',
    description: 'A comprehensive suite for managing Indian hostel rooms, tracking furniture, cupboards, and bed assignments with an intuitive dashboard interface.',
    imageUrl: 'https://images.unsplash.com/photo-1555854817-5b2260d1bd63?auto=format&fit=crop&q=80&w=1200',
    demoUrl: '#',
    downloadUrl: '#',
    version: '4.2.0',
    isActive: true,
    createdAt: '2024-06-01'
  },
  {
    id: 'p2',
    title: 'Biometric Attendance Gateway',
    description: 'High-security QR and biometric system integrated with real-time room occupancy maps for student safety and warden monitoring.',
    imageUrl: 'https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?auto=format&fit=crop&q=80&w=1200',
    demoUrl: '#',
    downloadUrl: '#',
    version: '2.1.5',
    isActive: true,
    createdAt: '2024-06-15'
  },
  {
    id: 'p3',
    title: 'Financial Management Module',
    description: 'Track room rents, electricity bills, and mess deposits for clean, organized residential operations with digital receipt generation.',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1200',
    demoUrl: '#',
    downloadUrl: '#',
    version: '3.0.0',
    isActive: true,
    createdAt: '2024-06-20'
  }
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'b1',
    title: 'Optimizing Hostel Safety Standards',
    content: '<p>Safety is the primary concern for every resident...</p>',
    excerpt: 'Explore how SHREE HOSTEL implements 24/7 digital surveillance and smart entry systems.',
    slug: 'optimizing-hostel-safety',
    authorId: 'u1',
    authorName: 'SHREE HOSTEL',
    featuredImage: 'https://images.unsplash.com/photo-1582213726892-33acd8a141bd?auto=format&fit=crop&q=80&w=800',
    isPublished: true,
    publishedAt: '2024-05-01',
    createdAt: '2024-05-01'
  }
];

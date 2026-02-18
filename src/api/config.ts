// API Configuration
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/api/users/login',
  REGISTER: '/api/users/register',
  PROFILE: '/api/users/profile',
  FORGOT_PASSWORD: '/api/users/forgot-password',
  RESET_PASSWORD: '/api/users/reset-password',
  
  // Users
  USERS: '/api/users/all',
  USER_CREATE: '/api/users/create',
  USER_BY_ID: (id: string) => `/api/users/${id}`,
  
  // Blogs
  BLOGS: '/api/blogs',
  BLOG_BY_ID: (id: string) => `/api/blogs/${id}`,
  
  // Projects
  PROJECTS: '/api/projects',
  PROJECT_BY_ID: (id: string) => `/api/projects/${id}`,
  
  // Team
  TEAM: '/api/team',
  TEAM_BY_ID: (id: string) => `/api/team/${id}`,
  
  // Testimonials
  TESTIMONIALS: '/api/testimonials',
  TESTIMONIAL_BY_ID: (id: string) => `/api/testimonials/${id}`,
  
  // Contact
  CONTACT: '/api/contact',
};

// Helper function to get auth headers
export const getAuthHeaders = (token?: string | null): HeadersInit => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
};

// API Response Type
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  token?: string;
  errors?: Record<string, string>;
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}


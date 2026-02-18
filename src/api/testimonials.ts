import { api } from './client';
import { API_ENDPOINTS } from './config';

export interface Testimonial {
  _id: string;
  name: string;
  position?: string;
  company?: string;
  content: string;
  image?: string;
  rating?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTestimonialData {
  name: string;
  position?: string;
  company?: string;
  content: string;
  image?: File;
  rating?: number;
}

export interface UpdateTestimonialData {
  name?: string;
  position?: string;
  company?: string;
  content?: string;
  image?: File;
  rating?: number;
}

export interface TestimonialListParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
}

// Testimonials API functions
export const testimonialsApi = {
  getAll: async (params?: TestimonialListParams) => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);
    if (params?.sortBy) queryParams.append('sortBy', params.sortBy);
    
    const queryString = queryParams.toString();
    const endpoint = queryString ? `${API_ENDPOINTS.TESTIMONIALS}?${queryString}` : API_ENDPOINTS.TESTIMONIALS;
    
    const response = await api.get<{ testimonials: Testimonial[] }>(endpoint);
    return response;
  },

  getById: async (id: string) => {
    const response = await api.get<{ testimonial: Testimonial }>(API_ENDPOINTS.TESTIMONIAL_BY_ID(id));
    return response;
  },

  create: async (data: CreateTestimonialData, token: string) => {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('content', data.content);
    if (data.position) formData.append('position', data.position);
    if (data.company) formData.append('company', data.company);
    if (data.rating) formData.append('rating', data.rating.toString());
    if (data.image) formData.append('image', data.image);
    
    const response = await api.post<{ testimonial: Testimonial }>(
      API_ENDPOINTS.TESTIMONIALS,
      formData,
      token,
      true // isFormData
    );
    return response;
  },

  update: async (id: string, data: UpdateTestimonialData, token: string) => {
    const formData = new FormData();
    if (data.name) formData.append('name', data.name);
    if (data.content) formData.append('content', data.content);
    if (data.position) formData.append('position', data.position);
    if (data.company) formData.append('company', data.company);
    if (data.rating) formData.append('rating', data.rating.toString());
    if (data.image) formData.append('image', data.image);
    
    const response = await api.put<{ testimonial: Testimonial }>(
      API_ENDPOINTS.TESTIMONIAL_BY_ID(id),
      formData,
      token,
      true // isFormData
    );
    return response;
  },

  delete: async (id: string, token: string) => {
    const response = await api.delete(API_ENDPOINTS.TESTIMONIAL_BY_ID(id), token);
    return response;
  },
};


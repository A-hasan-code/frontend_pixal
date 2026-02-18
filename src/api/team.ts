import { api } from './client';
import { API_ENDPOINTS } from './config';

export interface TeamMember {
  _id: string;
  name: string;
  position?: string;
  bio?: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTeamMemberData {
  name: string;
  position?: string;
  bio?: string;
  image?: File;
}

export interface UpdateTeamMemberData {
  name?: string;
  position?: string;
  bio?: string;
  image?: File;
}

export interface TeamListParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
}

// Team API functions
export const teamApi = {
  getAll: async (params?: TeamListParams) => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);
    if (params?.sortBy) queryParams.append('sortBy', params.sortBy);
    
    const queryString = queryParams.toString();
    const endpoint = queryString ? `${API_ENDPOINTS.TEAM}?${queryString}` : API_ENDPOINTS.TEAM;
    
    const response = await api.get<{ team: TeamMember[] }>(endpoint);
    return response;
  },

  getById: async (id: string) => {
    const response = await api.get<{ member: TeamMember }>(API_ENDPOINTS.TEAM_BY_ID(id));
    return response;
  },

  create: async (data: CreateTeamMemberData, token: string) => {
    const formData = new FormData();
    formData.append('name', data.name);
    if (data.position) formData.append('position', data.position);
    if (data.bio) formData.append('bio', data.bio);
    if (data.image) formData.append('image', data.image);
    
    const response = await api.post<{ member: TeamMember }>(
      API_ENDPOINTS.TEAM,
      formData,
      token,
      true // isFormData
    );
    return response;
  },

  update: async (id: string, data: UpdateTeamMemberData, token: string) => {
    const formData = new FormData();
    if (data.name) formData.append('name', data.name);
    if (data.position) formData.append('position', data.position);
    if (data.bio) formData.append('bio', data.bio);
    if (data.image) formData.append('image', data.image);
    
    const response = await api.put<{ member: TeamMember }>(
      API_ENDPOINTS.TEAM_BY_ID(id),
      formData,
      token,
      true // isFormData
    );
    return response;
  },

  delete: async (id: string, token: string) => {
    const response = await api.delete(API_ENDPOINTS.TEAM_BY_ID(id), token);
    return response;
  },
};


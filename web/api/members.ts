import api from './client';
import type { 
  Member, 
  CreateMemberRequest, 
  UpdateMemberRequest,
  ApiResponse, 
  PaginatedResponse 
} from '@/types/api';

export const memberApi = {
  list: async (params?: {
    page?: number;
    pageSize?: number;
    keyword?: string;
    gender?: string;
    minAge?: number;
    maxAge?: number;
  }): Promise<PaginatedResponse<Member>> => {
    const { data } = await api.get<ApiResponse<PaginatedResponse<Member>>>('/members', { params });
    return data.data;
  },

  getById: async (id: string): Promise<Member> => {
    const { data } = await api.get<ApiResponse<Member>>(`/members/${id}`);
    return data.data;
  },

  create: async (member: CreateMemberRequest): Promise<Member> => {
    const { data } = await api.post<ApiResponse<Member>>('/members', member);
    return data.data;
  },

  update: async (id: string, member: UpdateMemberRequest): Promise<Member> => {
    const { data } = await api.put<ApiResponse<Member>>(`/members/${id}`, member);
    return data.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/members/${id}`);
  },
};

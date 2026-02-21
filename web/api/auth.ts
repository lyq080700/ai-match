import api from './client';
import type { ApiResponse } from '@/types/api';

export interface LoginRequest {
  phone: string;
  code: string;
}

export interface LoginResponse {
  access_token: string;
  user: {
    id: string;
    phone: string;
  };
}

export const authApi = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const { data: response } = await api.post<ApiResponse<LoginResponse>>('/auth/login', data);
    return response.data;
  },
};

import api from './client';
import type { 
  MatchRecord, 
  MatchResult,
  Feedback,
  CreateFeedbackRequest,
  ApiResponse,
  PaginatedResponse
} from '@/types/api';

export const matchApi = {
  calculate: async (params?: {
    memberIds?: string[];
    limit?: number;
  }): Promise<MatchResult> => {
    const { data } = await api.post<ApiResponse<MatchResult>>('/match/calculate', params);
    return data.data;
  },

  getHistory: async (params?: {
    page?: number;
    pageSize?: number;
  }): Promise<PaginatedResponse<MatchRecord>> => {
    const { data } = await api.get<ApiResponse<PaginatedResponse<MatchRecord>>>('/match/history', { params });
    return data.data;
  },

  recalculate: async (matchId: string): Promise<MatchResult> => {
    const { data } = await api.post<ApiResponse<MatchResult>>(`/match/${matchId}/recalculate`);
    return data.data;
  },
};

export const feedbackApi = {
  create: async (feedback: CreateFeedbackRequest): Promise<Feedback> => {
    const { data } = await api.post<ApiResponse<Feedback>>('/feedback', feedback);
    return data.data;
  },

  list: async (params?: {
    page?: number;
    pageSize?: number;
  }): Promise<PaginatedResponse<Feedback>> => {
    const { data } = await api.get<ApiResponse<PaginatedResponse<Feedback>>>('/feedback', { params });
    return data.data;
  },

  getByMatchId: async (matchId: string): Promise<Feedback> => {
    const { data } = await api.get<ApiResponse<Feedback>>(`/feedback/match/${matchId}`);
    return data.data;
  },
};

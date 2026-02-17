export interface ApiResponse<T = unknown> {
  code: number;
  data: T;
  message: string;
}

export interface PaginatedResponse<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface User {
  id: string;
  name: string;
  avatar?: string;
  gender?: 'male' | 'female';
  age?: number;
  education?: string;
  income?: string;
  height?: number;
  hobbies?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface UserProfile extends User {
  bio?: string;
  photos?: string[];
  partnerRequirements?: PartnerRequirement;
}

export interface PartnerRequirement {
  ageRange?: [number, number];
  education?: string[];
  income?: string;
  heightRange?: [number, number];
  hobbies?: string[];
}

export interface Match {
  id: string;
  userId: string;
  targetUserId: string;
  score: number;
  status: 'pending' | 'liked' | 'disliked' | 'matched';
  createdAt: string;
  user?: User;
  targetUser?: User;
}

export interface MatchRequest {
  targetUserId: string;
  action: 'like' | 'dislike';
}

export interface LoginRequest {
  phone: string;
  code: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface RegisterRequest {
  phone: string;
  code: string;
  name: string;
  gender: 'male' | 'female';
}

export interface SendCodeRequest {
  phone: string;
}

export interface UpdateProfileRequest {
  name?: string;
  avatar?: string;
  gender?: 'male' | 'female';
  age?: number;
  education?: string;
  income?: string;
  height?: number;
  hobbies?: string[];
  bio?: string;
  photos?: string[];
  partnerRequirements?: PartnerRequirement;
}

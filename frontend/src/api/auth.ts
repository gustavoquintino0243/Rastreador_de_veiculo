import { http } from './http';
import { User } from '../types/user';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  cpf: string;
  phone?: string;
}

export const authApi = {
  login: async (payload: LoginPayload): Promise<LoginResponse> => {
    const { data } = await http.post<LoginResponse>('/auth/login', payload);
    return data;
  },
  register: async (payload: RegisterPayload): Promise<LoginResponse> => {
    const { data } = await http.post<LoginResponse>('/auth/register', payload);
    return data;
  },
  forgotPassword: async (email: string): Promise<{ message: string }> => {
    const { data } = await http.post<{ message: string }>('/auth/forgot-password', { email });
    return data;
  },
  refresh: async (refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> => {
    const { data } = await http.post('/auth/refresh', { refreshToken });
    return data;
  },
  logout: async (refreshToken?: string): Promise<void> => {
    await http.post('/auth/logout', { refreshToken });
  },
};

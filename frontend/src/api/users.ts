import { http } from './http';
import { User, UserFilters } from '../types/user';

export interface CreateUserPayload {
  name: string;
  email: string;
  password: string;
  phone?: string;
  mobile?: string;
  cpf: string;
  address?: string;
  city?: string;
  state?: string;
  zipcode?: string;
  role: 'ADMIN' | 'CLIENTE';
  status?: 'ATIVO' | 'INATIVO';
}

export type UpdateUserPayload = Partial<CreateUserPayload>;
export type UpdateMyAccountPayload = Partial<
  Omit<CreateUserPayload, 'role' | 'status'> & { password?: string }
>;

export const usersApi = {
  list: async (filters?: UserFilters): Promise<User[]> => {
    const { data } = await http.get<User[]>('/users', { params: filters });
    return data;
  },
  getById: async (id: number): Promise<User> => {
    const { data } = await http.get<User>(`/users/${id}`);
    return data;
  },
  getMe: async (): Promise<User> => {
    const { data } = await http.get<User>('/users/me');
    return data;
  },
  create: async (payload: CreateUserPayload): Promise<User> => {
    const { data } = await http.post<User>('/users', payload);
    return data;
  },
  update: async (id: number, payload: UpdateUserPayload): Promise<User> => {
    const { data } = await http.put<User>(`/users/${id}`, payload);
    return data;
  },
  remove: async (id: number): Promise<void> => {
    await http.delete(`/users/${id}`);
  },
  updateMe: async (payload: UpdateMyAccountPayload): Promise<User> => {
    const { data } = await http.put<User>('/users/me', payload);
    return data;
  },
  deleteMe: async (): Promise<void> => {
    await http.delete('/users/me');
  },
};

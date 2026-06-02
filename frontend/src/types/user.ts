export type UserRole = 'ADMIN' | 'CLIENTE';
export type UserStatus = 'ATIVO' | 'INATIVO';

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  mobile: string | null;
  cpf: string;
  address: string | null;
  city: string | null;
  state: string | null;
  zipcode: string | null;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
}

export interface UserFilters {
  name?: string;
  email?: string;
  cpf?: string;
  status?: UserStatus;
}

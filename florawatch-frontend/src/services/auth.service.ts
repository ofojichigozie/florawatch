import { api } from './api';
import { Admin, ApiEnvelope } from '../types';

export interface LoginResponse {
  token: string;
  admin: Admin;
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const { data } = await api.post<ApiEnvelope<LoginResponse>>('/auth/login', {
    email,
    password,
  });
  return data.data;
}

export async function fetchCurrentAdmin(): Promise<Admin> {
  const { data } = await api.get<ApiEnvelope<Admin>>('/auth/me');
  return data.data;
}

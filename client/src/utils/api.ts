import axios from 'axios';
import { Contact, ApiResponse } from '../types';

const api = axios.create({ baseURL: '/api' });

export const contactsApi = {
  getAll: async (search?: string): Promise<Contact[]> => {
    const params = search ? { search } : {};
    const { data } = await api.get<ApiResponse<Contact[]>>('/contacts', { params });
    return data.data || [];
  },

  getById: async (id: string): Promise<Contact> => {
    const { data } = await api.get<ApiResponse<Contact>>(`/contacts/${id}`);
    return data.data!;
  },

  create: async (formData: FormData): Promise<Contact> => {
    const { data } = await api.post<ApiResponse<Contact>>('/contacts', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data.data!;
  },

  update: async (id: string, formData: FormData): Promise<Contact> => {
    const { data } = await api.put<ApiResponse<Contact>>(`/contacts/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data.data!;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/contacts/${id}`);
  },

  deleteImage: async (id: string): Promise<void> => {
    await api.delete(`/contacts/${id}/image`);
  },
};

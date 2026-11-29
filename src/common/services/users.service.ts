import { api } from '@lib/api';
import type { User } from '@features/userManagement';

export const getUsers = () =>
  api<User[]>({
    method: 'GET',
    url: 'Users',
  });

export const getUserById = (id: number) =>
  api<User>({
    method: 'GET',
    url: `Users/${id}`,
  });

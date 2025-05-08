import { User } from '@supabase/supabase-js';
import { DB_ADMIN } from '../supabase-client';

type CustomUser = Pick<User, 'id' | 'email' | 'role'>;

const fetchAllUsers = async (): Promise<CustomUser[]> => {
  const { data, error } = await DB_ADMIN.listUsers();

  if (error) throw new Error(error.message);

  return data.users;
};

export { fetchAllUsers, type CustomUser };

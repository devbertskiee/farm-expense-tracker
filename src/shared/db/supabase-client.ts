import { createClient } from '@supabase/supabase-js';
import { Database } from '@/shared/db/database.types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
// const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const serviceRoleKey = import.meta.env.VITE_SUPABASE_SERVICE_ROLE_KEY;

const DB = createClient<Database>(supabaseUrl, serviceRoleKey);

const DB_ADMIN = DB.auth.admin;

export { DB, DB_ADMIN };

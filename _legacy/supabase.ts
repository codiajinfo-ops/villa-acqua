
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.7';
import { ENV } from './config/env';

export const supabase = createClient(ENV.SUPABASE_URL, ENV.SUPABASE_ANON_KEY);


import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://jjnidtbcrwnxldvxdfun.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_fZvJgxYTZQbZPorV233ssw_GiWoGnxn';

window.mendlySupabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

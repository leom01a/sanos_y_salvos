import { createClient } from '@supabase/supabase-js';

export const supabasePets = createClient(
  import.meta.env.VITE_SUPABASE_PETS_URL as string,
  import.meta.env.VITE_SUPABASE_PETS_ANON_KEY as string,
);

export const supabaseVets = createClient(
  import.meta.env.VITE_SUPABASE_VETS_URL as string,
  import.meta.env.VITE_SUPABASE_VETS_ANON_KEY as string,
);

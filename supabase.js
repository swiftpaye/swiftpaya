import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const supabaseUrl = 'https://waunfzerknptimzdrjcx.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndhdW5memVya25wdGltemRyamN4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUyMzMyNDQsImV4cCI6MjA5MDgwOTI0NH0.Nj4wiMq7YQFRSAJsjxi4HqqGOx0ys3icak7ep43GUE0';

export const supabase = createClient(supabaseUrl, supabaseKey);

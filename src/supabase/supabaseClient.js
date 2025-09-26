import { createClient } from "@supabase/supabase-js";
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL= "https://apybxwwffnxcpylofroh.supabase.co",
  import.meta.env.VITE_SUPABASE_ANON_KEY= "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFweWJ4d3dmZm54Y3B5bG9mcm9oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgxMzczMTksImV4cCI6MjA3MzcxMzMxOX0.Q4AMabywHO-MqBR0fvyPG9okZkIeLBMSkKpBz_DBx0o"
);
export default supabase;
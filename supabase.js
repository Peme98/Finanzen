
const SUPABASE_URL = "https://ludwgxupcomrshtmikar.supabase.co";

// Hier deinen Publishable Key einsetzen
const SUPABASE_KEY = "sb_publishable_oW8_d_fZv3BfjHB1meFPfw_NR8cmAM_";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

window.supabaseClient = supabaseClient;


const SUPABASE_URL = "https://ludwgxupcomrshtmikar.supabase.co";

// Deinen vollständigen Publishable Key einsetzen
const SUPABASE_KEY = "DEIN_PUBLISHABLE_KEY";

// Prüfen, ob die Supabase-Bibliothek geladen wurde
if (!window.supabase || !window.supabase.createClient) {
    throw new Error("Supabase-Bibliothek wurde nicht geladen!");
}

// Client erstellen
window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

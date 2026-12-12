// =====================================================================
// STORAGE DE LA MÁQUINA DE RECUERDOS (Supabase)
// Tabla "recuerdos": ver supabase.sql
// =====================================================================

const sb = window.supabase.createClient(CONFIG.supabase.url, CONFIG.supabase.anonKey);

// Devuelve todos los momentos, del más nuevo al más viejo
async function listarRecuerdos() {
  const { data, error } = await sb
    .from("recuerdos")
    .select("id, nombre, favorito, created_at")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

// Guarda un momento nuevo
async function guardarRecuerdo({ nombre, favorito }) {
  const { error } = await sb
    .from("recuerdos")
    .insert({ nombre, favorito });
  if (error) throw error;
}

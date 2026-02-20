// Configuración de Supabase
const SUPABASE_URL = 'https://owqjjivzxeqsjimuapqv.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_3CtEud2XF37JkQ-rQ5g8EQ_DajYcU8f';

// Inicializar el cliente de Supabase
// Usamos el objeto global 'supabase' cargado desde el CDN
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Exportar para usar en otros archivos
window.supabase = supabaseClient;

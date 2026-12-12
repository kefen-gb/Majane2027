// =====================================================================
// CONFIGURACIÓN KEFEN – MAJANE 2027
// Todo lo que hay que completar o cambiar está en este archivo.
// =====================================================================

const CONFIG = {
  // Carpetas de Google Drive (usar exactamente estos links)
  drive: {
    janijim: "https://drive.google.com/drive/folders/1jlAZ4uZS2BTd07d8PNVV1UN-VILiMDWj?usp=sharing",
    madrijim: "https://drive.google.com/drive/folders/1UBitHN_J-EKcdGugfVYlE2qVYHcbYSdU?usp=sharing"
  },

  // Playlists de Spotify: pegar el link de cada una cuando esté listo.
  // Si queda vacío, el botón aparece como "Próximamente".
  playlists: [
    { id: "chill",     titulo: "CHILL",     descripcion: "Para recordar todas las menujot.", link: "" },
    { id: "fiesta",    titulo: "FIESTA",    descripcion: "Para revivir las noches y año nuevo.", link: "" },
    { id: "nostalgia", titulo: "NOSTALGIA", descripcion: "Para cuando extrañemos Majane.", link: "" },
    { id: "kefen",     titulo: "KEFEN",     descripcion: "Canciones que nos representan como grupo.", link: "" }
  ],

  // Carta de los madrijim.
  // Pegar acá el texto completo. Cada párrafo separado por una línea en blanco.
  carta: {
    firma: "Dizen, Juli, Fainman, Naty, Chapa y Flor",
    texto: `[Acá va el texto de la carta]`
  },

  // Máquina de recuerdos
  maquina: {
    // false = cada persona la abre después de mandar su momento favorito.
    // true  = la máquina se abre para todos desde el principio.
    abiertaParaTodos: false
  },

  // Supabase: pegar los datos de tu proyecto (Settings > API)
  supabase: {
    url: "https://uebekxreyzdkiewiopog.supabase.co",
    anonKey: "sb_publishable_rTgHKTlGCbYIv-A6Lg3T8w_5Bge9F7N"
  }
};

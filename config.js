// =====================================================================
// CONFIGURACIÓN KEFEN – MAJANE 2027
// Todo lo que hay que completar o cambiar está en este archivo.
// =====================================================================

const CONFIG = {
  // Carpetas de Google Drive (usar exactamente estos links)
  drive: {
    janijim: "https://drive.google.com/drive/folders/1eyyd_tc-VdZQARspulKZ5zr0GDeONn-6?usp=sharing",
    madrijim: "https://drive.google.com/drive/folders/1zHRS3Xwg91GtRXQVRxXkLjZevHbPzBTg?usp=sharing"
  },

  // Playlists de Spotify.
  // KEFEN es colaborativa: los janijim pueden agregar canciones desde el link.
  playlists: [
    {
      id: "chill",
      titulo: "CHILL",
      descripcion: "Para recordar todas las menujot.",
      link: "https://open.spotify.com/playlist/1H2lkjcrZVnyZEC2VSRrIW?si=h6O18rpjSieeLX5hKytEVg"
    },
    {
      id: "fiesta",
      titulo: "FIESTA",
      descripcion: "Para revivir las noches y año nuevo.",
      link: "https://open.spotify.com/playlist/015fE3pdoddcJ171A53dFt?si=NMoABuWcRgS0iSxdzoHvnw"
    },
    {
      id: "nostalgia",
      titulo: "NOSTALGIA",
      descripcion: "Para cuando extrañemos Majane.",
      link: "https://open.spotify.com/playlist/2mvux3U0spcXbKCCTEYLDF?si=r6cvxdWNSA-8gkUeIpaaew"
    },
    {
      id: "kefen",
      titulo: "KEFEN",
      descripcion: "Canciones que nos representan como grupo. ¡Agregá las tuyas!",
      link: "https://open.spotify.com/playlist/1yX8tEwELxfZQSD8r0uP8N?si=zgosAH0lQaC2j9ZiUoUvfw"
    }
  ],

  // Carta de los madrijim.
  // Cada párrafo separado por una línea en blanco.
  carta: {
    firma: "Dizen, Juli, Fainman, Naty, Chapa y Flor",
    texto: `KEFEN,

Después de estos increíbles 18 días, no tenemos más palabras que GRACIAS.

Gracias por abrirnos las puertas a este hermoso grupo. Gracias por cada momento compartido, por las risas, las locuras y por hacer que este Majane sea tan especial.

Nos cuesta creer que estos 18 días hayan pasado tan rápido. Parece que fue ayer cuando nos estábamos subiendo al micro, y hoy ya nos encontramos recordando todo lo que vivimos.

Ojalá que, con el paso del tiempo, haya momentos de este Majane que vuelvan a aparecer de la nada, que alguna canción les recuerde a estos días o que alguna anécdota los haga reír como si todavía estuviéramos ahí.

Nosotros sabemos que nos vamos a llevar un montón de ustedes y esperamos que ustedes también se lleven algo nuestro. Porque hay cosas que, aunque pasen los días, siguen estando.

Los amamooooos🩵💚`
  },

  // Máquina de recuerdos
  maquina: {
    // false = cada persona la abre después de mandar su momento favorito.
    // true  = la máquina se abre para todos desde el principio.
    abiertaParaTodos: false
  },

  // Supabase
  supabase: {
    url: "https://uebekxreyzdkiewiopog.supabase.co",
    anonKey: "sb_publishable_rTgHKTlGCbYIv-A6Lg3T8w_5Bge9F7N"
  }
};

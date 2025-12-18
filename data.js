// Simulación de Base de Datos
export const PRODUCTS = [
  {
    id: 1,
    name: "Netflix 4K",
    category: "Streaming",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/75/Netflix_icon.svg",
    color: "text-red-500",
    bg: "bg-red-500/10",
    description: "Disfruta de películas y series en la mejor calidad Ultra HD.",
    variants: [
      {
        type: "Pantalla Compartida",
        options: [
          { time: "1 Mes", price: 3.50 },
          { time: "3 Meses", price: 9.50 },
          { time: "6 Meses", price: 18.00 }
        ]
      },
      {
        type: "Cuenta Completa (5 Perfiles)",
        options: [
          { time: "1 Mes", price: 12.00 },
          { time: "Renovación", price: 11.50 }
        ]
      }
    ]
  },
  {
    id: 2,
    name: "Spotify Premium",
    category: "Música",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
    color: "text-green-500",
    bg: "bg-green-500/10",
    description: "Música sin anuncios, descarga offline y saltos ilimitados.",
    variants: [
      {
        type: "Plan Individual",
        options: [
          { time: "1 Mes", price: 2.00 },
          { time: "3 Meses", price: 5.50 },
          { time: "1 Año", price: 18.00 }
        ]
      },
      {
        type: "Plan Familiar (Admin)",
        options: [
          { time: "1 Mes", price: 4.00 }
        ]
      }
    ]
  },
  {
    id: 3,
    name: "Disney+ & Star+",
    category: "Streaming",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Disney%2B_logo.svg",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    description: "Combo perfecto: Deportes en vivo y clásicos de Disney.",
    variants: [
      {
        type: "Perfil Privado",
        options: [
          { time: "1 Mes", price: 2.50 },
          { time: "3 Meses", price: 7.00 }
        ]
      }
    ]
  },
  {
    id: 4,
    name: "Canva Pro",
    category: "Diseño",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/08/Canva_icon_2021.svg",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    description: "Desbloquea plantillas premium, quitafondos y kits de marca.",
    variants: [
      {
        type: "Invitación a Equipo",
        options: [
          { time: "1 Año", price: 5.00 },
          { time: "Lifetime (Permanente)", price: 15.00 }
        ]
      }
    ]
  },
  {
    id: 5,
    name: "YouTube Premium",
    category: "Video",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg",
    color: "text-red-600",
    bg: "bg-red-600/10",
    description: "Videos sin publicidad, reproducción en segundo plano y YT Music.",
    variants: [
      {
        type: "Correo Propio",
        options: [
          { time: "1 Mes", price: 2.50 },
          { time: "4 Meses", price: 8.00 }
        ]
      }
    ]
  }
];
export const productos = [
  {
    id: 1,
    nombre: "Sombrero de paja toquilla",
    precio: 45.00,
    categoria: "Sombreros",
    descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
    bg: "#f5ebd3",
    svg: `<svg viewBox="0 0 160 110" width="140" height="100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="80" cy="72" rx="58" ry="12" fill="#d8be89"/>
      <path d="M46 70 C46 40, 114 40, 114 70 Z" fill="#ebd6a7"/>
      <rect x="46" y="61" width="68" height="7" fill="#2d241e"/>
    </svg>`
  },
  {
    id: 2,
    nombre: "Jarrón de cerámica",
    precio: 28.50,
    categoria: "Cerámica",
    descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
    bg: "#e5eeee",
    svg: `<svg viewBox="0 0 160 110" width="140" height="100" xmlns="http://www.w3.org/2000/svg">
      <rect x="68" y="20" width="24" height="12" rx="2" fill="#276368"/>
      <ellipse cx="80" cy="64" rx="34" ry="32" fill="#276368"/>
      <rect x="48" y="56" width="64" height="16" fill="#d99b38"/>
      <circle cx="64" cy="64" r="2.5" fill="#276368"/>
      <circle cx="80" cy="64" r="2.5" fill="#276368"/>
      <circle cx="96" cy="64" r="2.5" fill="#276368"/>
    </svg>`
  },
  {
    id: 3,
    nombre: "Aretes de filigrana",
    precio: 35.00,
    categoria: "Joyería",
    descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
    bg: "#efecf7",
    svg: `<svg viewBox="0 0 160 110" width="140" height="100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="58" cy="24" r="3.5" fill="#b89635"/>
      <path d="M58 28 C44 45, 44 75, 58 88 C72 75, 72 45, 58 28 Z" fill="none" stroke="#b89635" stroke-width="3"/>
      <path d="M58 38 C50 50, 50 68, 58 78 C66 68, 66 50, 58 38 Z" fill="none" stroke="#b89635" stroke-width="2"/>
      <circle cx="102" cy="24" r="3.5" fill="#b89635"/>
      <path d="M102 28 C88 45, 88 75, 102 88 C116 75, 116 45, 102 28 Z" fill="none" stroke="#b89635" stroke-width="3"/>
      <path d="M102 38 C94 50, 94 68, 102 78 C110 68, 110 50, 102 38 Z" fill="none" stroke="#b89635" stroke-width="2"/>
    </svg>`
  },
  {
    id: 4,
    nombre: "Macana de Gualaceo",
    precio: 60.00,
    categoria: "Textiles",
    descripcion: "Chal tejido con la técnica ancestral del ikat.",
    bg: "#f7e6e1",
    svg: `<svg viewBox="0 0 160 110" width="140" height="100" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 24 L72 34 L88 34 L116 24 L110 82 L50 82 Z" fill="#b33d26"/>
      <rect x="52" y="48" width="56" height="6" fill="#2d241e" stroke-dasharray="6 4"/>
      <path d="M54 82 L54 96 M62 82 L62 96 M70 82 L70 96 M78 82 L78 96 M86 82 L86 96 M94 82 L94 96 M102 82 L102 96" stroke="#b33d26" stroke-width="2.5"/>
    </svg>`
  },
  {
    id: 5,
    nombre: "Taza de barro",
    precio: 8.75,
    categoria: "Cerámica",
    descripcion: "Ideal para el café de la mañana o un agua de pítimas.",
    bg: "#f5ebd3",
    svg: `<svg viewBox="0 0 160 110" width="140" height="100" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 42 H98 V72 C98 84, 50 84, 50 72 Z" fill="#8b3f23"/>
      <path d="M98 48 C112 48, 112 68, 98 68" fill="none" stroke="#8b3f23" stroke-width="6"/>
      <path d="M64 32 Q60 24 66 18 M82 32 Q78 24 84 18" fill="none" stroke="#8c7d70" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 6,
    nombre: "Bolso de paja",
    precio: 22.00,
    categoria: "Accesorios",
    descripcion: "Bolso tejido, resistente y perfecto para el mercado.",
    bg: "#eaf0e6",
    svg: `<svg viewBox="0 0 160 110" width="140" height="100" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 40 C60 22, 100 22, 100 40" fill="none" stroke="#6d5d3b" stroke-width="4"/>
      <polygon points="44,40 116,40 110,88 50,88" fill="#dec086"/>
      <line x1="47" y1="56" x2="113" y2="56" stroke="#c5a467" stroke-width="2"/>
      <line x1="48" y1="72" x2="112" y2="72" stroke="#c5a467" stroke-width="2"/>
      <line x1="68" y1="40" x2="66" y2="88" stroke="#c5a467" stroke-width="2"/>
      <line x1="92" y1="40" x2="94" y2="88" stroke="#c5a467" stroke-width="2"/>
    </svg>`
  },
  {
    id: 7,
    nombre: "Poncho de lana de Gualaceo",
    precio: 64.00,
    categoria: "Textiles",
    descripcion: "Tejido en telar tradicional con lana suave y abrigada.",
    bg: "#f7e6e1",
    svg: `<svg viewBox="0 0 160 110" width="140" height="100" xmlns="http://www.w3.org/2000/svg">
      <polygon points="80,20 124,84 36,84" fill="#a83824"/>
      <circle cx="80" cy="46" r="9" fill="#f7e6e1"/>
      <line x1="48" y1="70" x2="112" y2="70" stroke="#e5b869" stroke-width="4"/>
    </svg>`
  },
  {
    id: 8,
    nombre: "Porta-maceta de mimbre trenzado",
    precio: 16.50,
    categoria: "Hogar",
    descripcion: "Hecho a mano para dar calidez a salas y balcones.",
    bg: "#eaf0e6",
    svg: `<svg viewBox="0 0 160 110" width="140" height="100" xmlns="http://www.w3.org/2000/svg">
      <polygon points="48,38 112,38 102,88 58,88" fill="#c79f63"/>
      <line x1="51" y1="54" x2="109" y2="54" stroke="#8e6b38" stroke-width="2.5"/>
      <line x1="54" y1="70" x2="106" y2="70" stroke="#8e6b38" stroke-width="2.5"/>
    </svg>`
  },
  {
    id: 9,
    nombre: "Café de altura del Austro",
    precio: 12.00,
    categoria: "Gastronomía",
    descripcion: "Grano molido artesanal de tueste medio con notas a cacao.",
    bg: "#f5ebd3",
    svg: `<svg viewBox="0 0 160 110" width="140" height="100" xmlns="http://www.w3.org/2000/svg">
      <rect x="52" y="26" width="56" height="62" rx="6" fill="#6b3e26"/>
      <rect x="60" y="44" width="40" height="24" rx="3" fill="#f5ebd3"/>
      <circle cx="80" cy="56" r="6" fill="#a83824"/>
    </svg>`
  }
];
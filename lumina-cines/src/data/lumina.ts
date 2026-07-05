export type SlideFeature = {
  icon: string;
  title: string;
  desc: string;
};

export type Slide = {
  key: string;
  bg: string;
  imgBg: string;
  t1: string;
  t2: string;
  sub: string;
  btn: string;
  date: string;
  note: string;
  imgLabel: string;
  feats: SlideFeature[];
};

export const slides: Slide[] = [
  {
    key: "s0",
    bg: "linear-gradient(120deg,#fbe7e4,#f8ece9)",
    imgBg: "linear-gradient(160deg,#1b8fc4,#0d5a8a)",
    t1: "Función",
    t2: "Distendida*",
    sub: "para personas neurodivergentes",
    btn: "¡PREVENTA ACTIVA!",
    date: "Fecha: sábado 04 de julio",
    note: "*Funciones únicamente en Cine de Andres Plaza y Bellavista",
    imgLabel: "TOY STORY 5",
    feats: [
      { icon: "volume_down", title: "Sonido bajo", desc: "Volumen reducido para evitar la sobreestimulación" },
      { icon: "lightbulb", title: "Luz tenue", desc: "Iluminación suave para reducir la intensidad visual" },
      { icon: "door_open", title: "Puerta abierta", desc: "Permite la entrada y salida de la sala, creando un ambiente más relajado" },
    ],
  },
  {
    key: "s1",
    bg: "linear-gradient(120deg,#e7eefb,#eaf2f8)",
    imgBg: "linear-gradient(160deg,#c43a7a,#7a1f55)",
    t1: "Celebra tu",
    t2: "Cumpleaños",
    sub: "con la magia del cine y combos para todos",
    btn: "RESERVA AQUÍ",
    date: "Salas privadas disponibles",
    note: "*Sujeto a disponibilidad por sede",
    imgLabel: "TU FIESTA",
    feats: [
      { icon: "cake", title: "Combo fiesta", desc: "Canchita, gaseosas y dulces para tus invitados" },
      { icon: "chair", title: "Sala privada", desc: "Reserva una sala completa para tu celebración" },
      { icon: "card_giftcard", title: "Sorpresas", desc: "Decoración temática y regalo para el cumpleañero" },
    ],
  },
  {
    key: "s2",
    bg: "linear-gradient(120deg,#fbf3e4,#f8efe6)",
    imgBg: "linear-gradient(160deg,#e1a91f,#a86a10)",
    t1: "Únete a",
    t2: "Cine de Andres Club",
    sub: "acumula puntos y canjea entradas gratis",
    btn: "INSCRÍBETE GRATIS",
    date: "2x1 todos los martes",
    note: "*Beneficios exclusivos para socios",
    imgLabel: "BENEFICIOS",
    feats: [
      { icon: "stars", title: "Acumula puntos", desc: "Gana puntos en cada compra de entradas y dulcería" },
      { icon: "confirmation_number", title: "Entradas gratis", desc: "Canjea tus puntos por entradas y combos" },
      { icon: "local_offer", title: "Descuentos", desc: "Precios preferenciales en estrenos y formatos premium" },
    ],
  },
];

export type Movie = {
  title: string;
  dur: string;
  rating: string;
  rc: string;
  formats: string;
  tag: string;
  genre: string;
  a: string;
  b: string;
  rec: boolean;
};

export const movies: Movie[] = [
  { title: "La Novia del Diablo", dur: "1h 31m", rating: "M14", rc: "#1f8ad6", formats: "2D", tag: "Estreno", genre: "TERROR", a: "#3a1f2b", b: "#7a2233", rec: true },
  { title: "Supergirl", dur: "1h 50m", rating: "M14", rc: "#1f8ad6", formats: "REAL 3D · D-BOX · 2D · COMFORT · SALA XD", tag: "Estreno", genre: "ACCIÓN", a: "#11294f", b: "#1f5fae", rec: true },
  { title: "El Afinador", dur: "1h 47m", rating: "M14", rc: "#1f8ad6", formats: "2D", tag: "Estreno", genre: "DRAMA", a: "#0f1f2b", b: "#2a5e7a", rec: false },
  { title: "Bleach: Thousand Years", dur: "1h 25m", rating: "M14", rc: "#1f8ad6", formats: "2D", tag: "Estreno", genre: "ANIME", a: "#2b1c10", b: "#9a5a1f", rec: false },
  { title: "Leviticus: Ritual de Sangre", dur: "1h 28m", rating: "M14", rc: "#1f8ad6", formats: "2D", tag: "", genre: "TERROR", a: "#1a1a1f", b: "#3a2230", rec: false },
  { title: "Toy Story 5", dur: "1h 42m", rating: "APT", rc: "#3aa655", formats: "REAL 3D · D-BOX · SALA XD · 2D", tag: "", genre: "ANIMACIÓN", a: "#10406b", b: "#2fa7cf", rec: true },
  { title: "El Día de la Revelación", dur: "2h 25m", rating: "M14", rc: "#1f8ad6", formats: "2D", tag: "", genre: "SUSPENSO", a: "#0d1722", b: "#26506b", rec: false },
  { title: "Scary Movie", dur: "1h 40m", rating: "M18", rc: "#e0353a", formats: "2D", tag: "", genre: "COMEDIA", a: "#2a1230", b: "#6a1f55", rec: false },
];

export const navMain = [
  { label: "Cartelera", hasCaret: true, href: "/" },
  { label: "Alimentos y bebidas", hasCaret: false, href: "/dulceria" },
  { label: "Promociones", hasCaret: false, href: "#" },
  { label: "Cine de Andres Club", hasCaret: true, href: "#" },
];

export const navAll = [
  { label: "Cartelera", href: "/" },
  { label: "Alimentos y bebidas", href: "/dulceria" },
  { label: "Promociones", href: "#" },
  { label: "Cine de Andres Club", href: "#" },
  { label: "Elegir cine", href: "#" },
  { label: "Elegir película", href: "#" },
  { label: "Mi cuenta", href: "/cuenta" },
];

export const filters = ["Formatos", "Idioma", "Otras opciones"];

export const socialIcons = ["facebook", "photo_camera", "play_circle", "chat"];

export const footerCols = [
  { h: "Cartelera", links: ["Estrenos", "Próximamente", "Salas XD", "D-BOX", "Comfort"] },
  { h: "Cine de Andres Club", links: ["Beneficios", "Inscríbete", "Mis puntos", "Promociones"] },
  { h: "Atención", links: ["Preguntas frecuentes", "Contacto", "Reclamaciones", "Trabaja con nosotros"] },
];

export type ConcessionItem = {
  name: string;
  desc: string;
  price: string;
  category: string;
  tag: string;
  icon: string;
  a: string;
  b: string;
};

export const concessionCategories = ["Combos", "Canchita", "Bebidas", "Dulces"];

export const concessionItems: ConcessionItem[] = [
  {
    name: "Combo Individual",
    desc: "1 canchita mediana + 1 gaseosa mediana",
    price: "S/ 24.90",
    category: "Combos",
    tag: "",
    icon: "fastfood",
    a: "#3a1f2b",
    b: "#7a2233",
  },
  {
    name: "Combo Pareja",
    desc: "2 canchitas grandes + 2 gaseosas grandes",
    price: "S/ 39.90",
    category: "Combos",
    tag: "Más vendido",
    icon: "fastfood",
    a: "#11294f",
    b: "#1f5fae",
  },
  {
    name: "Combo Familiar",
    desc: "4 canchitas grandes + 4 gaseosas grandes + nachos",
    price: "S/ 69.90",
    category: "Combos",
    tag: "Para compartir",
    icon: "fastfood",
    a: "#2b1c10",
    b: "#9a5a1f",
  },
  {
    name: "Canchita Mediana",
    desc: "Canchita salada o dulce recién hecha",
    price: "S/ 12.90",
    category: "Canchita",
    tag: "",
    icon: "local_movies",
    a: "#0f1f2b",
    b: "#2a5e7a",
  },
  {
    name: "Canchita Grande",
    desc: "Canchita salada o dulce, tamaño grande",
    price: "S/ 16.90",
    category: "Canchita",
    tag: "",
    icon: "local_movies",
    a: "#1a1a1f",
    b: "#3a2230",
  },
  {
    name: "Canchita XL Saborizada",
    desc: "Sabor mantequilla, queso o caramelo",
    price: "S/ 19.90",
    category: "Canchita",
    tag: "Nuevo",
    icon: "local_movies",
    a: "#2b1c10",
    b: "#a86a10",
  },
  {
    name: "Gaseosa Mediana",
    desc: "Coca-Cola, Inca Kola o Sprite",
    price: "S/ 9.90",
    category: "Bebidas",
    tag: "",
    icon: "local_drink",
    a: "#0d1722",
    b: "#26506b",
  },
  {
    name: "Gaseosa Grande",
    desc: "Coca-Cola, Inca Kola o Sprite, tamaño grande",
    price: "S/ 12.90",
    category: "Bebidas",
    tag: "",
    icon: "local_drink",
    a: "#10406b",
    b: "#2fa7cf",
  },
  {
    name: "Slush Frozen",
    desc: "Bebida helada sabor frutilla o cola",
    price: "S/ 14.90",
    category: "Bebidas",
    tag: "Nuevo",
    icon: "icecream",
    a: "#3a1f2b",
    b: "#c43a7a",
  },
  {
    name: "Nachos con Queso",
    desc: "Nachos crocantes con dip de queso cheddar",
    price: "S/ 17.90",
    category: "Dulces",
    tag: "",
    icon: "lunch_dining",
    a: "#2a1230",
    b: "#6a1f55",
  },
  {
    name: "Bolsa de Chocolates",
    desc: "Surtido de chocolates importados",
    price: "S/ 11.90",
    category: "Dulces",
    tag: "",
    icon: "cookie",
    a: "#1f1010",
    b: "#5a2a1f",
  },
  {
    name: "Helado Sundae",
    desc: "Helado de vainilla con topping a elección",
    price: "S/ 13.90",
    category: "Dulces",
    tag: "Para compartir",
    icon: "icecream",
    a: "#3a2230",
    b: "#7a2233",
  },
];

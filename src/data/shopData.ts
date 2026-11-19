export type ServiceCategory =
  | 'Todo'
  | 'Mantenimiento'
  | 'Diagnóstico'
  | 'Frenos y Neumáticos'
  | 'Motor y Aire Acondicionado'
  |  'Pintura y Carrocería';

export interface ServiceItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'Todo'>;
  description: string;
  priceRange: string;
  turnaround: string;
  popular?: boolean;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  vehicle: string;
  quote: string;
  rating: number;
}

export const SHOP_INFO = {
  name: 'SUMAR MOTORS E.I.R.L.',
  tagline: 'Servicio de calidad para clientes de calidad.',
  phone: '+51 979 815 035, +51 964 436 083',
  email: 'sumarmotors@hotmail.com',
  address: 'Pasaje Las Retamas 160, El Tambo, Huancayo, Junín, Perú',
  hours: [
    { days: 'Lunes a Viernes', time: '8:00 AM – 6:00 PM' },
    { days: 'Sábado', time: '8:00 AM – 3:00 PM' },
    { days: 'Domingo', time: 'Cerrado' },
  ],
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER as string,
  whatsappMessage: "¡Hola! Estoy interesado en agendar un servicio de mantenimiento para mi vehículo. ¿Podrían proporcionarme más información y disponibilidad?",
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Todo',
  'Mantenimiento',
  'Diagnóstico',
  'Frenos y Neumáticos',
  'Motor y Aire Acondicionado',
  'Pintura y Carrocería'
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'cambio-aceite',
    title: 'Cambio de Aceite Sintético y Filtro',
    category: 'Mantenimiento',
    description:
      'Cambio de aceite sintético de alta calidad y filtro de aceite, inspección de fluidos y revisión de seguridad.',
    priceRange: 'S/. 79 – S/. 119',
    turnaround: '45 mins',
    popular: true,
  },
  {
    id: 'diagnostico-motor',
    title: 'Diagnóstico de Motor Computerizado',
    category: 'Diagnóstico',
    description:
      'Escaneo OBD-II a nivel de fábrica, telemetría en vivo de sensores, y resolución de causas raíz para luces de motor.',
    priceRange: 'S/. 95 – S/. 140',
    turnaround: '1 – 2 hrs',
    popular: true,
  },
  {
    id: 'frenos-completos',
    title: 'Pastillas, Rotores y Líquido de Frenos',
    category: 'Frenos y Neumáticos',
    description:
      'Reemplazo de pastillas de freno, rectificado o reemplazo de rotores, y purga de líquido de frenos para un rendimiento óptimo.',
    priceRange: 'S/. 240 – S/. 480',
    turnaround: '2 – 3 hrs',
    popular: true,
  },
  {
    id: 'alineacion-balanceo',
    title: '4-Ruedas Alineación y Balanceo de Neumáticos',
    category: 'Frenos y Neumáticos',
    description:
      'Precisión de alineación láser de 4 ruedas y balanceo de neumáticos para un manejo seguro y uniforme.',
    priceRange: 'S/. 110 – S/. 145',
    turnaround: '1 hr',
  },
  {
    id: 'aire-acondicionado',
    title: 'Aire Acondicionado y Recarga de Refrigerante',
    category: 'Motor y Aire Acondicionado',
    description:
      'Inspección del sistema de aire acondicionado, recarga de refrigerante y verificación de fugas para un rendimiento óptimo.',
    priceRange: 'S/. 135 – S/. 220',
    turnaround: '1.5 hrs',
  },
  {
    id: 'pintura-carroceria',
    title: 'Pintura y Reparación de Carrocería',
    category: 'Pintura y Carrocería',
    description:
      'Pintado completo del vehículo, reparación de abolladuras y rayones, y reemplazo de piezas dañadas para restaurar la apariencia original.',
    priceRange: 'S/. 450 – S/. 950',
    turnaround: 'Mismo día',
  },
];

export const SHOP_STATS: StatItem[] = [
  { value: '15+ años', label: 'Experiencia garantizada' },
  { value: '4.9 ★', label: 'Promedio de calificación' },
  { value: '3 yr / 36k', label: 'Garantía de piezas y mano de obra' },
  { value: 'Mismo día', label: 'Reparaciones Rápidas' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    author: 'Carlos M.',
    vehicle: '2019 Subaru Outback',
    quote:
      'Me enviaron fotos de mis pastillas de freno desgastadas antes de realizar cualquier trabajo y se mantuvieron en el presupuesto exacto. La mejor experiencia que he tenido en un taller.',
    rating: 5,
  },
  {
    id: 't2',
    author: 'Elena R.',
    vehicle: '2021 Mazda CX-5',
    quote:
      'Mi luz de motor fue diagnosticada en menos de una hora. Explicación clara, sin presión de venta adicional.',
    rating: 5,
  },
  {
    id: 't3',
    author: 'Devon T.',
    vehicle: '2017 Ford F-150',
    quote:
      'Reparación rápida y profesional. Me mantuvieron informado durante todo el proceso y mi camioneta funciona como nueva.',
    rating: 5,
  },
];
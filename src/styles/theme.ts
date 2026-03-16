export const colors = {
  bg: {
    primary: '#0F1117',
    secondary: '#1A1D27',
    tertiary: '#242836',
    hover: '#2A2E3D',
    card: '#1E2130',
  },
  text: {
    primary: '#F1F5F9',
    secondary: '#94A3B8',
    muted: '#64748B',
  },
  border: {
    default: '#2A2E3D',
    light: '#374151',
  },
  severity: {
    critical: '#EF4444',
    high: '#F97316',
    medium: '#EAB308',
    low: '#22C55E',
    info: '#3B82F6',
  },
  chart: {
    blue: '#3B82F6',
    green: '#22C55E',
    yellow: '#EAB308',
    orange: '#F97316',
    red: '#EF4444',
    purple: '#A855F7',
    cyan: '#06B6D4',
    pink: '#EC4899',
  },
  status: {
    healthy: '#22C55E',
    degraded: '#EAB308',
    down: '#EF4444',
  },
  gateway: {
    stripe: '#635BFF',
    paypal: '#00457C',
    square: '#3E4348',
    braintree: '#4B3F72',
  },
} as const;

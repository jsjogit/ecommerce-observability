import { TimeRange } from '@/types';

export const TIME_RANGE_OPTIONS: { label: string; value: TimeRange }[] = [
  { label: '1 Hour', value: '1h' },
  { label: '6 Hours', value: '6h' },
  { label: '24 Hours', value: '24h' },
  { label: '7 Days', value: '7d' },
  { label: '30 Days', value: '30d' },
];

export const POLL_INTERVAL_MS = 5000;

export const GATEWAY_NAMES = ['Stripe', 'PayPal', 'Square', 'Braintree'] as const;

export const SERVICES = ['api-gateway', 'payment-service', 'cart-service', 'user-service', 'inventory-service', 'notification-service'] as const;

export const REGIONS = ['us-east-1', 'us-west-2', 'eu-west-1'] as const;

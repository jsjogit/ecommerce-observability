export const GATEWAY_DEFS = [
  { id: 'stripe', name: 'Stripe', baseSuccessRate: 0.982, baseLatencyMs: 180 },
  { id: 'paypal', name: 'PayPal', baseSuccessRate: 0.971, baseLatencyMs: 320 },
  { id: 'square', name: 'Square', baseSuccessRate: 0.978, baseLatencyMs: 220 },
  { id: 'braintree', name: 'Braintree', baseSuccessRate: 0.975, baseLatencyMs: 260 },
] as const;

export const ENDPOINT_PATHS = [
  { path: '/api/products', method: 'GET' },
  { path: '/api/cart', method: 'POST' },
  { path: '/api/checkout', method: 'POST' },
  { path: '/api/payments', method: 'POST' },
  { path: '/api/orders', method: 'GET' },
  { path: '/api/users', method: 'GET' },
  { path: '/api/search', method: 'GET' },
  { path: '/api/inventory', method: 'GET' },
  { path: '/api/notifications', method: 'POST' },
  { path: '/api/reviews', method: 'GET' },
] as const;

export const ERROR_CODES = [
  { code: 'CARD_DECLINED', weight: 35 },
  { code: 'INSUFFICIENT_FUNDS', weight: 25 },
  { code: 'EXPIRED_CARD', weight: 15 },
  { code: 'FRAUD_DETECTED', weight: 10 },
  { code: 'TIMEOUT', weight: 8 },
  { code: 'INVALID_CVV', weight: 4 },
  { code: 'NETWORK_ERROR', weight: 3 },
] as const;

export const DECLINE_REASONS = [
  'Insufficient funds',
  'Card expired',
  'Suspected fraud',
  'Do not honor',
  'Invalid card number',
  'Processing error',
  'Velocity limit exceeded',
];

export const SERVER_DEFS = [
  { id: 'web-1', name: 'web-1', region: 'us-east-1' },
  { id: 'web-2', name: 'web-2', region: 'us-east-1' },
  { id: 'web-3', name: 'web-3', region: 'us-west-2' },
  { id: 'api-1', name: 'api-1', region: 'us-east-1' },
  { id: 'api-2', name: 'api-2', region: 'us-west-2' },
  { id: 'api-3', name: 'api-3', region: 'eu-west-1' },
  { id: 'db-1', name: 'db-primary', region: 'us-east-1' },
  { id: 'db-2', name: 'db-replica', region: 'eu-west-1' },
] as const;

export const LOG_MESSAGES: Record<string, string[]> = {
  info: [
    'Request processed successfully',
    'Cache hit for product catalog',
    'Order confirmation email sent',
    'Inventory sync completed',
    'Session created for user',
    'Payment webhook received',
  ],
  warn: [
    'Slow query detected (>500ms)',
    'Rate limit approaching threshold',
    'Cache miss ratio exceeding 20%',
    'Memory usage above 80%',
    'Retry attempt 2/3 for payment',
    'Deprecated API version used',
  ],
  error: [
    'Payment processing failed: gateway timeout',
    'Database connection pool exhausted',
    'Failed to send notification: SMTP error',
    'Inventory sync failed: stale data',
    'Authentication token expired mid-request',
    'Cart total mismatch detected',
  ],
  fatal: [
    'Database primary node unreachable',
    'Payment gateway circuit breaker tripped',
    'Out of memory: heap allocation failed',
  ],
};

export const ATTRIBUTION_SOURCES = [
  'Google Ads',
  'Facebook',
  'Instagram',
  'Email',
  'Direct',
  'Organic Search',
  'Referral',
  'TikTok',
];

export const CAMPAIGN_NAMES = [
  'Spring Sale 2026',
  'New Customer Welcome',
  'Cart Recovery',
  'VIP Early Access',
  'Flash Friday',
  'Loyalty Rewards',
];

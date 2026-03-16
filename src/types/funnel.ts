export type FunnelStage = 'visit' | 'product_view' | 'add_to_cart' | 'checkout_start' | 'payment' | 'confirmation';

export interface FunnelEvent {
  stage: FunnelStage;
  count: number;
  dropOffRate: number;
  avgDurationMs: number;
  errorCount: number;
}

export interface FunnelData {
  stages: FunnelEvent[];
  conversionRate: number;
  avgOrderValue: number;
  cartAbandonmentRate: number;
  checkoutCompletionRate: number;
}

export interface AttributionSource {
  source: string;
  visits: number;
  conversions: number;
  revenue: number;
  conversionRate: number;
}

export interface ABTestResult {
  testName: string;
  variant: string;
  visitors: number;
  conversions: number;
  conversionRate: number;
  revenue: number;
  isWinner: boolean;
}

import { FunnelData, FunnelStage, AttributionSource, ABTestResult } from '@/types';
import { ATTRIBUTION_SOURCES, CAMPAIGN_NAMES } from '../seeds/constants';
import { randomBetween, randomInt } from './utils';

const STAGES: FunnelStage[] = ['visit', 'product_view', 'add_to_cart', 'checkout_start', 'payment', 'confirmation'];
const STAGE_DROP_RATES = [0, 0.35, 0.45, 0.30, 0.20, 0.08];

export function generateFunnelData(): FunnelData {
  let count = randomInt(15000, 25000);
  const stages = STAGES.map((stage, i) => {
    const prevCount = count;
    if (i > 0) count = Math.round(count * (1 - STAGE_DROP_RATES[i] * randomBetween(0.8, 1.2)));
    return {
      stage,
      count,
      dropOffRate: i === 0 ? 0 : Math.round(((prevCount - count) / prevCount) * 1000) / 10,
      avgDurationMs: Math.round(randomBetween(500, 8000)),
      errorCount: randomInt(0, Math.ceil(count * 0.02)),
    };
  });

  const firstCount = stages[0].count;
  const lastCount = stages[stages.length - 1].count;

  return {
    stages,
    conversionRate: Math.round((lastCount / firstCount) * 1000) / 10,
    avgOrderValue: Math.round(randomBetween(45, 120) * 100) / 100,
    cartAbandonmentRate: Math.round(randomBetween(55, 75) * 10) / 10,
    checkoutCompletionRate: Math.round(randomBetween(60, 80) * 10) / 10,
  };
}

export function generateAttributionData(): AttributionSource[] {
  return ATTRIBUTION_SOURCES.map((source) => {
    const visits = randomInt(500, 5000);
    const convRate = randomBetween(0.01, 0.08);
    const conversions = Math.round(visits * convRate);
    return {
      source,
      visits,
      conversions,
      revenue: Math.round(conversions * randomBetween(50, 150) * 100) / 100,
      conversionRate: Math.round(convRate * 1000) / 10,
    };
  });
}

export function generateABTests(): ABTestResult[] {
  return ['Checkout Flow', 'Product Page'].map((testName) => {
    const controlConv = randomBetween(0.025, 0.045);
    const variantConv = controlConv * randomBetween(0.9, 1.2);
    const controlVisitors = randomInt(3000, 6000);
    const variantVisitors = randomInt(3000, 6000);

    return [
      {
        testName,
        variant: 'Control',
        visitors: controlVisitors,
        conversions: Math.round(controlVisitors * controlConv),
        conversionRate: Math.round(controlConv * 1000) / 10,
        revenue: Math.round(controlVisitors * controlConv * randomBetween(60, 120) * 100) / 100,
        isWinner: controlConv > variantConv,
      },
      {
        testName,
        variant: 'Variant B',
        visitors: variantVisitors,
        conversions: Math.round(variantVisitors * variantConv),
        conversionRate: Math.round(variantConv * 1000) / 10,
        revenue: Math.round(variantVisitors * variantConv * randomBetween(60, 120) * 100) / 100,
        isWinner: variantConv > controlConv,
      },
    ];
  }).flat();
}

export function generateCampaignData() {
  return CAMPAIGN_NAMES.map((name) => ({
    name,
    impressions: randomInt(10000, 100000),
    clicks: randomInt(500, 8000),
    conversions: randomInt(20, 500),
    revenue: Math.round(randomBetween(2000, 50000) * 100) / 100,
    roas: Math.round(randomBetween(1.5, 6.0) * 10) / 10,
  }));
}

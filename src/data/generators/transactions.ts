import { Transaction, TransactionStatus } from '@/types';
import { GATEWAY_DEFS, ERROR_CODES } from '../seeds/constants';
import { generateId, pickRandom, weightedRandom, randomBetween, randomInt, dailyCycleFactor } from './utils';

const STATUS_WEIGHTS: { status: TransactionStatus; weight: number }[] = [
  { status: 'completed', weight: 85 },
  { status: 'pending', weight: 5 },
  { status: 'failed', weight: 7 },
  { status: 'refunded', weight: 3 },
];

const FIRST_NAMES = ['James', 'Emma', 'Liam', 'Sophia', 'Noah', 'Olivia', 'Ava', 'Mason'];
const DOMAINS = ['gmail.com', 'yahoo.com', 'outlook.com', 'icloud.com'];

export function generateTransactions(count: number, hoursBack: number = 24): Transaction[] {
  const now = Date.now();
  return Array.from({ length: count }, () => {
    const timestamp = new Date(now - randomBetween(0, hoursBack * 3600000));
    const gateway = pickRandom(GATEWAY_DEFS);
    const status = weightedRandom(STATUS_WEIGHTS).status;
    const firstName = pickRandom(FIRST_NAMES);
    const failed = status === 'failed';
    const error = failed ? weightedRandom(ERROR_CODES) : undefined;

    return {
      id: `txn_${generateId()}`,
      orderId: `ord_${generateId()}`,
      amount: Math.round(randomBetween(9.99, 499.99) * 100) / 100,
      currency: 'USD',
      status,
      gateway: gateway.name,
      customerId: `cus_${generateId()}`,
      email: `${firstName.toLowerCase()}${randomInt(1, 999)}@${pickRandom(DOMAINS)}`,
      timestamp: timestamp.toISOString(),
      latencyMs: Math.round(gateway.baseLatencyMs * randomBetween(0.5, 2.5) * dailyCycleFactor(timestamp)),
      errorCode: error?.code,
      errorMessage: error ? `Payment failed: ${error.code.toLowerCase().replace(/_/g, ' ')}` : undefined,
      metadata: {
        region: pickRandom(['us-east-1', 'us-west-2', 'eu-west-1']),
        device: pickRandom(['desktop', 'mobile', 'tablet']),
      },
    };
  }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

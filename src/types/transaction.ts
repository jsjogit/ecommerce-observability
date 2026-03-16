export type TransactionStatus = 'completed' | 'pending' | 'failed' | 'refunded';

export interface Transaction {
  id: string;
  orderId: string;
  amount: number;
  currency: string;
  status: TransactionStatus;
  gateway: string;
  customerId: string;
  email: string;
  timestamp: string;
  latencyMs: number;
  errorCode?: string;
  errorMessage?: string;
  metadata: Record<string, string>;
}

import { DataProvider } from './DataProvider';
import { KPI, TimeSeriesPoint } from '@/types';
import { generateTransactions } from '../generators/transactions';
import { generateGatewayMetrics } from '../generators/gateway-metrics';
import { generateFunnelData, generateAttributionData, generateABTests, generateCampaignData } from '../generators/funnel-events';
import { generateServerMetrics, generateEndpointMetrics, generateDeployments, generateCoreWebVitals } from '../generators/server-metrics';
import { generateAlerts, generateAlertRules, generateIncidents } from '../generators/alerts';
import { generateLogs, generateRequestTrace } from '../generators/logs';
import { generateTimeSeries, timeRangeToMs, pointCountForRange, randomBetween } from '../generators/utils';

export class MockDataProvider implements DataProvider {
  async getKPIs(timeRange: string): Promise<KPI[]> {
    const sparkLen = 12;
    return [
      {
        label: 'Revenue',
        value: Math.round(randomBetween(85000, 135000)),
        previousValue: Math.round(randomBetween(80000, 130000)),
        format: 'currency',
        sparkline: Array.from({ length: sparkLen }, () => randomBetween(3000, 12000)),
      },
      {
        label: 'Orders',
        value: Math.round(randomBetween(1200, 2200)),
        previousValue: Math.round(randomBetween(1100, 2100)),
        format: 'number',
        sparkline: Array.from({ length: sparkLen }, () => randomBetween(80, 200)),
      },
      {
        label: 'Error Rate',
        value: Math.round(randomBetween(0.5, 4.5) * 10) / 10,
        previousValue: Math.round(randomBetween(0.5, 4.0) * 10) / 10,
        format: 'percent',
        sparkline: Array.from({ length: sparkLen }, () => randomBetween(0.5, 5)),
      },
      {
        label: 'Uptime',
        value: Math.round(randomBetween(99.5, 99.99) * 100) / 100,
        previousValue: Math.round(randomBetween(99.3, 99.99) * 100) / 100,
        format: 'percent',
        sparkline: Array.from({ length: sparkLen }, () => randomBetween(99, 100)),
      },
      {
        label: 'Active Users',
        value: Math.round(randomBetween(3000, 8000)),
        previousValue: Math.round(randomBetween(2800, 7500)),
        format: 'number',
        sparkline: Array.from({ length: sparkLen }, () => randomBetween(2000, 8000)),
      },
    ];
  }

  async getRevenueSeries(timeRange: string): Promise<TimeSeriesPoint[]> {
    const start = new Date(Date.now() - timeRangeToMs(timeRange));
    return generateTimeSeries(pointCountForRange(timeRange), 5000, 2000, start);
  }

  async getOrderSeries(timeRange: string): Promise<TimeSeriesPoint[]> {
    const start = new Date(Date.now() - timeRangeToMs(timeRange));
    return generateTimeSeries(pointCountForRange(timeRange), 100, 40, start);
  }

  async getTransactions(timeRange: string, page = 1, pageSize = 20) {
    const hours = timeRangeToMs(timeRange) / 3600000;
    const all = generateTransactions(200, hours);
    const start = (page - 1) * pageSize;
    return { items: all.slice(start, start + pageSize), total: all.length };
  }

  async getGatewayMetrics() {
    return generateGatewayMetrics();
  }

  async getFunnelData() {
    return generateFunnelData();
  }

  async getAttributionData() {
    return generateAttributionData();
  }

  async getABTests() {
    return generateABTests();
  }

  async getCampaignData() {
    return generateCampaignData();
  }

  async getServerMetrics() {
    return generateServerMetrics();
  }

  async getEndpointMetrics() {
    return generateEndpointMetrics();
  }

  async getDeployments() {
    return generateDeployments();
  }

  async getCoreWebVitals() {
    return generateCoreWebVitals();
  }

  async getAlerts() {
    return generateAlerts();
  }

  async getAlertRules() {
    return generateAlertRules();
  }

  async getIncidents() {
    return generateIncidents();
  }

  async getLogs(filters?: { level?: string; service?: string; search?: string }) {
    return generateLogs(200, filters);
  }

  async getTrace(traceId: string) {
    return generateRequestTrace(traceId);
  }
}

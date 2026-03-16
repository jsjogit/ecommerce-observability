import { DataProvider } from './DataProvider';
import { MockDataProvider } from './MockDataProvider';

let instance: DataProvider | null = null;

export function getDataProvider(): DataProvider {
  if (!instance) {
    instance = new MockDataProvider();
  }
  return instance;
}

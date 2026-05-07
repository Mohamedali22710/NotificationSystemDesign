import { IObserver } from '../interfaces/IObserver';

export class AnalyticsObserver implements IObserver {
  update(event: string, data?: any): void {
    console.log(`[Analytics] Event: ${event}`, data);
  }
}

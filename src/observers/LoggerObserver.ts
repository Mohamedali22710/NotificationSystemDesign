import { IObserver } from '../interfaces/IObserver';
import { Logger } from '../logger/Logger';

export class LoggerObserver implements IObserver {
  update(event: string, data?: any): void {
    Logger.getInstance().log(`[Observer] Event: ${event} | Data: ${JSON.stringify(data)}`);
  }
}

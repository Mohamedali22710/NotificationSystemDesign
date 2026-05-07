import { INotification } from '../interfaces/INotification';
import { ISendingStrategy } from '../interfaces/ISendingStrategy';

export class EmailNotification implements INotification {
  constructor(private message: string, private strategy: ISendingStrategy) {}

  async send(): Promise<void> {
    await this.strategy.send(this.message);
  }

  getMessage(): string {
    return this.message;
  }
}

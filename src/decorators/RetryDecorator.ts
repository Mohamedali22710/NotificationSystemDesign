import { INotification } from '../interfaces/INotification';

export class RetryDecorator implements INotification {
  constructor(private notification: INotification, private retries: number = 3) {}

  async send(): Promise<void> {
    let attempts = 0;
    while (attempts < this.retries) {
      try {
        await this.notification.send();
        return;
      } catch (err) {
        attempts++;
        if (attempts >= this.retries) {
          throw err;
        }
      }
    }
  }

  getMessage(): string {
    return this.notification.getMessage();
  }
}

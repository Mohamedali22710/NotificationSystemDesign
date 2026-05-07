import { INotification } from '../interfaces/INotification';

export class FormatDecorator implements INotification {
  constructor(private notification: INotification, private formatter: (msg: string) => string) {}

  async send(): Promise<void> {
    await this.notification.send();
  }

  getMessage(): string {
    return this.formatter(this.notification.getMessage());
  }
}

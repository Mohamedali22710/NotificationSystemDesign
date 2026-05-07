import { INotification } from '../interfaces/INotification';
import { ISendingStrategy } from '../interfaces/ISendingStrategy';
import { EmailNotification } from '../channels/EmailNotification';
import { SMSNotification } from '../channels/SMSNotification';
import { PushNotification } from '../channels/PushNotification';
import { EmailStrategy } from '../strategies/EmailStrategy';
import { SMSStrategy } from '../strategies/SMSStrategy';
import { PushStrategy } from '../strategies/PushStrategy';

export type NotificationChannel = 'email' | 'sms' | 'push';

export class NotificationFactory {
  static create(channel: NotificationChannel, message: string): INotification {
    let strategy: ISendingStrategy;
    switch (channel) {
      case 'email':
        strategy = new EmailStrategy();
        return new EmailNotification(message, strategy);
      case 'sms':
        strategy = new SMSStrategy();
        return new SMSNotification(message, strategy);
      case 'push':
        strategy = new PushStrategy();
        return new PushNotification(message, strategy);
      default:
        throw new Error('Unknown notification channel');
    }
  }
}

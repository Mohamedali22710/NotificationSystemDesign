import { ISendingStrategy } from '../interfaces/ISendingStrategy';

export class PushStrategy implements ISendingStrategy {
  async send(message: string): Promise<void> {
    // Simulate sending Push Notification
    console.log(`Sending Push Notification: ${message}`);
  }
}

import { ISendingStrategy } from '../interfaces/ISendingStrategy';

export class SMSStrategy implements ISendingStrategy {
  async send(message: string): Promise<void> {
    // Simulate sending SMS
    console.log(`Sending SMS: ${message}`);
  }
}

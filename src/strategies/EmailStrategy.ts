import { ISendingStrategy } from '../interfaces/ISendingStrategy';

export class EmailStrategy implements ISendingStrategy {
  async send(message: string): Promise<void> {
    // Simulate sending email
    console.log(`Sending Email: ${message}`);
  }
}

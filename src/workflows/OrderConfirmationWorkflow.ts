import { NotificationWorkflow } from './NotificationWorkflow';
import { NotificationFactory } from '../factories/NotificationFactory';
import { INotification } from '../interfaces/INotification';

export class OrderConfirmationWorkflow extends NotificationWorkflow {
  async execute(data: { email: string; phone: string; orderId: string }): Promise<void> {
    const emailMsg = `Order #${data.orderId} confirmed!`;
    const smsMsg = `Order #${data.orderId} is on its way!`;
    const emailNotification: INotification = NotificationFactory.create('email', emailMsg);
    const smsNotification: INotification = NotificationFactory.create('sms', smsMsg);
    await emailNotification.send();
    await smsNotification.send();
    this.subject.notify('OrderConfirmation', { channels: ['email', 'sms'], to: [data.email, data.phone] });
  }
}

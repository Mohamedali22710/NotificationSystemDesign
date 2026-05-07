import { NotificationWorkflow } from './NotificationWorkflow';
import { NotificationFactory } from '../factories/NotificationFactory';
import { INotification } from '../interfaces/INotification';

export class UserRegistrationWorkflow extends NotificationWorkflow {
  async execute(data: { email: string; username: string }): Promise<void> {
    const message = `Welcome ${data.username}! Your registration is successful.`;
    const notification: INotification = NotificationFactory.create('email', message);
    await notification.send();
    this.subject.notify('UserRegistration', { channel: 'email', to: data.email });
  }
}

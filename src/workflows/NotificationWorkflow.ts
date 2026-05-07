import { INotification } from '../interfaces/INotification';
import { NotificationSubject } from '../observers/NotificationSubject';

export abstract class NotificationWorkflow {
  protected subject = new NotificationSubject();

  abstract execute(data: any): Promise<void>;

  attachObserver(observer: any) {
    this.subject.attach(observer);
  }
}

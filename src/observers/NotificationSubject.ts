import { ISubject } from '../interfaces/ISubject';
import { IObserver } from '../interfaces/IObserver';

export class NotificationSubject implements ISubject {
  private observers: IObserver[] = [];

  attach(observer: IObserver): void {
    this.observers.push(observer);
  }

  detach(observer: IObserver): void {
    this.observers = this.observers.filter(obs => obs !== observer);
  }

  notify(event: string, data?: any): void {
    for (const observer of this.observers) {
      observer.update(event, data);
    }
  }
}

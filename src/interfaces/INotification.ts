export interface INotification {
  send(): Promise<void>;
  getMessage(): string;
}

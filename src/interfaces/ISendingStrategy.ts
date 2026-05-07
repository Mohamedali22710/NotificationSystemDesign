export interface ISendingStrategy {
  send(message: string): Promise<void>;
}

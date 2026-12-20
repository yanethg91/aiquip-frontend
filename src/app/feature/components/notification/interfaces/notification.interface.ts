export interface INotification {
  readonly id: string;
  readonly title: string;
  readonly message: string;
  readonly type: string;
  readonly userId: string;
  readonly read: boolean;
}

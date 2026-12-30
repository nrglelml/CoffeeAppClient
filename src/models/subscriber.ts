export interface Subscriber {
  id: number;
  email: string;
  createdAt: string;
}

export type CreateSubscriber = Pick<Subscriber, 'email'>;

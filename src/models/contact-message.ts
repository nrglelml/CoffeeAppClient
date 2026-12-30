export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  content: string;
  isRead: boolean;
  createdAt: string;
}

export type CreateContactMessage = Omit<ContactMessage, 'id' | 'isRead' | 'createdAt'>;
export type UpdateContactMessage = Pick<ContactMessage, 'id' | 'isRead'>;

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  imageUrl: string;
}

export type CreateService = Omit<Service, 'id'>;

export interface Offer {
  id: number;
  type: string; // 'Sunday' veya 'Reservation'
  discountText: string;
  title: string;
  description: string;
  feature1?: string;
  feature2?: string;
  feature3?: string;
}

export type CreateOffer = Omit<Offer, 'id'>;

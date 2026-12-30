export interface Reservation {
  id: number;
  name: string;
  email: string;
  personCount: number;
  reservationDate: string;
  status: number; // 0: Bekliyor, 1: Onaylandı, 2: Reddedildi
  createdAt: string;
}

export type CreateReservation = Omit<Reservation, 'id' | 'status' | 'createdAt'>;
export type UpdateReservation = Omit<Reservation, 'createdAt'>;

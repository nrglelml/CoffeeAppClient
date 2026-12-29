export interface WorkingHour {
  id: number;
  dayRange: string;
  openTime: string; // "08:00:00"
  closeTime: string;
}

export type CreateWorkingHour = Omit<WorkingHour, 'id'>;

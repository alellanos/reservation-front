export type ReservationType = 'Standard' | 'Vip' | 'Birthday';

export interface CreateReservationRequest {
  userId: string;
  name: string;
  email: string;
  dateTime: string;
  peopleQuantity: number;
  type: ReservationType;
  vipCode?: string;
  birthdayAge?: number;
  requiresCake?: boolean;
}
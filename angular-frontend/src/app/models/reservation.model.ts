import { Hotel } from './hotel.model';

export interface Reservation {
  id?: number;
  roomId: number;
  hotelId?: number;
  clientName: string;
  startDate: string;
  endDate: string;
  reservedRooms: number;
  totalPrice?: number;
  status?: ReservationStatus;
  hotel?: Hotel;
  room?: {
    id: number;
    roomNumber: string;
    available: boolean;
    pricePerNight: number;
    hotelId: number;
  };
}

export enum ReservationStatus {
  EN_ATTENTE = 'EN_ATTENTE',
  CONFIRMEE = 'CONFIRMEE',
  ANNULEE = 'ANNULEE'
}

export interface ReservationRequest {
  roomId: number;
  clientName: string;
  hotelId?: number;
  startDate: string;
  endDate: string;
  reservedRooms: number;
}


export interface Hotel {
  id: number;
  name: string;
  address: string;
  city: string;
  description: string;
  rating: number;
  rooms?: Room[];

  _links?: {
    self: { href: string };
    [key: string]: any; // pour les autres liens
  };
}

export interface Room {
  id: number;
  roomNumber: string;
  pricePerNight: number;
  capacity: number;
  type: RoomType;
  status: RoomStatus;
  hotelId?: number;
  available?: boolean;
}

export enum RoomType {
  SINGLE = 'SINGLE',
  DOUBLE = 'DOUBLE',
  SUITE = 'SUITE'
}

export enum RoomStatus {
  DISPONIBLE = 'DISPONIBLE',
  RESERVEE = 'RESERVEE',
  MAINTENANCE = 'MAINTENANCE'
}


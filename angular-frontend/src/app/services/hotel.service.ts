import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Hotel, Room } from '../models/hotel.model';
import { environment } from '../../environments/environment';

interface RoomsResponse {
  _embedded: {
    rooms: Room[];
  };
}

@Injectable({
  providedIn: 'root'
})
export class HotelService {
  private apiUrl = `${environment.apiUrl}/hotel-service`;

  constructor(private http: HttpClient) {}

  getAllHotels(): Observable<{ _embedded: { hotels: Hotel[] } }> {
    return this.http.get<{ _embedded: { hotels: Hotel[] } }>(`${this.apiUrl}/hotels`);
  }

  getHotelById(id: number): Observable<Hotel> {
    return this.http.get<Hotel>(`${this.apiUrl}/hotels/${id}`);
  }

  // hotel.service.ts
  getAllRooms(): Observable<Room[]> {
    return this.http.get<any>(`${this.apiUrl}/rooms`).pipe(
      map((response: any) => {
        const roomsArray: any[] = response._embedded?.rooms || [];
        return roomsArray.map((room: any) => ({
          id: Number(room.id),
          roomNumber: room.roomNumber,
          pricePerNight: room.pricePerNight,
          capacity: room.capacity,
          type: room.type,
          status: room.status,
          hotelId: Number(room._links.hotel.href.split('/').slice(-2, -1)[0])
        }));


        // return roomsArray.map((room: any) => ({
        //   id: room.id,
        //   ...room,
        //   hotelId: Number(room._links.hotel.href.split('/').slice(-2, -1)[0])
        // }));
      })
    );
  }



  getRoomById(id: number): Observable<Room> {
    return this.http.get<Room>(`${this.apiUrl}/rooms/${id}`);
  }

  updateRoomStatus(id: number, status: string): Observable<void> {
    const params = new HttpParams().set('status', status);
    return this.http.put<void>(`${this.apiUrl}/rooms/${id}/status`, null, { params });
  }
}

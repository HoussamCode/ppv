import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HotelService } from '../../services/hotel.service';
import { ErrorHandlerService } from '../../services/error-handler.service';
import { Hotel, Room } from '../../models/hotel.model';

@Component({
  selector: 'app-hotel-detail',
  templateUrl: './hotel-detail.component.html',
  styleUrls: ['./hotel-detail.component.scss']
})
export class HotelDetailComponent implements OnInit {
  hotel: Hotel | null = null;
  rooms: Room[] = [];
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hotelService: HotelService,
    private errorHandler: ErrorHandlerService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadHotel(Number(id));
      this.loadRooms();
    }
  }

  loadHotel(id: number): void {
    this.loading = true;
    this.hotelService.getHotelById(id).subscribe({
      next: (hotel) => {
        this.hotel = hotel;
        this.loading = false;
      },
      error: (error) => {
        this.errorHandler.handleError(error, 'Erreur lors du chargement de l\'hôtel');
        this.loading = false;
      }
    });
  }

  loadRooms(): void {
    this.hotelService.getAllRooms().subscribe({
      next: (rooms) => {
        const hotelId = Number(this.route.snapshot.paramMap.get('id'));
this.rooms = rooms.filter(room => room.hotelId === hotelId);
      },
      error: (error) => {
        this.errorHandler.handleError(error, 'Erreur lors du chargement des chambres');
      }
    });
  }

  createReservation(room: Room): void {
    this.router.navigate(['/reservations/new'], {
      queryParams: { roomId: room.id, hotelId: this.hotel?.id }
    });
  }

  goBack(): void {
    this.router.navigate(['/hotels']);
  }
}


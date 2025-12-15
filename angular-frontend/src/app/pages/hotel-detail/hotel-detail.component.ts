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
      this.loadRooms(); // ne pas passer d’argument
    }
  }

  loadHotel(id: number): void {
    this.loading = true;
    this.hotelService.getHotelById(id).subscribe({
      next: (hotelResponse) => {
        // Si ton API renvoie _embedded pour un hotel unique, adapte ici
        this.hotel = hotelResponse;
        this.loading = false;
      },
      error: (error) => {
        this.errorHandler.handleError(error, 'Erreur lors du chargement de l\'hôtel');
        this.loading = false;
      }
    });
  }

  loadRooms(): void {
    const hotelId = Number(this.route.snapshot.paramMap.get('id'));
    this.hotelService.getAllRooms().subscribe({
      next: (rooms) => {
        this.rooms = rooms.filter(room => room.hotelId === hotelId && room.status === 'DISPONIBLE');
      },
      error: (error) => {
        this.errorHandler.handleError(error, 'Erreur lors du chargement des chambres');
      }
    });
  }



  private extractHotelId(room: Room & { _links?: any }): number {
    const href = room._links?.hotel?.href;
    if (!href) return -1;
    const parts = href.split('/');
    return Number(parts[parts.length - 1]);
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

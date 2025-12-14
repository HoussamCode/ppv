import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ReservationService } from '../../services/reservation.service';
import { HotelService } from '../../services/hotel.service';
import { ErrorHandlerService } from '../../services/error-handler.service';
import { Reservation, ReservationRequest } from '../../models/reservation.model';
import { Room } from '../../models/hotel.model';

@Component({
  selector: 'app-reservation-form',
  templateUrl: './reservation-form.component.html',
  styleUrls: ['./reservation-form.component.scss']
})
export class ReservationFormComponent implements OnInit {
  reservationForm: FormGroup;
  isEditMode = false;
  reservationId: number | null = null;
  loading = false;
  rooms: Room[] = [];
  selectedRoom: Room | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private reservationService: ReservationService,
    private hotelService: HotelService,
    private errorHandler: ErrorHandlerService
  ) {
    this.reservationForm = this.fb.group({
      roomId: ['', [Validators.required]],
      clientName: ['', [Validators.required, Validators.minLength(3)]],
      startDate: ['', [Validators.required]],
      endDate: ['', [Validators.required]],
      reservedRooms: [1, [Validators.required, Validators.min(1)]]
    }, { validators: this.dateRangeValidator });
  }

  ngOnInit(): void {
    const roomId = this.route.snapshot.queryParams['roomId'];
    if (roomId) {
      this.reservationForm.patchValue({ roomId: Number(roomId) });
      this.loadRoom(Number(roomId));
    }

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.reservationId = Number(id);
      this.loadReservation(Number(id));
    }

    this.loadRooms();
  }

  dateRangeValidator(form: FormGroup): { [key: string]: any } | null {
    const startDate = form.get('startDate')?.value;
    const endDate = form.get('endDate')?.value;
    
    if (startDate && endDate && new Date(startDate) >= new Date(endDate)) {
      return { dateRange: true };
    }
    return null;
  }

  loadRooms(): void {
    this.hotelService.getAllRooms().subscribe({
      next: (rooms) => {
        this.rooms = rooms.filter(room => room.status === 'DISPONIBLE');
      },
      error: (error) => {
        this.errorHandler.handleError(error, 'Erreur lors du chargement des chambres');
      }
    });
  }

  loadRoom(id: number): void {
    this.hotelService.getRoomById(id).subscribe({
      next: (room) => {
        this.selectedRoom = room;
      },
      error: (error) => {
        this.errorHandler.handleError(error, 'Erreur lors du chargement de la chambre');
      }
    });
  }

  loadReservation(id: number): void {
    this.loading = true;
    this.reservationService.getReservationById(id).subscribe({
      next: (reservation) => {
        this.reservationForm.patchValue({
          roomId: reservation.roomId,
          clientName: reservation.clientName,
          startDate: reservation.startDate,
          endDate: reservation.endDate,
          reservedRooms: reservation.reservedRooms
        });
        if (reservation.roomId) {
          this.loadRoom(reservation.roomId);
        }
        this.loading = false;
      },
      error: (error) => {
        this.errorHandler.handleError(error, 'Erreur lors du chargement de la réservation');
        this.loading = false;
      }
    });
  }

  onRoomChange(roomId: number): void {
    this.loadRoom(roomId);
  }

  onSubmit(): void {
    if (this.reservationForm.valid) {
      this.loading = true;
      const formValue = this.reservationForm.value;
      const reservationData: ReservationRequest = {
        roomId: formValue.roomId,
        clientName: formValue.clientName,
        startDate: formValue.startDate,
        endDate: formValue.endDate,
        reservedRooms: formValue.reservedRooms
      };

      if (this.isEditMode && this.reservationId) {
        const reservation: Reservation = {
          id: this.reservationId,
          ...reservationData
        };
        this.reservationService.updateReservation(this.reservationId, reservation).subscribe({
          next: () => {
            this.errorHandler.showSuccess('Réservation mise à jour avec succès');
            this.router.navigate(['/reservations']);
          },
          error: (error) => {
            this.errorHandler.handleError(error, 'Erreur lors de la mise à jour');
            this.loading = false;
          }
        });
      } else {
        this.reservationService.createReservation(reservationData).subscribe({
          next: () => {
            this.errorHandler.showSuccess('Réservation créée avec succès');
            this.router.navigate(['/reservations']);
          },
          error: (error) => {
            this.errorHandler.handleError(error, 'Erreur lors de la création');
            this.loading = false;
          }
        });
      }
    }
  }

  cancel(): void {
    this.router.navigate(['/reservations']);
  }
}


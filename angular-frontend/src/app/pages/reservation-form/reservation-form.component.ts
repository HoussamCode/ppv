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
    // 🔹 Initialise le formulaire correctement
    this.reservationForm = this.fb.group({
      roomId: [null, [Validators.required]], // <-- ici, null et non ''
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
      this.onRoomChange(Number(roomId));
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

  onRoomChange(roomId: number): void {
    const room = this.rooms.find(r => r.id === Number(roomId)) || null;
    this.selectedRoom = room;
    this.reservationForm.patchValue({ roomId: room?.id ?? null });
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
        this.onRoomChange(reservation.roomId);
        this.loading = false;
      },
      error: (error) => {
        this.errorHandler.handleError(error, 'Erreur lors du chargement de la réservation');
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (!this.reservationForm.valid) {
      this.errorHandler.handleError(null, 'Formulaire invalide');
      return;
    }

    const formValue = this.reservationForm.value;
    const room = this.rooms.find(r => r.id === Number(formValue.roomId));

    if (!room) {
      this.errorHandler.handleError(null, 'Veuillez sélectionner une chambre');
      return;
    }

    const reservationData: ReservationRequest & { hotelId: number } = {
      roomId: room.id,
      hotelId: room.hotelId!,
      clientName: formValue.clientName,
      startDate: new Date(formValue.startDate).toISOString().split('T')[0],
      endDate: new Date(formValue.endDate).toISOString().split('T')[0],
      reservedRooms: formValue.reservedRooms
    };

    if (this.isEditMode && this.reservationId) {
      const reservation: Reservation = { id: this.reservationId, ...reservationData };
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

  cancel(): void {
    this.router.navigate(['/reservations']);
  }
}

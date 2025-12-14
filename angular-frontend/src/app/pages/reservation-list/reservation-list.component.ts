import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ReservationService } from '../../services/reservation.service';
import { ErrorHandlerService } from '../../services/error-handler.service';
import { Reservation } from '../../models/reservation.model';

@Component({
  selector: 'app-reservation-list',
  templateUrl: './reservation-list.component.html',
  styleUrls: ['./reservation-list.component.scss']
})
export class ReservationListComponent implements OnInit {
  reservations: Reservation[] = [];
  loading = false;

  constructor(
    private reservationService: ReservationService,
    private router: Router,
    private errorHandler: ErrorHandlerService
  ) {}

  ngOnInit(): void {
    this.loadReservations();
  }

  loadReservations(): void {
    this.loading = true;
    this.reservationService.getAllReservations().subscribe({
      next: (reservations) => {
        this.reservations = reservations;
        this.loading = false;
      },
      error: (error) => {
        this.errorHandler.handleError(error, 'Erreur lors du chargement des réservations');
        this.loading = false;
      }
    });
  }

  createReservation(): void {
    this.router.navigate(['/reservations/new']);
  }

  editReservation(id: number): void {
    this.router.navigate(['/reservations/edit', id]);
  }

  deleteReservation(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette réservation ?')) {
      this.reservationService.deleteReservation(id).subscribe({
        next: () => {
          this.errorHandler.showSuccess('Réservation supprimée avec succès');
          this.loadReservations();
        },
        error: (error) => {
          this.errorHandler.handleError(error, 'Erreur lors de la suppression');
        }
      });
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'CONFIRMEE':
        return 'primary';
      case 'EN_ATTENTE':
        return 'accent';
      case 'ANNULEE':
        return 'warn';
      default:
        return '';
    }
  }
}


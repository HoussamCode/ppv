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
  filteredReservations: Reservation[] = [];
  searchTerm: string = '';
  loading = false;
  pageSize = 6;
  currentPage = 0;
  totalPages = 0;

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
        this.filteredReservations = reservations;
        this.updatePagination();
        this.loading = false;
      },
      error: (error) => {
        this.errorHandler.handleError(error, 'Erreur lors du chargement des réservations');
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    if (!this.searchTerm.trim()) {
      this.filteredReservations = this.reservations;
    } else {
      const term = this.searchTerm.toLowerCase();
      this.filteredReservations = this.reservations.filter(r =>
        r.clientName?.toLowerCase().includes(term) ||
        (r.status ?? '').toLowerCase().includes(term)
      );
    }
    this.currentPage = 0;
    this.updatePagination();
  }


  updatePagination(): void {
    this.totalPages = Math.ceil(this.filteredReservations.length / this.pageSize);
  }

  get paginatedReservations(): Reservation[] {
    const start = this.currentPage * this.pageSize;
    return this.filteredReservations.slice(start, start + this.pageSize);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages - 1) this.currentPage++;
  }

  previousPage(): void {
    if (this.currentPage > 0) this.currentPage--;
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
      case 'CONFIRMEE': return 'primary';
      case 'EN_ATTENTE': return 'accent';
      case 'ANNULEE': return 'warn';
      default: return '';
    }
  }
}

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HotelService } from '../../services/hotel.service';
import { ErrorHandlerService } from '../../services/error-handler.service';
import { Hotel } from '../../models/hotel.model';

@Component({
  selector: 'app-hotel-list',
  templateUrl: './hotel-list.component.html',
  styleUrls: ['./hotel-list.component.scss']
})
export class HotelListComponent implements OnInit {
  hotels: Hotel[] = [];
  filteredHotels: Hotel[] = [];
  searchTerm: string = '';
  loading = false;
  pageSize = 6;
  currentPage = 0;
  totalPages = 0;

  constructor(
    private hotelService: HotelService,
    private router: Router,
    private errorHandler: ErrorHandlerService
  ) {}

  ngOnInit(): void {
    this.loadHotels();
  }

  loadHotels(): void {
    this.loading = true;
    this.hotelService.getAllHotels().subscribe({
      next: (hotels) => {
        this.hotels = hotels;
        this.filteredHotels = hotels;
        this.updatePagination();
        this.loading = false;
      },
      error: (error) => {
        this.errorHandler.handleError(error, 'Erreur lors du chargement des hôtels');
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    if (!this.searchTerm.trim()) {
      this.filteredHotels = this.hotels;
    } else {
      const term = this.searchTerm.toLowerCase();
      this.filteredHotels = this.hotels.filter(hotel =>
        hotel.name.toLowerCase().includes(term) ||
        hotel.city.toLowerCase().includes(term) ||
        hotel.address.toLowerCase().includes(term)
      );
    }
    this.currentPage = 0;
    this.updatePagination();
  }

  updatePagination(): void {
    this.totalPages = Math.ceil(this.filteredHotels.length / this.pageSize);
  }

  get paginatedHotels(): Hotel[] {
    const start = this.currentPage * this.pageSize;
    return this.filteredHotels.slice(start, start + this.pageSize);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
    }
  }

  previousPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
    }
  }

  viewHotelDetails(id: number): void {
    this.router.navigate(['/hotels', id]);
  }
}


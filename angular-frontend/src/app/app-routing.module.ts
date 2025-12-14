import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { LoginComponent } from './pages/login/login.component';
import { HotelListComponent } from './pages/hotel-list/hotel-list.component';
import { HotelDetailComponent } from './pages/hotel-detail/hotel-detail.component';
import { ReservationListComponent } from './pages/reservation-list/reservation-list.component';
import { ReservationFormComponent } from './pages/reservation-form/reservation-form.component';
import { LayoutComponent } from './components/layout/layout.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: '/hotels', pathMatch: 'full' },
      { path: 'hotels', component: HotelListComponent, canActivate: [AuthGuard] },
      { path: 'hotels/:id', component: HotelDetailComponent, canActivate: [AuthGuard] },
      { path: 'reservations', component: ReservationListComponent, canActivate: [AuthGuard] },
      { path: 'reservations/new', component: ReservationFormComponent, canActivate: [AuthGuard] },
      { path: 'reservations/edit/:id', component: ReservationFormComponent, canActivate: [AuthGuard] },
      { path: '**', redirectTo: '/hotels' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }


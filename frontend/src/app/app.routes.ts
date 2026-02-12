import { Routes } from '@angular/router';
import { BookingFormComponent } from './components/booking-form/booking-form.component';
import { BoardingListComponent } from './components/boarding-list/boarding-list.component';

export const routes: Routes = [
    { path: '', redirectTo: 'book', pathMatch: 'full' },
    { path: 'book', component: BookingFormComponent },
    { path: 'tracking', component: BoardingListComponent }
];

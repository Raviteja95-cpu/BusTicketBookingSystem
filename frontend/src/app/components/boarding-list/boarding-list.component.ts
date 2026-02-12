import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookingService, BookingResponse } from '../../services/booking.service';

@Component({
    selector: 'app-boarding-list',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="container flix-card">
      <h2 style="color: var(--flix-green)">Boarding Tracking</h2>
      
      <div class="filter-row">
        <label>Date:</label>
        <input type="date" [(ngModel)]="selectedDate" (change)="loadBookings()" class="form-control" style="width: auto; margin-left: 10px;">
      </div>

      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Seq</th>
              <th>Booking ID</th>
              <th>Seats</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let b of bookings" [class.boarded]="b.isBoarded">
              <td>{{ b.boardingSequence }}</td>
              <td>{{ b.bookingId }}</td>
              <td>{{ b.seatNumbers.join(', ') }}</td>
              <td class="actions">
                <a [href]="'tel:' + b.mobileNumber" class="call-btn">
                  📞
                </a>
                <button 
                  (click)="markBoarded(b)" 
                  [disabled]="b.isBoarded"
                  class="flix-btn btn-sm">
                  {{ b.isBoarded ? 'Boarded' : 'Mark Boarded' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div *ngIf="bookings.length === 0" class="empty-state">
        No bookings found for this date.
      </div>
    </div>
  `,
    styles: [`
    .container { max-width: 900px; margin: 40px auto; }
    .filter-row { margin-bottom: 20px; display: flex; align-items: center; }
    .table-container { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; margin-top: 10px; }
    th { text-align: left; background: #f4f4f4; padding: 12px; border-bottom: 2px solid #ddd; }
    td { padding: 12px; border-bottom: 1px solid #eee; }
    .actions { display: flex; gap: 15px; align-items: center; }
    .call-btn { text-decoration: none; font-size: 1.2rem; cursor: pointer; }
    .btn-sm { padding: 6px 12px; font-size: 0.8rem; }
    .boarded { background-color: #f9f9f9; opacity: 0.7; }
    .empty-state { text-align: center; padding: 40px; color: #777; font-style: italic; }
  `]
})
export class BoardingListComponent implements OnInit {
    selectedDate: string = new Date().toISOString().split('T')[0];
    bookings: BookingResponse[] = [];

    constructor(private bookingService: BookingService) { }

    ngOnInit() {
        this.loadBookings();
    }

    loadBookings() {
        this.bookingService.getBoardingList(this.selectedDate).subscribe(res => {
            this.bookings = res;
        });
    }

    markBoarded(booking: BookingResponse) {
        this.bookingService.markAsBoarded(booking.bookingId).subscribe(() => {
            booking.isBoarded = true;
        });
    }
}

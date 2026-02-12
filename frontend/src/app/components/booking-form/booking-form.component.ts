import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookingService } from '../../services/booking.service';
import { SeatMapComponent } from '../seat-map/seat-map.component';

@Component({
    selector: 'app-booking-form',
    standalone: true,
    imports: [CommonModule, FormsModule, SeatMapComponent],
    template: `
    <div class="container flix-card">
      <h2 style="color: var(--flix-green); text-align: center;">Book Your Trip</h2>
      
      <div class="form-grid">
        <div class="form-group">
          <label>Travel Date</label>
          <input type="date" [(ngModel)]="travelDate" class="form-control">
        </div>
        
        <div class="form-group">
          <label>Mobile Number</label>
          <input type="tel" [(ngModel)]="mobileNumber" placeholder="Enter mobile number" class="form-control">
        </div>
      </div>

      <div class="seat-section">
        <h3>Select Seats (Max 6)</h3>
        <app-seat-map 
          [selectedSeats]="selectedSeats" 
          (seatToggle)="onSeatToggle($event)">
        </app-seat-map>
      </div>

      <div class="footer">
        <div class="selection-info">
          Selected: {{ selectedSeats.join(', ') || 'None' }}
        </div>
        <button (click)="submitBooking()" [disabled]="!canBook()" class="flix-btn" style="width: 100%;">
          Confirm Booking
        </button>
      </div>
    </div>

    <!-- Confirmation Modal -->
    <div *ngIf="showModal" class="modal-overlay">
      <div class="modal flix-card">
        <h3 style="color: var(--flix-green)">Booking Confirmed! ✅</h3>
        <div class="modal-content">
          <p><strong>Booking ID:</strong> {{ confirmedBooking.bookingId }}</p>
          <p><strong>Travel Date:</strong> {{ confirmedBooking.travelDate | date }}</p>
          <p><strong>Mobile:</strong> {{ confirmedBooking.mobileNumber }}</p>
          <p><strong>Seats:</strong> {{ confirmedBooking.seatNumbers.join(', ') }}</p>
        </div>
        <button (click)="showModal = false" class="flix-btn" style="width: 100%;">Close</button>
      </div>
    </div>
  `,
    styles: [`
    .container { max-width: 600px; margin: 40px auto; }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
    .form-group label { display: block; margin-bottom: 8px; font-weight: 600; }
    .form-control { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box; }
    h3 { margin-top: 30px; text-align: center; }
    .footer { margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee; }
    .selection-info { margin-bottom: 15px; font-weight: bold; text-align: center; }
    
    .modal-overlay {
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000;
    }
    .modal { width: 90%; max-width: 400px; text-align: center; }
    .modal-content { text-align: left; margin: 20px 0; }
  `]
})
export class BookingFormComponent {
    travelDate: string = new Date().toISOString().split('T')[0];
    mobileNumber: string = '';
    selectedSeats: string[] = [];
    showModal = false;
    confirmedBooking: any = null;

    constructor(private bookingService: BookingService) { }

    onSeatToggle(seatId: string) {
        const index = this.selectedSeats.indexOf(seatId);
        if (index > -1) {
            this.selectedSeats.splice(index, 1);
        } else {
            if (this.selectedSeats.length < 6) {
                this.selectedSeats.push(seatId);
            } else {
                alert('Maximum 6 seats allowed per booking.');
            }
        }
    }

    canBook() {
        return this.travelDate && this.mobileNumber && this.selectedSeats.length > 0;
    }

    submitBooking() {
        const request = {
            travelDate: this.travelDate,
            mobileNumber: this.mobileNumber,
            seatNumbers: this.selectedSeats
        };

        this.bookingService.createBooking(request).subscribe({
            next: (res) => {
                this.confirmedBooking = res;
                this.showModal = true;
                this.selectedSeats = [];
            },
            error: (err) => {
                alert(err.error?.message || 'Error creating booking');
            }
        });
    }
}

import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-seat-map',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="bus-container">
      <div class="front-of-bus">Front / Gate</div>
      <div class="seats-grid">
        <div *ngFor="let row of rows" class="seat-row">
          <div class="seat-group">
            <div *ngFor="let col of ['A', 'B']" 
                 [class.selected]="isSelected(col + row)"
                 [class.booked]="isBooked(col + row)"
                 (click)="toggleSeat(col + row)"
                 class="seat">
              {{ col }}{{ row }}
            </div>
          </div>
          <div class="aisle"></div>
          <div class="seat-group">
            <div *ngFor="let col of ['C', 'D']" 
                 [class.selected]="isSelected(col + row)"
                 [class.booked]="isBooked(col + row)"
                 (click)="toggleSeat(col + row)"
                 class="seat">
              {{ col }}{{ row }}
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .bus-container {
      background: #f8f8f8;
      padding: 20px;
      border-radius: 12px;
      border: 2px solid #ddd;
      max-width: 400px;
      margin: 0 auto;
    }
    .front-of-bus {
      text-align: center;
      padding: 10px;
      background: #73D700;
      color: black;
      font-weight: bold;
      border-radius: 8px 8px 0 0;
      margin-bottom: 20px;
    }
    .seats-grid {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .seat-row {
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .seat-group {
      display: flex;
      gap: 5px;
    }
    .aisle {
      width: 40px;
    }
    .seat {
      width: 35px;
      height: 35px;
      background: white;
      border: 2px solid #73D700;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      cursor: pointer;
      transition: all 0.2s;
    }
    .seat:hover {
      background: #e8f5e9;
    }
    .seat.selected {
      background: #2E2E2E;
      color: white;
      border-color: #2E2E2E;
    }
    .seat.booked {
      background: #ddd;
      border-color: #aaa;
      color: #777;
      cursor: not-allowed;
    }
  `]
})
export class SeatMapComponent {
    @Input() selectedSeats: string[] = [];
    @Input() bookedSeats: string[] = [];
    @Output() seatToggle = new EventEmitter<string>();

    rows = Array.from({ length: 15 }, (_, i) => i + 1);

    toggleSeat(seatId: string) {
        if (this.isBooked(seatId)) return;
        this.seatToggle.emit(seatId);
    }

    isSelected(seatId: string) {
        return this.selectedSeats.includes(seatId);
    }

    isBooked(seatId: string) {
        return this.bookedSeats.includes(seatId);
    }
}

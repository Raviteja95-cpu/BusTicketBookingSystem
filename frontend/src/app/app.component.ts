import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    <header class="navbar">
      <div class="logo">FLIX<span style="color: var(--flix-black)">BUS</span> CONDOCTOR</div>
      <nav class="nav-links">
        <a routerLink="/book" routerLinkActive="active" class="nav-item">Booking</a>
        <a routerLink="/tracking" routerLinkActive="active" class="nav-item">Boarding List</a>
      </nav>
    </header>

    <main class="content">
      <router-outlet></router-outlet>
    </main>

    <footer class="main-footer">
      Bus Ticket Booking System &copy; 2026
    </footer>
  `,
  styles: [`
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: var(--flix-green);
      padding: 10px 40px;
      color: var(--flix-black);
      font-weight: 900;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .logo {
      font-size: 1.5rem;
      letter-spacing: -1px;
    }
    .nav-links {
      display: flex;
      gap: 20px;
    }
    .nav-item {
      text-decoration: none;
      color: var(--flix-black);
      padding: 8px 12px;
      border-radius: 4px;
      transition: background 0.2s;
    }
    .nav-item:hover {
      background: rgba(0,0,0,0.05);
    }
    .nav-item.active {
      background: var(--flix-black);
      color: var(--flix-green);
    }
    .content {
      padding: 20px;
      min-height: calc(100vh - 120px);
    }
    .main-footer {
      text-align: center;
      padding: 20px;
      font-size: 0.8rem;
      color: var(--flix-gray-dark);
    }
  `]
})
export class AppComponent {
  title = 'frontend';
}

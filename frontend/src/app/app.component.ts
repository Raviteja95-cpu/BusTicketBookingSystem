import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';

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
        
        <button *ngIf="!auth.isLoggedIn" (click)="login()" class="auth-btn">Login</button>
        <button *ngIf="auth.isLoggedIn" (click)="logout()" class="auth-btn">Logout</button>
      </nav>
    </header>

    <main class="content">
      <div *ngIf="!auth.isLoggedIn" class="login-overlay">
        <div class="login-card">
          <h2>Protected Access</h2>
          <p>Please log in to manage bookings.</p>
          <button (click)="login()" class="primary-btn">Login as Admin</button>
        </div>
      </div>
      <router-outlet *ngIf="auth.isLoggedIn"></router-outlet>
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
      align-items: center;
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
    .auth-btn {
      background: var(--flix-black);
      color: var(--flix-green);
      border: none;
      padding: 8px 16px;
      border-radius: 4px;
      cursor: pointer;
      font-weight: bold;
    }
    .content {
      padding: 20px;
      min-height: calc(100vh - 120px);
      position: relative;
    }
    .login-overlay {
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      background: rgba(255,255,255,0.9);
      z-index: 10;
    }
    .login-card {
      background: white;
      padding: 40px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      text-align: center;
    }
    .primary-btn {
      background: var(--flix-green);
      color: var(--flix-black);
      border: none;
      padding: 12px 24px;
      border-radius: 4px;
      cursor: pointer;
      font-weight: bold;
      font-size: 1.1rem;
      margin-top: 20px;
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
  auth = inject(AuthService);

  login() {
    this.auth.login('admin', 'admin123').subscribe();
  }

  logout() {
    this.auth.logout();
  }
}

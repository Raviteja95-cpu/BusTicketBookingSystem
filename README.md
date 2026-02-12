# Bus Ticket Booking System

A production-level Bus Ticket Booking System for a Bus Conductor, built with a .NET Core Backend and Angular Frontend.

## 🚀 Key Features
- **Seat Mapping**: 2x2 seating arrangement with 15 rows.
- **Booking Constraints**: Enforces a maximum of 6 seats per mobile number per day.
- **FlixBus Style UI**: Premium aesthetics using FlixBus's signature green and dark theme.
- **Boarding Tracking**: List of bookings with a call feature and boarding status tracking.
- **Optimal Boarding Algorithm**: Minimizes total boarding time by prioritizing passengers based on seat depth (farthest seats board first to prevent aisle blockage).

## 🛠️ Technology Stack
- **Backend**: .NET Core Web API (NET 10.0)
- **Database**: MySQL (using `root/root` as configured)
- **Frontend**: Angular 17
- **ORM**: Entity Framework Core with Pomelo MySQL

## 📋 Setup Instructions

### Prerequisites
- .NET 10.0 SDK
- Node.js v18.17.0+
- MySQL Server (Localhost)

### Backend Setup
1. Open a terminal in the `backend` folder.
2. Ensure your MySQL server is running.
3. Database and tables will be automatically created on the first run via `EnsureCreated()`.
4. Update `appsettings.json` if your password differs from `root`.
5. Run the backend:
   ```bash
   dotnet run
   ```

### Frontend Setup
1. Open a terminal in the `frontend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm start
   ```
4. Access the app at [http://localhost:4200](http://localhost:4200).

## 🧩 Boarding Optimization Algorithm
The system uses a **Greedy Depth-First** approach for boarding:
- Passengers are sorted by their **maximum row number** in descending order.
- This ensures passengers at the back of the bus board first.
- Since a passenger takes 60 seconds to settle and blocks the aisle, boarding from back-to-front minimizes the "stalling" time for subsequent passengers, leading to the overall minimum boarding time.

---
Developed as a technical assessment for the Full Stack Developer position.

# Bus Ticket Booking System

A production-level Bus Ticket Booking System for a Bus Conductor, built with a .NET Core Backend and Angular Frontend.

## 🚀 Key Features
- **Seat Mapping**: 2x2 seating arrangement with 15 rows.
- **Booking Constraints**: Enforces a maximum of 6 seats per mobile number per day.
- **FlixBus Style UI**: Premium aesthetics using FlixBus's signature green and dark theme.
- **Boarding Tracking**: List of bookings with a call feature and boarding status tracking.
- **Optimal Boarding Algorithm**: Minimizes total boarding time by prioritizing passengers based on seat depth (farthest seats board first to prevent aisle blockage).

## 🛠️ Technology Stack
- **Backend**: .NET 10.0 Web API
- **Security**: JWT Bearer Authentication
- **Database**: Entity Framework Core (In-Memory for easy testing)
- **Frontend**: Angular 17

## 📋 Run Instructions

### 1. Start the Backend
1. Open a terminal in the `backend` folder.
2. Run the command:
   ```bash
   dotnet run
   ```
3. The API will be available at [http://localhost:5253](http://localhost:5253).
4. You can explore the API via Swagger at [http://localhost:5253/swagger](http://localhost:5253/swagger).

### 2. Start the Frontend
1. Open a terminal in the `frontend` folder.
2. Ensure dependencies are installed:
   ```bash
   npm install
   ```
3. Run the command:
   ```bash
   npm start
   ```
4. Access the application at [http://localhost:4200](http://localhost:4200).

### 3. Log In & Use
1. The system is **Secured**. When you open the frontend, you will see a "Protected Access" screen.
2. Click **"Login as Admin"**.
   - This uses test credentials (`admin` / `admin123`) to get a JWT token.
   - The token is automatically attached to all subsequent requests.
3. You can now book seats and manage the boarding list!

## 🧩 Boarding Optimization Algorithm
The system uses a **Greedy Depth-First** approach for boarding:
- Passengers are sorted by their **maximum row number** in descending order.
- This ensures passengers at the back of the bus board first.
- Since a passenger takes 60 seconds to settle and blocks the aisle, boarding from back-to-front minimizes the "stalling" time for subsequent passengers, leading to the overall minimum boarding time.

---
Developed as a technical assessment for the Full Stack Developer position.

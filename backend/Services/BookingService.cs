using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using BusBookingApi.Data;
using BusBookingApi.DTOs;
using BusBookingApi.Models;
using Microsoft.EntityFrameworkCore;

namespace BusBookingApi.Services
{
    public interface IBookingService
    {
        Task<Booking> CreateBookingAsync(CreateBookingRequest request);
        Task<List<BookingResponse>> GetBoardingListAsync(DateTime date);
        Task<bool> MarkAsBoardedAsync(string bookingId);
    }

    public class BookingService : IBookingService
    {
        private readonly BusBookingContext _context;

        public BookingService(BusBookingContext context)
        {
            _context = context;
        }

        public async Task<Booking> CreateBookingAsync(CreateBookingRequest request)
        {
            // 1. Constraint: Max 6 seats per mobile per day
            var existingSeatsCount = await _context.Bookings
                .Where(b => b.MobileNumber == request.MobileNumber && b.TravelDate.Date == request.TravelDate.Date)
                .SelectMany(b => b.SeatNumbers)
                .CountAsync();

            if (existingSeatsCount + request.SeatNumbers.Count > 6)
            {
                throw new InvalidOperationException("Maximum 6 seats can be booked per mobile number per day.");
            }

            // 2. Check overlap (already booked seats)
            var bookedSeats = await _context.Bookings
                .Where(b => b.TravelDate.Date == request.TravelDate.Date)
                .SelectMany(b => b.SeatNumbers)
                .ToListAsync();

            if (request.SeatNumbers.Any(s => bookedSeats.Contains(s)))
            {
                throw new InvalidOperationException("One or more selected seats are already booked.");
            }

            var booking = new Booking
            {
                TravelDate = request.TravelDate.Date,
                MobileNumber = request.MobileNumber,
                SeatNumbers = request.SeatNumbers
            };

            _context.Bookings.Add(booking);
            await _context.SaveChangesAsync();

            return booking;
        }

        public async Task<List<BookingResponse>> GetBoardingListAsync(DateTime date)
        {
            var bookings = await _context.Bookings
                .Where(b => b.TravelDate.Date == date.Date)
                .ToListAsync();

            // Optimal Boarding Algorithm: Minimize blocking
            // Logic: Farthest seats (higher row numbers) board first.
            // Sort by: Max Row Number in descending order.
            
            var sortedBookings = bookings
                .Select(b => new 
                { 
                    Booking = b, 
                    MaxRow = b.SeatNumbers.Select(ExtractRowNumber).Max() 
                })
                .OrderByDescending(x => x.MaxRow)
                .ToList();

            return sortedBookings.Select((x, index) => new BookingResponse
            {
                BookingId = x.Booking.BookingId,
                TravelDate = x.Booking.TravelDate,
                MobileNumber = x.Booking.MobileNumber,
                SeatNumbers = x.Booking.SeatNumbers,
                IsBoarded = x.Booking.IsBoarded,
                BoardingSequence = index + 1
            }).ToList();
        }

        public async Task<bool> MarkAsBoardedAsync(string bookingId)
        {
            var booking = await _context.Bookings.FindAsync(bookingId);
            if (booking == null) return false;

            booking.IsBoarded = true;
            await _context.SaveChangesAsync();
            return true;
        }

        private int ExtractRowNumber(string seat)
        {
            // Regex to extract digits from seat string (e.g., "A15" -> 15, "B1" -> 1)
            var match = Regex.Match(seat, @"\d+");
            if (match.Success && int.TryParse(match.Value, out int row))
            {
                return row;
            }
            return 0;
        }
    }
}

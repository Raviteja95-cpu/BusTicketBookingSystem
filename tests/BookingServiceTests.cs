using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using BusBookingApi.Data;
using BusBookingApi.DTOs;
using BusBookingApi.Models;
using BusBookingApi.Services;
using Microsoft.EntityFrameworkCore;
using Xunit;

namespace BusBookingApi.Tests
{
    public class BookingServiceTests
    {
        private BusBookingContext GetContext()
        {
            var options = new DbContextOptionsBuilder<BusBookingContext>()
                .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
                .Options;
            return new BusBookingContext(options);
        }

        [Fact]
        public async Task CreateBooking_ShouldThrowException_WhenMoreThan6SeatsBookedPerDay()
        {
            var context = GetContext();
            var service = new BookingService(context);
            var mobile = "9999912345";
            var date = DateTime.Today;

            context.Bookings.Add(new Booking { MobileNumber = mobile, TravelDate = date, SeatNumbers = new List<string> { "A1", "A2", "A3", "A4", "A5" } });
            await context.SaveChangesAsync();

            var request = new CreateBookingRequest
            {
                MobileNumber = mobile,
                TravelDate = date,
                SeatNumbers = new List<string> { "A6", "A7" }
            };

            await Assert.ThrowsAsync<InvalidOperationException>(() => service.CreateBookingAsync(request));
        }

        [Fact]
        public async Task GetBoardingList_ShouldBeSortedFromBackToFront()
        {
            var context = GetContext();
            var service = new BookingService(context);
            var date = DateTime.Today;

            var b1 = new Booking { TravelDate = date, MobileNumber = "1", SeatNumbers = new List<string> { "A1" } };   // Row 1
            var b2 = new Booking { TravelDate = date, MobileNumber = "2", SeatNumbers = new List<string> { "A15" } };  // Row 15
            var b3 = new Booking { TravelDate = date, MobileNumber = "3", SeatNumbers = new List<string> { "A7" } };   // Row 7
            
            context.Bookings.AddRange(b1, b2, b3);
            await context.SaveChangesAsync();

            var list = await service.GetBoardingListAsync(date);

            // Row 15 should be first, then 7, then 1
            Assert.Equal(b2.BookingId, list[0].BookingId);
            Assert.Equal(b3.BookingId, list[1].BookingId);
            Assert.Equal(b1.BookingId, list[2].BookingId);
        }

        [Fact]
        public async Task CreateBooking_ShouldThrowException_WhenSeatAlreadyBooked()
        {
            var context = GetContext();
            var service = new BookingService(context);
            var date = DateTime.Today;

            context.Bookings.Add(new Booking { TravelDate = date, MobileNumber = "1", SeatNumbers = new List<string> { "A1" } });
            await context.SaveChangesAsync();

            var request = new CreateBookingRequest
            {
                MobileNumber = "2",
                TravelDate = date,
                SeatNumbers = new List<string> { "A1" }
            };

            await Assert.ThrowsAsync<InvalidOperationException>(() => service.CreateBookingAsync(request));
        }
    }
}

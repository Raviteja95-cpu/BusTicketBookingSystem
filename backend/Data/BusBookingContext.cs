using Microsoft.EntityFrameworkCore;
using BusBookingApi.Models;
using System.Linq;
using System;

namespace BusBookingApi.Data
{
    public class BusBookingContext : DbContext
    {
        public BusBookingContext(DbContextOptions<BusBookingContext> options) : base(options) { }

        public DbSet<Booking> Bookings { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Booking>()
                .Property(b => b.SeatNumbers)
                .HasConversion(
                    v => string.Join(',', v),
                    v => v.Split(new[] { ',' }, StringSplitOptions.RemoveEmptyEntries).ToList()
                );
        }
    }
}

using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace BusBookingApi.Models
{
    public class Booking
    {
        [Key]
        public string BookingId { get; set; } = Guid.NewGuid().ToString().Substring(0, 8).ToUpper();
        
        [Required]
        public DateTime TravelDate { get; set; }
        
        [Required]
        [Phone]
        public string MobileNumber { get; set; }
        
        [Required]
        public List<string> SeatNumbers { get; set; } = new List<string>();

        public bool IsBoarded { get; set; } = false;
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}

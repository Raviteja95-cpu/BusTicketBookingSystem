using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace BusBookingApi.DTOs
{
    public class CreateBookingRequest
    {
        [Required]
        public DateTime TravelDate { get; set; }

        [Required]
        [Phone]
        public string MobileNumber { get; set; }

        [Required]
        [MinLength(1)]
        [MaxLength(6)]
        public List<string> SeatNumbers { get; set; }
    }

    public class BookingResponse
    {
        public string BookingId { get; set; }
        public DateTime TravelDate { get; set; }
        public string MobileNumber { get; set; }
        public List<string> SeatNumbers { get; set; }
        public bool IsBoarded { get; set; }
        public int BoardingSequence { get; set; }
    }
}

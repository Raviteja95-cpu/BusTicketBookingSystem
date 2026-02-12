using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using BusBookingApi.DTOs;
using BusBookingApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace BusBookingApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Microsoft.AspNetCore.Authorization.Authorize]
    public class BookingController : ControllerBase
    {
        private readonly IBookingService _bookingService;

        public BookingController(IBookingService bookingService)
        {
            _bookingService = bookingService;
        }

        [HttpPost]
        public async Task<IActionResult> CreateBooking([FromBody] CreateBookingRequest request)
        {
            try
            {
                var booking = await _bookingService.CreateBookingAsync(request);
                return Ok(booking);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception)
            {
                return StatusCode(500, "An error occurred while creating the booking.");
            }
        }

        [HttpGet]
        public async Task<IActionResult> GetBoardingList([FromQuery] DateTime date)
        {
            var list = await _bookingService.GetBoardingListAsync(date);
            return Ok(list);
        }

        [HttpPost("{id}/board")]
        public async Task<IActionResult> MarkAsBoarded(string id)
        {
            var success = await _bookingService.MarkAsBoardedAsync(id);
            if (!success) return NotFound();
            return Ok();
        }
    }
}

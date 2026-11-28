using Microsoft.AspNetCore.Mvc;
using HotelBackend.Models;

namespace HotelBackend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HotelsController : ControllerBase
{
    // จำลองข้อมูลใน Database
    private static readonly List<Hotel> _hotels = new()
    {
        new Hotel { Id = 1, Name = "Agoda Grand Bangkok", City = "Bangkok", PricePerNight = 2500, Rating = 9.2, AvailableRooms = 5 },
        new Hotel { Id = 2, Name = "Chiang Mai Riverside", City = "Chiang Mai", PricePerNight = 1800, Rating = 8.8, AvailableRooms = 2 },
        new Hotel { Id = 3, Name = "Phuket Beachfront Resort", City = "Phuket", PricePerNight = 4200, Rating = 9.5, AvailableRooms = 0 }
    };

    [HttpGet]
    public ActionResult<IEnumerable<Hotel>> GetHotels([FromQuery] string? city)
    {
        if (string.IsNullOrWhiteSpace(city))
            return Ok(_hotels);

        var filtered = _hotels.Where(h => h.City.Contains(city, StringComparison.OrdinalIgnoreCase));
        return Ok(filtered);
    }

    [HttpPost("{id}/book")]
    public IActionResult BookHotel(int id)
    {
        var hotel = _hotels.FirstOrDefault(h => h.Id == id);
        if (hotel == null) return NotFound(new { message = "ไม่พบโรงแรม" });
        if (hotel.AvailableRooms <= 0) return BadRequest(new { message = "ห้องพักเต็มแล้ว" });

        hotel.AvailableRooms--;
        return Ok(new { message = "จองสำเร็จ!", remainingRooms = hotel.AvailableRooms });
    }
}
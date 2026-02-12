using BusBookingApi.Data;
using BusBookingApi.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();

// Note: Swagger (Swashbuckle) removed due to runtime incompatibilities with
// the project's OpenAPI assemblies on this target framework. The app will
// serve the static frontend from `wwwroot` when deployed.

// Configure CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        builder => builder.AllowAnyOrigin()
                          .AllowAnyMethod()
                          .AllowAnyHeader());
});

// Configure EF Core with an in-memory database for local/test runs so the
// backend can run without a MySQL server or mismatched provider versions.
// In production, replace this with the MySQL provider and a real connection string.
builder.Services.AddDbContext<BusBookingContext>(options =>
    options.UseInMemoryDatabase("BusBookingDb"));

// Register Services
builder.Services.AddScoped<IBookingService, BookingService>();

var app = builder.Build();

app.UseMiddleware<BusBookingApi.Middleware.ExceptionMiddleware>();

app.UseCors("AllowAll");
app.UseAuthorization();
app.MapControllers();

// Serve the built frontend static files (if present)
app.UseDefaultFiles();
app.UseStaticFiles();

// If no API route matches, serve the SPA's index. The frontend build
// files are packaged under `wwwroot/browser` (see frontend build output),
// so fall back to that path.
app.MapFallbackToFile("browser/index.html");

// Ensure Database is created (disabled while DB provider compatibility is resolved)
// using (var scope = app.Services.CreateScope())
// {
//     var db = scope.ServiceProvider.GetRequiredService<BusBookingContext>();
//     db.Database.EnsureCreated();
// }

app.Run();

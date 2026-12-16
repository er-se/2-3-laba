
using Microsoft.EntityFrameworkCore;
using MovieApi.Data;
using Serilog;
using Serilog.Events;

// Настройка Serilog
Log.Logger = new LoggerConfiguration()
    .MinimumLevel.Information()
    .MinimumLevel.Override("Microsoft.AspNetCore", LogEventLevel.Warning)
    .MinimumLevel.Override("Microsoft.EntityFrameworkCore", LogEventLevel.Warning)
    .Enrich.FromLogContext()
    .WriteTo.Console()
    .WriteTo.File(
        "logs/movieapi-.log",
        rollingInterval: RollingInterval.Day,
        retainedFileCountLimit: 14,
        outputTemplate: "{Timestamp:yyyy-MM-dd HH:mm:ss.fff} [{Level:u3}] {Message:lj}{NewLine}{Exception}"
    )
    .CreateLogger();

try
{
    Log.Information("Запуск приложения MovieApi");

    var builder = WebApplication.CreateBuilder(args);

    // Подключение Serilog к ASP.NET Core
    builder.Host.UseSerilog();

    // Подключение базы данных SQLite
    builder.Services.AddDbContext<MovieContext>(options =>
        options.UseSqlite(
            builder.Configuration.GetConnectionString("DefaultConnection")
        )
    );

    // Регистрация контроллеров и Swagger
    builder.Services.AddControllers();
    builder.Services.AddEndpointsApiExplorer();
    builder.Services.AddSwaggerGen();

    // Настройка CORS для Angular
    builder.Services.AddCors(options =>
    {
        options.AddPolicy("AllowAngular", policy =>
        {
            policy.WithOrigins("http://localhost:4200")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
    });

    var app = builder.Build();

    // Логирование HTTP-запросов
    app.UseSerilogRequestLogging();

    if (app.Environment.IsDevelopment())
    {
        app.UseSwagger();
        app.UseSwaggerUI();
    }

    // Отключение HTTPS-перенаправления внутри Docker
    if (Environment.GetEnvironmentVariable("DOTNET_RUNNING_IN_CONTAINER") != "true")
    {
        app.UseHttpsRedirection();
    }

    app.UseCors("AllowAngular");

    app.UseAuthorization();

    app.MapControllers();

    Log.Information("MovieApi успешно запущен");

    app.Run();
}
catch (Exception ex)
{
    Log.Fatal(ex, "Приложение MovieApi завершило работу с критической ошибкой");
}
finally
{
    Log.CloseAndFlush();
}

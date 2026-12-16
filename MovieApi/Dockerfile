
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

# Копирование проекта и восстановление зависимостей
COPY ["MovieApi.csproj", "./"]
RUN dotnet restore "MovieApi.csproj"

# Копирование исходного кода
COPY . .

# Публикация приложения
RUN dotnet publish "MovieApi.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Финальный образ
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app

# Копирование опубликованного приложения
COPY --from=build /app/publish .

# Создание каталогов для базы данных и логов
RUN mkdir -p /app/logs /app/data

# Копирование существующей базы SQLite
COPY --from=build /src/movies.db /app/data/movies.db

# Настройки ASP.NET Core
ENV ASPNETCORE_HTTP_PORTS=8080
ENV ConnectionStrings__DefaultConnection="Data Source=/app/data/movies.db"

# Порт backend
EXPOSE 8080

ENTRYPOINT ["dotnet", "MovieApi.dll"]

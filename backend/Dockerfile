FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base
WORKDIR /app
EXPOSE 5253

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY ["backend/BusBookingApi.csproj", "backend/"]
RUN dotnet restore "backend/BusBookingApi.csproj"
COPY . .
WORKDIR "/src/backend"
RUN dotnet publish "BusBookingApi.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=build /app/publish ./
ENTRYPOINT ["dotnet", "BusBookingApi.dll"]

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base
WORKDIR /app
ENV ASPNETCORE_HTTP_PORTS=8080
EXPOSE 8080

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY ["ZenTask.API.csproj", "./"]
RUN dotnet restore "./ZenTask.API.csproj"
COPY . .
RUN dotnet build "./ZenTask.API.csproj" -c Release -o /app/build --no-restore

FROM build AS publish
RUN dotnet publish "./ZenTask.API.csproj" -c Release -o /app/publish --no-restore /p:UseAppHost=false

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
USER $APP_UID
ENTRYPOINT ["dotnet", "ZenTask.API.dll"]

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base
WORKDIR /app
ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080
USER $APP_UID

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY ["backend/ZenTask.API/ZenTask.API.csproj", "backend/ZenTask.API/"]
RUN dotnet restore "backend/ZenTask.API/ZenTask.API.csproj"
COPY backend/ZenTask.API/ backend/ZenTask.API/
WORKDIR /src/backend/ZenTask.API
RUN dotnet build "ZenTask.API.csproj" -c Release -o /app/build --no-restore

FROM build AS publish
RUN dotnet publish "ZenTask.API.csproj" -c Release -o /app/publish --no-restore /p:UseAppHost=false

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "ZenTask.API.dll"]

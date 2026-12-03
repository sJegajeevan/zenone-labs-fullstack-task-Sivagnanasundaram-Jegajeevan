using Microsoft.EntityFrameworkCore;
using ZenTask.API.Data;
using ZenTask.API.DTOs;
using ZenTask.API.Models;

namespace ZenTask.API.Services;

public sealed class AdminDashboardService(ApplicationDbContext context)
    : IAdminDashboardService
{
    public async Task<AdminDashboardSummaryResponse> GetSummaryAsync(
        CancellationToken cancellationToken)
    {
        var totalUsers = await context.Users
            .CountAsync(cancellationToken);
        var totalTasks = await context.Tasks
            .CountAsync(cancellationToken);
        var statusCounts = await context.Tasks
            .AsNoTracking()
            .GroupBy(task => task.Status)
            .Select(group => new { Status = group.Key, Count = group.Count() })
            .ToDictionaryAsync(
                group => group.Status,
                group => group.Count,
                cancellationToken);
        var recentTaskRows = await context.Tasks
            .AsNoTracking()
            .OrderByDescending(task => task.Id)
            .Take(5)
            .Select(task => new
            {
                task.Id,
                task.Title,
                task.Status,
                task.DueDate,
                task.UserId,
                OwnerName = task.User!.FullName
            })
            .ToListAsync(cancellationToken);
        var recentTasks = recentTaskRows
            .Select(task => new AdminRecentTaskResponse(
                task.Id,
                task.Title,
                task.Status,
                task.DueDate.HasValue
                    ? new DateTimeOffset(
                        DateTime.SpecifyKind(task.DueDate.Value, DateTimeKind.Utc))
                    : null,
                task.UserId,
                task.OwnerName))
            .ToList();

        return new AdminDashboardSummaryResponse(
            totalUsers,
            totalTasks,
            statusCounts.GetValueOrDefault("To Do"),
            statusCounts.GetValueOrDefault("In Progress"),
            statusCounts.GetValueOrDefault("Completed"),
            recentTasks);
    }

    public async Task<AdminUserListResponse> GetUsersAsync(
        int pageNumber,
        int pageSize,
        string? searchTerm,
        CancellationToken cancellationToken)
    {
        var users = context.Users
            .AsNoTracking()
            .Where(user => user.Role == UserRoles.User);
        var totalUsers = await users.CountAsync(cancellationToken);

        var normalizedSearch = searchTerm?.Trim().ToLowerInvariant();
        if (!string.IsNullOrEmpty(normalizedSearch))
        {
            users = users.Where(user =>
                user.FullName.ToLower().Contains(normalizedSearch) ||
                user.Email.ToLower().Contains(normalizedSearch));
        }

        var totalCount = await users.CountAsync(cancellationToken);
        var totalPages = (int)Math.Ceiling(totalCount / (double)pageSize);
        var currentPage = totalPages == 0 ? 1 : Math.Min(pageNumber, totalPages);
        var items = await users
            .OrderBy(user => user.FullName)
            .ThenBy(user => user.Id)
            .Skip((currentPage - 1) * pageSize)
            .Take(pageSize)
            .Select(user => new AdminUserResponse(
                user.FullName,
                user.Email,
                context.Tasks.Count(task => task.UserId == user.Id)))
            .ToListAsync(cancellationToken);

        return new AdminUserListResponse(
            totalUsers,
            items,
            currentPage,
            pageSize,
            totalCount,
            totalPages);
    }
}

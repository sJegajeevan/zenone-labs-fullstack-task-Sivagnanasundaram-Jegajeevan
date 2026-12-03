using Microsoft.EntityFrameworkCore;
using ZenTask.API.Data;
using ZenTask.API.DTOs;
using ZenTask.API.Models;

namespace ZenTask.API.Services;

public sealed class TaskService(ApplicationDbContext context) : ITaskService
{
    public async Task<TaskPageResponse> GetPageAsync(
        int? userId,
        int pageNumber,
        int pageSize,
        string? status,
        string? searchTerm,
        CancellationToken cancellationToken)
    {
        var userTasks = context.Tasks
            .AsNoTracking()
            .Where(task => userId == null || task.UserId == userId);

        if (!string.IsNullOrWhiteSpace(status))
        {
            userTasks = userTasks.Where(task => task.Status == status.Trim());
        }

        var normalizedSearch = searchTerm?.Trim().ToLowerInvariant();
        if (!string.IsNullOrEmpty(normalizedSearch))
        {
            userTasks = userTasks.Where(
                task => task.Title.ToLower().Contains(normalizedSearch));
        }

        var totalCount = await userTasks.CountAsync(cancellationToken);
        var statusCounts = await userTasks
            .GroupBy(task => task.Status)
            .Select(group => new { group.Key, Count = group.Count() })
            .ToDictionaryAsync(
                group => group.Key,
                group => group.Count,
                cancellationToken);

        var totalPages = (int)Math.Ceiling(totalCount / (double)pageSize);
        var currentPage = totalPages == 0 ? 1 : Math.Min(pageNumber, totalPages);
        var tasks = await userTasks
            .OrderByDescending(task => task.Id)
            .Skip((currentPage - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync(cancellationToken);

        return new TaskPageResponse(
            tasks.Select(ToResponse).ToList(),
            currentPage,
            pageSize,
            totalCount,
            totalPages,
            statusCounts);
    }

    public async Task<TaskResponse?> GetByIdAsync(
        int? userId,
        int id,
        CancellationToken cancellationToken)
    {
        var task = await context.Tasks
            .AsNoTracking()
            .SingleOrDefaultAsync(
                task => task.Id == id &&
                    (userId == null || task.UserId == userId),
                cancellationToken);

        return task is null ? null : ToResponse(task);
    }

    public async Task<TaskResponse> CreateAsync(
        int userId,
        CreateTaskRequest request,
        CancellationToken cancellationToken)
    {
        var task = new TaskItem
        {
            UserId = userId,
            Title = request.Title.Trim(),
            Description = request.Description,
            Status = request.Status,
            DueDate = request.DueDate?.UtcDateTime
        };

        context.Tasks.Add(task);
        await context.SaveChangesAsync(cancellationToken);

        return ToResponse(task);
    }

    public async Task<TaskResponse?> UpdateAsync(
        int? userId,
        int id,
        UpdateTaskRequest request,
        CancellationToken cancellationToken)
    {
        var task = await context.Tasks.SingleOrDefaultAsync(
            task => task.Id == id &&
                (userId == null || task.UserId == userId),
            cancellationToken);

        if (task is null)
        {
            return null;
        }

        task.Title = request.Title.Trim();
        task.Description = request.Description;
        task.Status = request.Status;
        task.DueDate = request.DueDate?.UtcDateTime;

        await context.SaveChangesAsync(cancellationToken);

        return ToResponse(task);
    }

    public async Task<bool> DeleteAsync(
        int? userId,
        int id,
        CancellationToken cancellationToken)
    {
        var task = await context.Tasks.SingleOrDefaultAsync(
            task => task.Id == id &&
                (userId == null || task.UserId == userId),
            cancellationToken);

        if (task is null)
        {
            return false;
        }

        context.Tasks.Remove(task);
        await context.SaveChangesAsync(cancellationToken);
        return true;
    }

    private static TaskResponse ToResponse(TaskItem task)
    {
        DateTimeOffset? dueDate = task.DueDate is null
            ? null
            : new DateTimeOffset(
                DateTime.SpecifyKind(task.DueDate.Value, DateTimeKind.Utc));

        return new TaskResponse(
            task.Id,
            task.UserId,
            task.Title,
            task.Description,
            task.Status,
            dueDate);
    }
}

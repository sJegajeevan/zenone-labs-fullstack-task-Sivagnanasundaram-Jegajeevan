using Microsoft.EntityFrameworkCore;
using ZenTask.API.Data;
using ZenTask.API.DTOs;
using ZenTask.API.Models;

namespace ZenTask.API.Services;

public sealed class TaskService(ApplicationDbContext context) : ITaskService
{
    public async Task<IReadOnlyList<TaskResponse>> GetAllAsync(
        int userId,
        CancellationToken cancellationToken)
    {
        var tasks = await context.Tasks
            .AsNoTracking()
            .Where(task => task.UserId == userId)
            .ToListAsync(cancellationToken);

        return tasks.Select(ToResponse).ToList();
    }

    public async Task<TaskResponse?> GetByIdAsync(
        int userId,
        int id,
        CancellationToken cancellationToken)
    {
        var task = await context.Tasks
            .AsNoTracking()
            .SingleOrDefaultAsync(
                task => task.Id == id && task.UserId == userId,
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
        int userId,
        int id,
        UpdateTaskRequest request,
        CancellationToken cancellationToken)
    {
        var task = await context.Tasks.SingleOrDefaultAsync(
            task => task.Id == id && task.UserId == userId,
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
        int userId,
        int id,
        CancellationToken cancellationToken)
    {
        var task = await context.Tasks.SingleOrDefaultAsync(
            task => task.Id == id && task.UserId == userId,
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
            task.Title,
            task.Description,
            task.Status,
            dueDate);
    }
}

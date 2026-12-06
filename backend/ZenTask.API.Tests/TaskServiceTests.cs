using Microsoft.EntityFrameworkCore;
using ZenTask.API.Data;
using ZenTask.API.DTOs;
using ZenTask.API.Models;
using ZenTask.API.Services;

namespace ZenTask.API.Tests;

public sealed class TaskServiceTests
{
    [Fact]
    public async Task CreateAsync_TrimsTitleAndStoresTaskForUserInUtc()
    {
        await using var context = CreateContext();
        var service = new TaskService(context);
        var dueDate = new DateTimeOffset(2030, 7, 8, 12, 30, 0, TimeSpan.FromHours(5.5));

        var result = await service.CreateAsync(
            7,
            new CreateTaskRequest
            {
                Title = "  Write tests  ",
                Description = "Coverage for task creation.",
                Status = "In Progress",
                DueDate = dueDate
            },
            CancellationToken.None);

        Assert.Equal(7, result.UserId);
        Assert.Equal("Write tests", result.Title);
        Assert.Equal("In Progress", result.Status);
        Assert.Equal(dueDate.ToUniversalTime(), result.DueDate);

        var savedTask = await context.Tasks.SingleAsync();
        Assert.Equal(7, savedTask.UserId);
        Assert.Equal(dueDate.UtcDateTime, savedTask.DueDate);
    }

    [Fact]
    public async Task UpdateAsync_UpdatesTaskAndConvertsDueDateToUtc()
    {
        await using var context = CreateContext();
        var task = new TaskItem
        {
            UserId = 7,
            Title = "Old title",
            Description = "Old description",
            Status = "To Do"
        };
        context.Tasks.Add(task);
        await context.SaveChangesAsync();

        var dueDate = new DateTimeOffset(2031, 3, 4, 9, 15, 0, TimeSpan.FromHours(-4));
        var result = await new TaskService(context).UpdateAsync(
            7,
            task.Id,
            new UpdateTaskRequest
            {
                Title = "  Updated title  ",
                Description = "Updated description",
                Status = "Completed",
                DueDate = dueDate
            },
            CancellationToken.None);

        Assert.NotNull(result);
        Assert.Equal("Updated title", result.Title);
        Assert.Equal("Updated description", result.Description);
        Assert.Equal("Completed", result.Status);
        Assert.Equal(dueDate.ToUniversalTime(), result.DueDate);
        Assert.Equal(dueDate.UtcDateTime, task.DueDate);
    }

    [Fact]
    public async Task UpdateAsync_DoesNotUpdateAnotherUsersTask()
    {
        await using var context = CreateContext();
        var task = new TaskItem { UserId = 7, Title = "Keep this", Status = "To Do" };
        context.Tasks.Add(task);
        await context.SaveChangesAsync();

        var result = await new TaskService(context).UpdateAsync(
            12,
            task.Id,
            new UpdateTaskRequest
            {
                Title = "Unauthorized update",
                Status = "Completed"
            },
            CancellationToken.None);

        Assert.Null(result);
        Assert.Equal("Keep this", task.Title);
        Assert.Equal("To Do", task.Status);
    }

    [Fact]
    public async Task DeleteAsync_OnlyDeletesTasksOwnedByRequestedUser()
    {
        await using var context = CreateContext();
        var task = new TaskItem { UserId = 7, Title = "Owned task", Status = "To Do" };
        context.Tasks.Add(task);
        await context.SaveChangesAsync();
        var service = new TaskService(context);

        var deletedByOtherUser = await service.DeleteAsync(12, task.Id, CancellationToken.None);

        Assert.False(deletedByOtherUser);
        Assert.NotNull(await context.Tasks.FindAsync(task.Id));

        var deletedByOwner = await service.DeleteAsync(7, task.Id, CancellationToken.None);

        Assert.True(deletedByOwner);
        Assert.Null(await context.Tasks.FindAsync(task.Id));
    }

    [Fact]
    public async Task GetPageAsync_ReturnsOnlyTasksOwnedByRequestedUser()
    {
        await using var context = CreateContext();
        context.Tasks.AddRange(
            new TaskItem { UserId = 7, Title = "My task", Status = "To Do" },
            new TaskItem { UserId = 12, Title = "Other task", Status = "Completed" });
        await context.SaveChangesAsync();

        var result = await new TaskService(context).GetPageAsync(
            7,
            1,
            10,
            null,
            null,
            CancellationToken.None);

        var task = Assert.Single(result.Items);
        Assert.Equal("My task", task.Title);
        Assert.Equal(7, task.UserId);
        Assert.Equal(1, result.TotalCount);
        Assert.Equal(1, result.StatusCounts["To Do"]);
    }

    [Fact]
    public async Task GetByIdAsync_HidesTasksOwnedByAnotherUser()
    {
        await using var context = CreateContext();
        var task = new TaskItem { UserId = 7, Title = "Private task", Status = "To Do" };
        context.Tasks.Add(task);
        await context.SaveChangesAsync();

        var result = await new TaskService(context).GetByIdAsync(
            12,
            task.Id,
            CancellationToken.None);

        Assert.Null(result);
    }

    private static ApplicationDbContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<ApplicationDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;

        return new ApplicationDbContext(options);
    }
}

namespace ZenTask.API.DTOs;

/// <summary>Aggregate task and user statistics for the Admin dashboard.</summary>
public sealed record AdminDashboardSummaryResponse(
    int TotalUsers,
    int TotalTasks,
    int ToDoTasks,
    int InProgressTasks,
    int CompletedTasks,
    IReadOnlyList<AdminRecentTaskResponse> RecentTasks);

/// <summary>Recent task details with only the task owner's identifying information.</summary>
public sealed record AdminRecentTaskResponse(
    int Id,
    string Title,
    string Status,
    DateTimeOffset? DueDate,
    int OwnerUserId,
    string OwnerName);

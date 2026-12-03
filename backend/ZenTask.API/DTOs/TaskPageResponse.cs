namespace ZenTask.API.DTOs;

/// <summary>A page of tasks and metadata for navigating the task list.</summary>
public sealed record TaskPageResponse(
    IReadOnlyList<TaskResponse> Items,
    int CurrentPage,
    int PageSize,
    int TotalCount,
    int TotalPages,
    IReadOnlyDictionary<string, int> StatusCounts);

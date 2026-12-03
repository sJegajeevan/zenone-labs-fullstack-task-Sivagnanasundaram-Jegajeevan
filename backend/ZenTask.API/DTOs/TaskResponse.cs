namespace ZenTask.API.DTOs;

/// <summary>Task details returned by the API.</summary>
public sealed record TaskResponse(
    int Id,
    int UserId,
    string Title,
    string? Description,
    string Status,
    DateTimeOffset? DueDate);

namespace ZenTask.API.DTOs;

/// <summary>A paginated list of normal users and the total normal-user count.</summary>
public sealed record AdminUserListResponse(
    int TotalUsers,
    IReadOnlyList<AdminUserResponse> Items,
    int CurrentPage,
    int PageSize,
    int TotalCount,
    int TotalPages);

/// <summary>Normal-user details and task count returned to an Admin.</summary>
public sealed record AdminUserResponse(
    string FullName,
    string Email,
    int TotalTasks);

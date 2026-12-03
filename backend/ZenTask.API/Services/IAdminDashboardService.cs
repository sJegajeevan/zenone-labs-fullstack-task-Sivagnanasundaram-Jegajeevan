using ZenTask.API.DTOs;

namespace ZenTask.API.Services;

public interface IAdminDashboardService
{
    Task<AdminDashboardSummaryResponse> GetSummaryAsync(
        CancellationToken cancellationToken);

    Task<AdminUserListResponse> GetUsersAsync(
        int pageNumber,
        int pageSize,
        string? searchTerm,
        CancellationToken cancellationToken);
}

using ZenTask.API.DTOs;

namespace ZenTask.API.Services;

public interface ITaskService
{
    Task<TaskPageResponse> GetPageAsync(
        int? userId,
        int pageNumber,
        int pageSize,
        string? status,
        string? searchTerm,
        CancellationToken cancellationToken);

    Task<TaskResponse?> GetByIdAsync(
        int? userId,
        int id,
        CancellationToken cancellationToken);

    Task<TaskResponse> CreateAsync(
        int userId,
        CreateTaskRequest request,
        CancellationToken cancellationToken);

    Task<TaskResponse?> UpdateAsync(
        int? userId,
        int id,
        UpdateTaskRequest request,
        CancellationToken cancellationToken);

    Task<bool> DeleteAsync(
        int? userId,
        int id,
        CancellationToken cancellationToken);
}

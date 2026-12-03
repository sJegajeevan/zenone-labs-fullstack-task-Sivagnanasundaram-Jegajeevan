using System.Security.Claims;
using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ZenTask.API.DTOs;
using ZenTask.API.Models;
using ZenTask.API.Services;

namespace ZenTask.API.Controllers;

[ApiController]
[Authorize(Roles = UserRoles.Admin + "," + UserRoles.User)]
[Route("tasks")]
public sealed class TasksController(ITaskService taskService) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<TaskPageResponse>> GetAll(
        CancellationToken cancellationToken,
        [FromQuery, Range(1, int.MaxValue)] int pageNumber = 1,
        [FromQuery, Range(1, 100)] int pageSize = 10,
        [FromQuery, RegularExpression("^(To Do|In Progress|Completed)$")] string? status = null,
        [FromQuery, StringLength(200)] string? searchTerm = null)
    {
        if (!TryGetUserId(out var userId))
        {
            return Unauthorized();
        }

        int? taskOwnerId = User.IsInRole(UserRoles.Admin) ? null : userId;
        var tasks = await taskService.GetPageAsync(
            taskOwnerId,
            pageNumber,
            pageSize,
            status,
            searchTerm,
            cancellationToken);
        return Ok(tasks);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<TaskResponse>> GetById(
        int id,
        CancellationToken cancellationToken)
    {
        if (!TryGetUserId(out var userId))
        {
            return Unauthorized();
        }

        int? taskOwnerId = User.IsInRole(UserRoles.Admin) ? null : userId;
        var task = await taskService.GetByIdAsync(taskOwnerId, id, cancellationToken);
        return task is null ? NotFound() : Ok(task);
    }

    [HttpPost]
    public async Task<ActionResult<TaskResponse>> Create(
        [FromBody] CreateTaskRequest request,
        CancellationToken cancellationToken)
    {
        if (!TryGetUserId(out var userId))
        {
            return Unauthorized();
        }

        var task = await taskService.CreateAsync(userId, request, cancellationToken);
        return CreatedAtAction(nameof(GetById), new { id = task.Id }, task);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<TaskResponse>> Update(
        int id,
        [FromBody] UpdateTaskRequest request,
        CancellationToken cancellationToken)
    {
        if (!TryGetUserId(out var userId))
        {
            return Unauthorized();
        }

        int? taskOwnerId = User.IsInRole(UserRoles.Admin) ? null : userId;
        var task = await taskService.UpdateAsync(taskOwnerId, id, request, cancellationToken);
        return task is null ? NotFound() : Ok(task);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(
        int id,
        CancellationToken cancellationToken)
    {
        if (!TryGetUserId(out var userId))
        {
            return Unauthorized();
        }

        int? taskOwnerId = User.IsInRole(UserRoles.Admin) ? null : userId;
        var deleted = await taskService.DeleteAsync(taskOwnerId, id, cancellationToken);
        return deleted ? NoContent() : NotFound();
    }

    private bool TryGetUserId(out int userId)
    {
        var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier)
            ?? User.FindFirstValue("sub");

        return int.TryParse(userIdClaim, out userId) && userId > 0;
    }
}

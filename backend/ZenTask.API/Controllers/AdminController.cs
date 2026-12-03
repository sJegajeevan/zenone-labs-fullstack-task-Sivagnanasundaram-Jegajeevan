using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ZenTask.API.DTOs;
using ZenTask.API.Models;
using ZenTask.API.Services;

namespace ZenTask.API.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("admin")]
public sealed class AdminController(
    IAdminDashboardService adminDashboardService) : ControllerBase
{
    [HttpGet("dashboard-summary")]
    [ProducesResponseType<AdminDashboardSummaryResponse>(StatusCodes.Status200OK)]
    public async Task<ActionResult<AdminDashboardSummaryResponse>> GetDashboardSummary(
        CancellationToken cancellationToken)
    {
        var summary = await adminDashboardService.GetSummaryAsync(cancellationToken);
        return Ok(summary);
    }

    [HttpGet("~/admin/users")]
    [ProducesResponseType<AdminUserListResponse>(StatusCodes.Status200OK)]
    public async Task<ActionResult<AdminUserListResponse>> GetUsers(
        CancellationToken cancellationToken,
        [FromQuery, Range(1, int.MaxValue)] int pageNumber = 1,
        [FromQuery, Range(1, 100)] int pageSize = 10,
        [FromQuery, StringLength(200)] string? searchTerm = null)
    {
        var users = await adminDashboardService.GetUsersAsync(
            pageNumber,
            pageSize,
            searchTerm,
            cancellationToken);
        return Ok(users);
    }
}

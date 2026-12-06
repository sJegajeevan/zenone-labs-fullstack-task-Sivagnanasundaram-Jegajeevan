using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Moq;
using ZenTask.API.Controllers;
using ZenTask.API.DTOs;
using ZenTask.API.Models;
using ZenTask.API.Services;

namespace ZenTask.API.Tests;

public sealed class TasksControllerTests
{
    [Fact]
    public async Task GetAll_AdminRequestsTasksWithoutOwnerFilter()
    {
        var service = new Mock<ITaskService>();
        service
            .Setup(item => item.GetPageAsync(
                null,
                1,
                10,
                null,
                null,
                It.IsAny<CancellationToken>()))
            .ReturnsAsync(new TaskPageResponse(
                Array.Empty<TaskResponse>(),
                1,
                10,
                0,
                0,
                new Dictionary<string, int>()));
        var controller = CreateController(service, "99", isAdmin: true);

        var result = await controller.GetAll(CancellationToken.None);

        Assert.IsType<OkObjectResult>(result.Result);
        service.Verify(item => item.GetPageAsync(
            null,
            1,
            10,
            null,
            null,
            It.IsAny<CancellationToken>()), Times.Once);
    }

    [Fact]
    public async Task GetById_UserPassesOwnIdAsOwnerFilter()
    {
        var service = new Mock<ITaskService>();
        service
            .Setup(item => item.GetByIdAsync(7, 42, It.IsAny<CancellationToken>()))
            .ReturnsAsync((TaskResponse?)null);
        var controller = CreateController(service, "7");

        var result = await controller.GetById(42, CancellationToken.None);

        Assert.IsType<NotFoundResult>(result.Result);
        service.Verify(
            item => item.GetByIdAsync(7, 42, It.IsAny<CancellationToken>()),
            Times.Once);
    }

    [Fact]
    public async Task Create_UsesAuthenticatedSubjectAsTaskOwner()
    {
        var request = new CreateTaskRequest { Title = "New task", Status = "To Do" };
        var expected = new TaskResponse(1, 7, "New task", null, "To Do", null);
        var service = new Mock<ITaskService>();
        service
            .Setup(item => item.CreateAsync(7, request, It.IsAny<CancellationToken>()))
            .ReturnsAsync(expected);
        var controller = CreateController(service, "7");

        var result = await controller.Create(request, CancellationToken.None);

        var created = Assert.IsType<CreatedAtActionResult>(result.Result);
        Assert.Same(expected, created.Value);
        service.Verify(
            item => item.CreateAsync(7, request, It.IsAny<CancellationToken>()),
            Times.Once);
    }

    [Fact]
    public async Task Create_WithoutValidSubjectReturnsUnauthorized()
    {
        var service = new Mock<ITaskService>();
        var controller = CreateController(service, "not-an-id");

        var result = await controller.Create(
            new CreateTaskRequest { Title = "New task", Status = "To Do" },
            CancellationToken.None);

        Assert.IsType<UnauthorizedResult>(result.Result);
        service.Verify(
            item => item.CreateAsync(
                It.IsAny<int>(),
                It.IsAny<CreateTaskRequest>(),
                It.IsAny<CancellationToken>()),
            Times.Never);
    }

    private static TasksController CreateController(
        Mock<ITaskService> service,
        string subject,
        bool isAdmin = false)
    {
        var claims = new List<Claim> { new("sub", subject) };
        if (isAdmin)
        {
            claims.Add(new Claim(ClaimTypes.Role, UserRoles.Admin));
        }

        var controller = new TasksController(service.Object)
        {
            ControllerContext = new ControllerContext
            {
                HttpContext = new DefaultHttpContext
                {
                    User = new ClaimsPrincipal(
                        new ClaimsIdentity(claims, "test"))
                }
            }
        };

        return controller;
    }
}

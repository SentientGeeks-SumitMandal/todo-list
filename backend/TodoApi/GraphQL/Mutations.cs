using System.Threading.Tasks;
using HotChocolate;
using HotChocolate.Execution;
using Microsoft.EntityFrameworkCore;
using TodoApi.Data;
using TodoApi.Models;

namespace TodoApi.GraphQL;

public class Mutation
{
    public async Task<TaskItem> CreateTask(CreateTaskInput input, [Service] IDbContextFactory<TodoDbContext> dbFactory)
    {
        using var db = dbFactory.CreateDbContext();
        
        // Check if a task with the same title already exists
        var existingTask = await db.Tasks.FirstOrDefaultAsync(t => t.Title.ToLower() == input.Title.ToLower());
        if (existingTask != null)
        {
            throw new GraphQLException($"A task with the title '{input.Title}' already exists.");
        }
        
        var task = new TaskItem { Title = input.Title, Description = input.Description };
        db.Tasks.Add(task);
        await db.SaveChangesAsync();
        return task;
    }

    public async Task<TaskItem?> UpdateTaskStatus(UpdateTaskStatusInput input, [Service] IDbContextFactory<TodoDbContext> dbFactory)
    {
        using var db = dbFactory.CreateDbContext();
        var task = await db.Tasks.FindAsync(input.Id);
        if (task == null) return null;
        task.Status = input.Status;
        await db.SaveChangesAsync();
        return task;
    }
}

public record CreateTaskInput(string Title, string? Description);
public record UpdateTaskStatusInput(int Id, string Status);

using System.Linq;
using HotChocolate;
using Microsoft.EntityFrameworkCore;
using TodoApi.Data;
using TodoApi.Models;

namespace TodoApi.GraphQL;

public class Query
{
    public async Task<IEnumerable<TaskItem>> AllTasks([Service] IDbContextFactory<TodoDbContext> dbFactory)
    {
        using var db = dbFactory.CreateDbContext();
        return await db.Tasks.OrderBy(t => t.Id).ToListAsync();
    }
}

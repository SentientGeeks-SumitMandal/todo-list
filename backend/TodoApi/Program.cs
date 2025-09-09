using Microsoft.EntityFrameworkCore;
using TodoApi.Data;
using TodoApi.GraphQL;
using System.IO;

var builder = WebApplication.CreateBuilder(args);

// Add CORS services
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:3000", "http://localhost:5173", "http://localhost:80", "http://frontend:80")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var dataPath = Environment.GetEnvironmentVariable("TODO_DB_PATH") ?? System.IO.Path.Combine(AppContext.BaseDirectory, "data", "todo.db");
System.IO.Directory.CreateDirectory(System.IO.Path.GetDirectoryName(dataPath)!);
builder.Services.AddPooledDbContextFactory<TodoDbContext>(options =>
    options.UseSqlite($"Data Source={dataPath}"));

builder.Services.AddGraphQLServer()
    .AddQueryType<Query>()
    .AddMutationType<Mutation>()
    .AddType<TaskType>()
    .AddProjections()
    .AddFiltering()
    .AddSorting();

var app = builder.Build();

// Use CORS
app.UseCors("AllowFrontend");

// Ensure database is created
using (var scope = app.Services.CreateScope())
{
    var dbFactory = scope.ServiceProvider.GetRequiredService<IDbContextFactory<TodoDbContext>>();
    using var db = dbFactory.CreateDbContext();
    db.Database.EnsureCreated();
}

app.MapGraphQL();

// Add health check endpoint
app.MapGet("/health", () => "OK");

app.Run();

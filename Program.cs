using EmployeeAPI.Data;
using EmployeeAPI.Models;
using EmployeeAPI.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Add Entity Framework with InMemory database
builder.Services.AddDbContext<EmployeeDbContext>(options =>
    options.UseInMemoryDatabase("EmployeeDb"));

// Add dependency injection for services
builder.Services.AddScoped<IEmployeeService, EmployeeService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// Enable static files for web pages
app.UseStaticFiles();

app.UseAuthorization();

app.MapControllers();

// Add a root route to serve the web page (fallback for SPA routing)
app.MapFallbackToFile("index.html");

// Seed the database
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<EmployeeDbContext>();
    context.Database.EnsureCreated();
    
    // Seed initial data if database is empty
    if (!context.Employees.Any())
    {
        context.Employees.AddRange(
            new Employee
            {
                Id = 1,
                FirstName = "John",
                LastName = "Doe",
                DateOfBirth = new DateTime(1990, 5, 15),
                EducationLevel = "Bachelor's Degree",
                Email = "john.doe@company.com",
                Phone = "+1 (555) 123-4567",
                Department = "Engineering",
                Position = "Senior Software Engineer",
                Salary = 95000,
                HireDate = new DateTime(2018, 3, 15),
                Address = "123 Main Street, New York, NY 10001"
            },
            new Employee
            {
                Id = 2,
                FirstName = "Jane",
                LastName = "Smith",
                DateOfBirth = new DateTime(1985, 8, 22),
                EducationLevel = "Master's Degree",
                Email = "jane.smith@company.com",
                Phone = "+1 (555) 234-5678",
                Department = "Human Resources",
                Position = "HR Manager",
                Salary = 85000,
                HireDate = new DateTime(2016, 7, 10),
                Address = "456 Oak Avenue, Los Angeles, CA 90001"
            },
            new Employee
            {
                Id = 3,
                FirstName = "Robert",
                LastName = "Johnson",
                DateOfBirth = new DateTime(1992, 3, 10),
                EducationLevel = "Bachelor's Degree",
                Email = "robert.johnson@company.com",
                Phone = "+1 (555) 345-6789",
                Department = "Marketing",
                Position = "Marketing Specialist",
                Salary = 65000,
                HireDate = new DateTime(2020, 1, 20),
                Address = "789 Pine Road, Chicago, IL 60601"
            },
            new Employee
            {
                Id = 4,
                FirstName = "Emily",
                LastName = "Williams",
                DateOfBirth = new DateTime(1988, 11, 5),
                EducationLevel = "Master's Degree",
                Email = "emily.williams@company.com",
                Phone = "+1 (555) 456-7890",
                Department = "Finance",
                Position = "Financial Analyst",
                Salary = 72000,
                HireDate = new DateTime(2019, 6, 1),
                Address = "321 Elm Street, Houston, TX 77001"
            },
            new Employee
            {
                Id = 5,
                FirstName = "Michael",
                LastName = "Brown",
                DateOfBirth = new DateTime(1995, 2, 18),
                EducationLevel = "Bachelor's Degree",
                Email = "michael.brown@company.com",
                Phone = "+1 (555) 567-8901",
                Department = "Sales",
                Position = "Sales Representative",
                Salary = 55000,
                HireDate = new DateTime(2021, 9, 15),
                Address = "654 Maple Drive, Phoenix, AZ 85001"
            },
            new Employee
            {
                Id = 6,
                FirstName = "Sarah",
                LastName = "Davis",
                DateOfBirth = new DateTime(1987, 9, 30),
                EducationLevel = "PhD",
                Email = "sarah.davis@company.com",
                Phone = "+1 (555) 678-9012",
                Department = "Research & Development",
                Position = "Research Director",
                Salary = 120000,
                HireDate = new DateTime(2015, 4, 12),
                Address = "987 Cedar Lane, Philadelphia, PA 19101"
            }
        );
        context.SaveChanges();
    }
}

app.Run();

# Employee API

A .NET 8 ASP.NET Core Web API project for managing employee data with full CRUD operations.

## Technology Stack

- .NET 8
- ASP.NET Core Web API
- Entity Framework Core
- InMemory Database
- C#

## Prerequisites

- .NET 8 SDK or later
- Visual Studio Code, Visual Studio, or any IDE that supports .NET development

## How to Run the Project

1. **Clone or download the project** to your local machine.

2. **Navigate to the project directory**:
   ```bash
   cd DetyraFazaPare
   ```

3. **Restore dependencies** (if needed):
   ```bash
   dotnet restore
   ```

4. **Build the project**:
   ```bash
   dotnet build
   ```

5. **Run the project**:
   ```bash
   dotnet run
   ```

6. **Access the API**:
   - The API will be available at: `https://localhost:5001` or `http://localhost:5000`
   - Swagger UI (API documentation): `https://localhost:5001/swagger` or `http://localhost:5000/swagger`

## Project Structure

```
EmployeeAPI/
├── Controllers/
│   └── EmployeesController.cs    # REST API endpoints
├── Data/
│   └── EmployeeDbContext.cs      # Entity Framework DbContext
├── Models/
│   ├── Employee.cs               # Employee entity
│   └── EmployeeDto.cs            # Data Transfer Objects
├── Services/
│   ├── IEmployeeService.cs       # Service interface
│   └── EmployeeService.cs        # Service implementation
├── Program.cs                    # Application entry point and configuration
└── README.md                     # This file
```

## API Endpoint Documentation

Base URL: `https://localhost:5001/api/employees` or `http://localhost:5000/api/employees`

### 1. Get All Employees

Retrieves a list of all employees with their age calculated.

- **Endpoint**: `GET /api/employees`
- **Response**: `200 OK`
- **Response Body**:
  ```json
  [
    {
      "id": 1,
      "firstName": "John",
      "lastName": "Doe",
      "dateOfBirth": "1990-05-15T00:00:00",
      "educationLevel": "Bachelor's Degree",
      "age": 34
    }
  ]
  ```

### 2. Get Employee by ID

Retrieves a single employee by their ID.

- **Endpoint**: `GET /api/employees/{id}`
- **Parameters**: 
  - `id` (int, path parameter) - Employee ID
- **Response**: `200 OK` (success) or `404 Not Found` (employee not found)
- **Response Body** (success):
  ```json
  {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "dateOfBirth": "1990-05-15T00:00:00",
    "educationLevel": "Bachelor's Degree",
    "age": 34
  }
  ```

### 3. Create Employee

Creates a new employee entry.

- **Endpoint**: `POST /api/employees`
- **Request Body**:
  ```json
  {
    "firstName": "Alice",
    "lastName": "Williams",
    "dateOfBirth": "1995-07-20T00:00:00",
    "educationLevel": "Master's Degree"
  }
  ```
- **Validation**: 
  - `firstName` (required, max 100 characters)
  - `lastName` (required, max 100 characters)
  - `dateOfBirth` (required, DateTime)
  - `educationLevel` (required, max 50 characters)
- **Response**: `201 Created` (success) or `400 Bad Request` (validation error)
- **Response Body** (success):
  ```json
  {
    "id": 4,
    "firstName": "Alice",
    "lastName": "Williams",
    "dateOfBirth": "1995-07-20T00:00:00",
    "educationLevel": "Master's Degree",
    "age": 29
  }
  ```

### 4. Update Employee

Updates an existing employee record.

- **Endpoint**: `PUT /api/employees/{id}`
- **Parameters**: 
  - `id` (int, path parameter) - Employee ID
- **Request Body**:
  ```json
  {
    "firstName": "John",
    "lastName": "Doe",
    "dateOfBirth": "1990-05-15T00:00:00",
    "educationLevel": "PhD"
  }
  ```
- **Validation**: Same as Create Employee
- **Response**: `200 OK` (success), `400 Bad Request` (validation error), or `404 Not Found` (employee not found)
- **Response Body** (success):
  ```json
  {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "dateOfBirth": "1990-05-15T00:00:00",
    "educationLevel": "PhD",
    "age": 34
  }
  ```

### 5. Delete Employee

Deletes an employee record.

- **Endpoint**: `DELETE /api/employees/{id}`
- **Parameters**: 
  - `id` (int, path parameter) - Employee ID
- **Response**: `204 No Content` (success) or `404 Not Found` (employee not found)
- **Response Body**: None (empty body on success)

## Database

The project uses **Entity Framework Core with InMemory Database**. This means:
- Data is stored in memory and will be lost when the application stops
- The database is automatically seeded with 3 sample employees on startup
- No database setup or configuration is required

## Features

- ✅ Full CRUD operations (Create, Read, Update, Delete)
- ✅ Age calculation based on date of birth
- ✅ Data validation using Data Annotations
- ✅ Service layer with dependency injection
- ✅ RESTful API design
- ✅ Swagger/OpenAPI documentation
- ✅ InMemory database with initial seed data

## Testing the API

You can test the API using:

1. **Swagger UI**: Navigate to `/swagger` when the application is running
2. **Postman**: Import the endpoints and test manually
3. **curl**: Use command-line tools
4. **Visual Studio Code REST Client**: Use the provided `.http` file

### Example curl Commands

```bash
# Get all employees
curl -X GET https://localhost:5001/api/employees

# Get employee by ID
curl -X GET https://localhost:5001/api/employees/1

# Create employee
curl -X POST https://localhost:5001/api/employees \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Alice",
    "lastName": "Williams",
    "dateOfBirth": "1995-07-20T00:00:00",
    "educationLevel": "Master'\''s Degree"
  }'

# Update employee
curl -X PUT https://localhost:5001/api/employees/1 \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "dateOfBirth": "1990-05-15T00:00:00",
    "educationLevel": "PhD"
  }'

# Delete employee
curl -X DELETE https://localhost:5001/api/employees/1
```

## Notes

- The age is automatically calculated based on the date of birth
- All endpoints return the employee data with the calculated age
- The InMemory database is reset each time the application restarts
- Initial seed data includes 3 sample employees


# Employee Management System

A professional, full-stack Employee Management System built with .NET 8, featuring a modern web interface with complete CRUD operations, real-time search functionality, and a comprehensive RESTful API.

## 🚀 Live Demo

Access the web interface at: `http://localhost:5000` (when running locally)

## ✨ Key Features

- **Full CRUD Operations** - Create, Read, Update, and Delete employees with validation
- **Professional Web Interface** - Modern, responsive UI with gradient design and smooth animations
- **Real-time Search & Filter** - Search across multiple fields (name, email, department, position) with department filtering
- **Comprehensive Employee Data** - Track employee information including contact details, department, position, salary, education, and more
- **Age & Service Calculation** - Automatic calculation of employee age and years of service
- **RESTful API** - Well-structured API endpoints following REST principles
- **Data Validation** - Client and server-side validation using Data Annotations
- **Service Layer Architecture** - Clean separation of concerns with dependency injection
- **Swagger Documentation** - Interactive API documentation available at `/swagger`

## 🛠️ Technology Stack

- **.NET 8** - Latest .NET framework
- **ASP.NET Core Web API** - RESTful API backend
- **Entity Framework Core** - ORM for data access
- **InMemory Database** - No database setup required
- **HTML5, CSS3, JavaScript** - Modern frontend with vanilla JS
- **C#** - Backend programming language

## 📋 Employee Data Fields

The system tracks comprehensive employee information:

- Personal Information: First Name, Last Name, Date of Birth, Address
- Contact Details: Email, Phone Number
- Professional Details: Department, Position/Job Title, Education Level
- Employment Information: Hire Date, Annual Salary
- Calculated Fields: Age, Years of Service

## 🏗️ Project Structure

```
EmployeeAPI/
├── Controllers/
│   └── EmployeesController.cs    # REST API endpoints
├── Data/
│   └── EmployeeDbContext.cs        # Entity Framework DbContext
├── Models/
│   ├── Employee.cs                 # Employee entity with validation
│   └── EmployeeDto.cs              # Data Transfer Objects
├── Services/
│   ├── IEmployeeService.cs        # Service interface
│   └── EmployeeService.cs          # Service implementation
├── wwwroot/
│   ├── index.html                  # Professional web interface
│   ├── styles.css                  # Modern styling
│   └── app.js                      # Frontend logic with search
├── Program.cs                      # Application configuration
└── README.md                       # Documentation
```

## 🚀 Getting Started

### Prerequisites

- .NET 8 SDK or later
- Visual Studio Code, Visual Studio, or any IDE that supports .NET development

### Installation & Running

1. **Clone the repository**:
   ```bash
   git clone https://github.com/AlbineKqikuu/EmployeeApiCrud.git
   cd EmployeeApiCrud
   ```

2. **Restore dependencies**:
   ```bash
   dotnet restore
   ```

3. **Build the project**:
   ```bash
   dotnet build
   ```

4. **Run the application**:
   ```bash
   dotnet run
   ```

5. **Access the application**:
   - **Web Interface**: `http://localhost:5000`
   - **Swagger API Docs**: `http://localhost:5000/swagger`
   - **API Endpoints**: `http://localhost:5000/api/employees`

## 📡 API Endpoints

Base URL: `http://localhost:5000/api/employees`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/employees` | Get all employees with calculated age and years of service |
| GET | `/api/employees/{id}` | Get employee by ID |
| POST | `/api/employees` | Create a new employee |
| PUT | `/api/employees/{id}` | Update an existing employee |
| DELETE | `/api/employees/{id}` | Delete an employee |

### Example API Request

**Create Employee:**
```json
POST /api/employees
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@company.com",
  "phone": "+1 (555) 123-4567",
  "dateOfBirth": "1990-05-15",
  "hireDate": "2018-03-15",
  "department": "Engineering",
  "position": "Senior Software Engineer",
  "educationLevel": "Bachelor's Degree",
  "salary": 95000,
  "address": "123 Main Street, New York, NY 10001"
}
```

## 🎨 Web Interface Features

- **Modern Design**: Professional gradient theme with card-based layout
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile devices
- **Real-time Search**: Instant filtering as you type
- **Department Filtering**: Filter employees by department
- **Employee Details Modal**: Click any row to view complete employee information
- **Form Validation**: Client-side validation with helpful error messages
- **Smooth Animations**: Professional transitions and hover effects

## 🗄️ Database

The project uses **Entity Framework Core with InMemory Database**:
- No database setup required
- Automatically seeded with 6 sample employees on startup
- Data persists during application runtime
- Perfect for development and demonstration

## ✅ Features Implemented

- ✅ Complete CRUD operations (Create, Read, Update, Delete)
- ✅ Professional web interface with modern UI/UX
- ✅ Real-time search and filtering functionality
- ✅ Comprehensive employee data management
- ✅ Age and years of service calculation
- ✅ Data validation (client and server-side)
- ✅ Service layer with dependency injection
- ✅ RESTful API design
- ✅ Swagger/OpenAPI documentation
- ✅ Responsive design
- ✅ Error handling and user feedback

## 🧪 Testing

You can test the API using:

1. **Web Interface**: Navigate to `http://localhost:5000` for the full-featured UI
2. **Swagger UI**: Visit `http://localhost:5000/swagger` for interactive API testing
3. **Postman**: Import endpoints and test manually
4. **curl**: Use command-line tools

## 📝 Notes

- The application automatically calculates employee age based on date of birth
- Years of service is calculated from the hire date
- All employee data includes validation rules
- The InMemory database is seeded with 6 sample employees on startup
- Data is reset when the application restarts (InMemory database behavior)

## 👨‍💻 Author

**Albine Kqikuu**

GitHub: [@AlbineKqikuu](https://github.com/AlbineKqikuu)

## 📄 License

This project is open source and available for educational purposes.

---

**Built with ❤️ using .NET 8 and modern web technologies**

using EmployeeAPI.Data;
using EmployeeAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace EmployeeAPI.Services
{
    public class EmployeeService : IEmployeeService
    {
        private readonly EmployeeDbContext _context;

        public EmployeeService(EmployeeDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<EmployeeDto>> GetAllEmployeesAsync()
        {
            var employees = await _context.Employees.ToListAsync();
            return employees.Select(e => MapToDto(e));
        }

        public async Task<EmployeeDto?> GetEmployeeByIdAsync(int id)
        {
            var employee = await _context.Employees.FindAsync(id);
            if (employee == null)
                return null;

            return MapToDto(employee);
        }

        public async Task<EmployeeDto> CreateEmployeeAsync(CreateEmployeeDto createEmployeeDto)
        {
            var employee = new Employee
            {
                FirstName = createEmployeeDto.FirstName,
                LastName = createEmployeeDto.LastName,
                DateOfBirth = createEmployeeDto.DateOfBirth,
                EducationLevel = createEmployeeDto.EducationLevel,
                Email = createEmployeeDto.Email,
                Phone = createEmployeeDto.Phone,
                Department = createEmployeeDto.Department,
                Position = createEmployeeDto.Position,
                Salary = createEmployeeDto.Salary,
                HireDate = createEmployeeDto.HireDate,
                Address = createEmployeeDto.Address
            };

            _context.Employees.Add(employee);
            await _context.SaveChangesAsync();

            return MapToDto(employee);
        }

        public async Task<EmployeeDto?> UpdateEmployeeAsync(int id, UpdateEmployeeDto updateEmployeeDto)
        {
            var employee = await _context.Employees.FindAsync(id);
            if (employee == null)
                return null;

            employee.FirstName = updateEmployeeDto.FirstName;
            employee.LastName = updateEmployeeDto.LastName;
            employee.DateOfBirth = updateEmployeeDto.DateOfBirth;
            employee.EducationLevel = updateEmployeeDto.EducationLevel;
            employee.Email = updateEmployeeDto.Email;
            employee.Phone = updateEmployeeDto.Phone;
            employee.Department = updateEmployeeDto.Department;
            employee.Position = updateEmployeeDto.Position;
            employee.Salary = updateEmployeeDto.Salary;
            employee.HireDate = updateEmployeeDto.HireDate;
            employee.Address = updateEmployeeDto.Address;

            await _context.SaveChangesAsync();

            return MapToDto(employee);
        }

        public async Task<bool> DeleteEmployeeAsync(int id)
        {
            var employee = await _context.Employees.FindAsync(id);
            if (employee == null)
                return false;

            _context.Employees.Remove(employee);
            await _context.SaveChangesAsync();

            return true;
        }

        private static EmployeeDto MapToDto(Employee employee)
        {
            var age = CalculateAge(employee.DateOfBirth);
            var yearsOfService = CalculateYearsOfService(employee.HireDate);
            return new EmployeeDto
            {
                Id = employee.Id,
                FirstName = employee.FirstName,
                LastName = employee.LastName,
                DateOfBirth = employee.DateOfBirth,
                EducationLevel = employee.EducationLevel,
                Email = employee.Email,
                Phone = employee.Phone,
                Department = employee.Department,
                Position = employee.Position,
                Salary = employee.Salary,
                HireDate = employee.HireDate,
                Address = employee.Address,
                Age = age,
                YearsOfService = yearsOfService
            };
        }

        private static int CalculateAge(DateTime dateOfBirth)
        {
            var today = DateTime.Today;
            var age = today.Year - dateOfBirth.Year;
            if (dateOfBirth.Date > today.AddYears(-age)) age--;
            return age;
        }

        private static int CalculateYearsOfService(DateTime hireDate)
        {
            var today = DateTime.Today;
            var years = today.Year - hireDate.Year;
            if (hireDate.Date > today.AddYears(-years)) years--;
            return Math.Max(0, years);
        }
    }
}


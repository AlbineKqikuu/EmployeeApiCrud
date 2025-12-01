const API_BASE_URL = '/api/employees';

// Store all employees for filtering
let allEmployees = [];

// Load employees when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadEmployees();
    
    // Handle form submission
    document.getElementById('employee-form').addEventListener('submit', handleFormSubmit);
    document.getElementById('cancel-btn').addEventListener('click', resetForm);
    
    // Handle search input
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', () => {
        const clearBtn = document.getElementById('clear-search');
        clearBtn.style.display = searchInput.value ? 'block' : 'none';
    });
});

// Load all employees
async function loadEmployees() {
    const tbody = document.getElementById('employees-tbody');
    const loading = document.getElementById('loading');
    const errorMessage = document.getElementById('error-message');
    
    loading.style.display = 'block';
    errorMessage.style.display = 'none';
    tbody.innerHTML = '';
    
    try {
        const response = await fetch(API_BASE_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const employees = await response.json();
        
        // Store all employees for filtering
        allEmployees = employees;
        
        loading.style.display = 'none';
        
        // Apply current filters if any, otherwise show all
        const searchText = document.getElementById('search-input').value;
        const filterDept = document.getElementById('filter-department').value;
        
        if (searchText || filterDept) {
            filterEmployees();
        } else {
            displayEmployees(employees);
        }
    } catch (error) {
        loading.style.display = 'none';
        errorMessage.textContent = `Error loading employees: ${error.message}`;
        errorMessage.style.display = 'block';
        console.error('Error:', error);
    }
}

// Display employees in the table
function displayEmployees(employees) {
    const tbody = document.getElementById('employees-tbody');
    const employeeCount = document.getElementById('employee-count');
    
    employeeCount.textContent = `${employees.length} employee${employees.length !== 1 ? 's' : ''}`;
    tbody.innerHTML = '';
    
    if (employees.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="9" class="empty-state">
                    <h3>No employees found</h3>
                    <p>Try adjusting your search criteria or add a new employee!</p>
                </td>
            </tr>
        `;
        return;
    }
    
    employees.forEach(employee => {
        const row = createEmployeeRow(employee);
        tbody.appendChild(row);
    });
}

// Filter employees based on search criteria
function filterEmployees() {
    const searchText = document.getElementById('search-input').value.toLowerCase().trim();
    const filterDepartment = document.getElementById('filter-department').value;
    
    let filtered = allEmployees;
    
    // Filter by department
    if (filterDepartment) {
        filtered = filtered.filter(emp => 
            emp.department && emp.department === filterDepartment
        );
    }
    
    // Filter by search text (name, email, phone, department, position)
    if (searchText) {
        filtered = filtered.filter(emp => {
            const searchFields = [
                emp.firstName || '',
                emp.lastName || '',
                emp.email || '',
                emp.phone || '',
                emp.department || '',
                emp.position || '',
                emp.educationLevel || ''
            ].join(' ').toLowerCase();
            
            return searchFields.includes(searchText);
        });
    }
    
    displayEmployees(filtered);
}

// Clear search
function clearSearch() {
    document.getElementById('search-input').value = '';
    document.getElementById('clear-search').style.display = 'none';
    filterEmployees();
}

// Create a table row for an employee
function createEmployeeRow(employee) {
    const tr = document.createElement('tr');
    
    const departmentClass = getDepartmentClass(employee.department);
    const formattedSalary = formatCurrency(employee.salary || 0);
    
    tr.innerHTML = `
        <td><strong>#${employee.id || 'N/A'}</strong></td>
        <td>
            <div class="employee-name">${employee.firstName || ''} ${employee.lastName || ''}</div>
            <div class="employee-contact" style="font-size: 0.8em; color: #6b7280;">${employee.position || 'N/A'}</div>
        </td>
        <td>
            <div class="employee-contact">
                <div>📧 ${employee.email || 'N/A'}</div>
                <div>📞 ${employee.phone || 'N/A'}</div>
            </div>
        </td>
        <td>
            <span class="department-badge ${departmentClass}">${employee.department || 'N/A'}</span>
        </td>
        <td>${employee.position || 'N/A'}</td>
        <td class="salary">${formattedSalary}</td>
        <td><span class="age-badge">${employee.age || 0} yrs</span></td>
        <td><span class="years-badge">${employee.yearsOfService || 0} yrs</span></td>
        <td class="actions-cell">
            <button class="btn btn-edit" onclick="editEmployee(${employee.id})" title="Edit">✏️</button>
            <button class="btn btn-delete" onclick="deleteEmployee(${employee.id})" title="Delete">🗑️</button>
        </td>
    `;
    
    // Add click to view details
    tr.style.cursor = 'pointer';
    tr.addEventListener('click', (e) => {
        if (!e.target.closest('button')) {
            showEmployeeDetails(employee);
        }
    });
    
    return tr;
}

// Get department CSS class
function getDepartmentClass(department) {
    if (!department) return '';
    const dept = department.toLowerCase();
    if (dept.includes('engineering')) return 'department-engineering';
    if (dept.includes('human') || dept.includes('hr')) return 'department-hr';
    if (dept.includes('marketing')) return 'department-marketing';
    if (dept.includes('finance')) return 'department-finance';
    if (dept.includes('sales')) return 'department-sales';
    if (dept.includes('research') || dept.includes('development')) return 'department-rd';
    return '';
}

// Format currency
function formatCurrency(amount) {
    if (!amount && amount !== 0) return '$0';
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const employeeId = document.getElementById('employee-id').value;
    const formData = {
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        dateOfBirth: document.getElementById('dateOfBirth').value,
        hireDate: document.getElementById('hireDate').value,
        department: document.getElementById('department').value,
        position: document.getElementById('position').value.trim(),
        educationLevel: document.getElementById('educationLevel').value,
        salary: parseFloat(document.getElementById('salary').value),
        address: document.getElementById('address').value.trim() || null
    };
    
    try {
        let response;
        const options = {
            method: employeeId ? 'PUT' : 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        };
        
        if (employeeId) {
            response = await fetch(`${API_BASE_URL}/${employeeId}`, options);
        } else {
            response = await fetch(API_BASE_URL, options);
        }
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.title || `HTTP error! status: ${response.status}`);
        }
        
        // Show success message
        showMessage('Employee saved successfully!', 'success');
        
        // Reset form and reload employees
        resetForm();
        await loadEmployees();
    } catch (error) {
        showMessage(`Error saving employee: ${error.message}`, 'error');
        console.error('Error:', error);
    }
}

// Edit employee
async function editEmployee(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const employee = await response.json();
        
        // Populate form
        document.getElementById('employee-id').value = employee.id;
        document.getElementById('firstName').value = employee.firstName;
        document.getElementById('lastName').value = employee.lastName;
        document.getElementById('email').value = employee.email;
        document.getElementById('phone').value = employee.phone;
        
        // Format dates for input
        const dob = new Date(employee.dateOfBirth);
        document.getElementById('dateOfBirth').value = dob.toISOString().split('T')[0];
        
        const hireDate = new Date(employee.hireDate);
        document.getElementById('hireDate').value = hireDate.toISOString().split('T')[0];
        
        document.getElementById('department').value = employee.department;
        document.getElementById('position').value = employee.position;
        document.getElementById('educationLevel').value = employee.educationLevel;
        document.getElementById('salary').value = employee.salary;
        document.getElementById('address').value = employee.address || '';
        
        // Update form title and button
        document.getElementById('form-title').textContent = 'Edit Employee';
        document.getElementById('form-badge').textContent = 'EDIT';
        document.getElementById('submit-btn').textContent = 'Update Employee';
        document.getElementById('cancel-btn').style.display = 'block';
        
        // Scroll to form
        document.querySelector('.form-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
        showMessage(`Error loading employee: ${error.message}`, 'error');
        console.error('Error:', error);
    }
}

// Delete employee
async function deleteEmployee(id) {
    if (!confirm('Are you sure you want to delete this employee? This action cannot be undone.')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        showMessage('Employee deleted successfully!', 'success');
        await loadEmployees();
    } catch (error) {
        showMessage(`Error deleting employee: ${error.message}`, 'error');
        console.error('Error:', error);
    }
}

// Show employee details in modal
function showEmployeeDetails(employee) {
    const modal = document.getElementById('employee-modal');
    const modalBody = document.getElementById('modal-body');
    
    if (!employee) return;
    
    modalBody.innerHTML = `
        <div class="modal-detail-row">
            <span class="modal-detail-label">Full Name</span>
            <span class="modal-detail-value">${employee.firstName || ''} ${employee.lastName || ''}</span>
        </div>
        <div class="modal-detail-row">
            <span class="modal-detail-label">Email</span>
            <span class="modal-detail-value">${employee.email || 'N/A'}</span>
        </div>
        <div class="modal-detail-row">
            <span class="modal-detail-label">Phone</span>
            <span class="modal-detail-value">${employee.phone || 'N/A'}</span>
        </div>
        <div class="modal-detail-row">
            <span class="modal-detail-label">Date of Birth</span>
            <span class="modal-detail-value">${employee.dateOfBirth ? formatDate(employee.dateOfBirth) : 'N/A'} ${employee.age ? `(Age: ${employee.age})` : ''}</span>
        </div>
        <div class="modal-detail-row">
            <span class="modal-detail-label">Department</span>
            <span class="modal-detail-value">${employee.department || 'N/A'}</span>
        </div>
        <div class="modal-detail-row">
            <span class="modal-detail-label">Position</span>
            <span class="modal-detail-value">${employee.position || 'N/A'}</span>
        </div>
        <div class="modal-detail-row">
            <span class="modal-detail-label">Education Level</span>
            <span class="modal-detail-value">${employee.educationLevel || 'N/A'}</span>
        </div>
        <div class="modal-detail-row">
            <span class="modal-detail-label">Annual Salary</span>
            <span class="modal-detail-value">${formatCurrency(employee.salary)}</span>
        </div>
        <div class="modal-detail-row">
            <span class="modal-detail-label">Hire Date</span>
            <span class="modal-detail-value">${employee.hireDate ? formatDate(employee.hireDate) : 'N/A'} ${employee.yearsOfService ? `(${employee.yearsOfService} years)` : ''}</span>
        </div>
        ${employee.address ? `
        <div class="modal-detail-row">
            <span class="modal-detail-label">Address</span>
            <span class="modal-detail-value">${employee.address}</span>
        </div>
        ` : ''}
    `;
    
    modal.style.display = 'block';
}

// Close modal
function closeModal() {
    document.getElementById('employee-modal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('employee-modal');
    if (event.target == modal) {
        closeModal();
    }
}

// Reset form
function resetForm() {
    document.getElementById('employee-form').reset();
    document.getElementById('employee-id').value = '';
    document.getElementById('form-title').textContent = 'Add New Employee';
    document.getElementById('form-badge').textContent = 'NEW';
    document.getElementById('submit-btn').textContent = 'Add Employee';
    document.getElementById('cancel-btn').style.display = 'none';
}

// Show message
function showMessage(message, type) {
    const errorMessage = document.getElementById('error-message');
    errorMessage.textContent = message;
    errorMessage.className = type === 'error' ? 'error-message' : 'success-message';
    errorMessage.style.display = 'block';
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 5000);
    
    // Scroll to message
    errorMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

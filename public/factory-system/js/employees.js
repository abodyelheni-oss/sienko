const Utils = {
  checkAuth: () => {
    // Implementation for checking authentication
  },
  formatCurrency: (amount) => {
    // Implementation for formatting currency
  },
  formatDate: (date) => {
    // Implementation for formatting date
  },
  logAudit: (action, message, userId) => {
    // Implementation for logging audit
  },
  showNotification: (message, type) => {
    // Implementation for showing notification
  },
  exportToCSV: (data, filename) => {
    // Implementation for exporting to CSV
  },
}

const StorageManager = {
  getAll: (collection) => {
    // Implementation for getting all items from storage
  },
  create: (collection, item) => {
    // Implementation for creating a new item in storage
  },
  update: (collection, id, item) => {
    // Implementation for updating an item in storage
  },
  delete: (collection, id) => {
    // Implementation for deleting an item from storage
  },
  getById: (collection, id) => {
    // Implementation for getting an item by ID from storage
  },
  search: (collection, searchTerm, fields) => {
    // Implementation for searching items in storage
  },
  filter: (collection, predicate) => {
    // Implementation for filtering items in storage
  },
}

class EmployeeManager {
  constructor() {
    this.user = Utils.checkAuth()
    if (this.user) {
      this.initializeEmployees()
    }
  }

  initializeEmployees() {
    this.displayUserInfo()
    this.loadStatistics()
    this.setupEventListeners()
    this.loadEmployees()
  }

  displayUserInfo() {
    document.getElementById("currentUser").textContent = this.user.username
    document.getElementById("currentRole").textContent = this.user.role
  }

  loadStatistics() {
    const employees = StorageManager.getAll("employees")

    document.getElementById("totalEmployees").textContent = employees.length
    document.getElementById("onShift").textContent = employees.length

    const totalPayroll = employees.reduce((sum, emp) => sum + emp.salary, 0)
    document.getElementById("monthlyPayroll").textContent = Utils.formatCurrency(totalPayroll)

    const avgPerf = employees.reduce((sum, emp) => sum + emp.performance, 0) / employees.length || 0
    document.getElementById("avgPerformance").textContent = avgPerf.toFixed(1) + "%"
  }

  setupEventListeners() {
    document.getElementById("addEmployeeBtn").addEventListener("click", () => {
      this.openEmployeeModal()
    })

    document.getElementById("employeeForm").addEventListener("submit", (e) => {
      e.preventDefault()
      this.saveEmployee()
    })

    document.getElementById("searchEmployees").addEventListener("input", (e) => {
      this.searchEmployees(e.target.value)
    })

    document.getElementById("filterShift").addEventListener("change", (e) => {
      this.filterEmployees(e.target.value)
    })

    document.getElementById("exportEmployeesBtn").addEventListener("click", () => {
      this.exportEmployees()
    })
  }

  loadEmployees(employees = null) {
    const tbody = document.getElementById("employeesBody")
    const data = employees || StorageManager.getAll("employees")

    if (data.length === 0) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align: center;">No employees found</td></tr>'
      return
    }

    tbody.innerHTML = data
      .map(
        (emp) => `
            <tr>
                <td>${emp.name}</td>
                <td>${emp.position}</td>
                <td><span class="badge primary">${emp.shift}</span></td>
                <td>${Utils.formatCurrency(emp.salary)}</td>
                <td><span class="badge ${emp.performance >= 90 ? "success" : emp.performance >= 70 ? "warning" : "danger"}">${emp.performance}%</span></td>
                <td>${Utils.formatDate(emp.joinDate)}</td>
                <td>${emp.email}<br><small>${emp.phone}</small></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-icon edit" onclick="employeeManager.editEmployee('${emp.id}')" title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn-icon delete" onclick="employeeManager.deleteEmployee('${emp.id}')" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `,
      )
      .join("")
  }

  openEmployeeModal(employee = null) {
    const modal = document.getElementById("employeeModal")
    const form = document.getElementById("employeeForm")
    const title = document.getElementById("employeeModalTitle")

    form.reset()

    if (employee) {
      title.textContent = "Edit Employee"
      document.getElementById("employeeId").value = employee.id
      document.getElementById("employeeName").value = employee.name
      document.getElementById("employeePosition").value = employee.position
      document.getElementById("employeeShift").value = employee.shift
      document.getElementById("employeeSalary").value = employee.salary
      document.getElementById("employeePerformance").value = employee.performance
      document.getElementById("employeeEmail").value = employee.email
      document.getElementById("employeePhone").value = employee.phone
      document.getElementById("employeeJoinDate").value = employee.joinDate
    } else {
      title.textContent = "Add Employee"
      document.getElementById("employeeJoinDate").value = new Date().toISOString().split("T")[0]
    }

    modal.classList.add("active")
  }

  saveEmployee() {
    const id = document.getElementById("employeeId").value
    const employee = {
      name: document.getElementById("employeeName").value,
      position: document.getElementById("employeePosition").value,
      shift: document.getElementById("employeeShift").value,
      salary: Number.parseFloat(document.getElementById("employeeSalary").value),
      performance: Number.parseInt(document.getElementById("employeePerformance").value),
      email: document.getElementById("employeeEmail").value,
      phone: document.getElementById("employeePhone").value,
      joinDate: document.getElementById("employeeJoinDate").value,
      attendance: [],
    }

    if (id) {
      StorageManager.update("employees", id, employee)
      Utils.logAudit("update", `Updated employee: ${employee.name}`, this.user.userId)
      Utils.showNotification("Employee updated successfully", "success")
    } else {
      StorageManager.create("employees", employee)
      Utils.logAudit("create", `Added employee: ${employee.name}`, this.user.userId)
      Utils.showNotification("Employee added successfully", "success")
    }

    closeModal("employeeModal")
    this.loadEmployees()
    this.loadStatistics()
  }

  editEmployee(id) {
    const employee = StorageManager.getById("employees", id)
    if (employee) {
      this.openEmployeeModal(employee)
    }
  }

  deleteEmployee(id) {
    if (confirm("Are you sure you want to delete this employee?")) {
      const employee = StorageManager.getById("employees", id)
      StorageManager.delete("employees", id)
      Utils.logAudit("delete", `Deleted employee: ${employee.name}`, this.user.userId)
      Utils.showNotification("Employee deleted successfully", "success")
      this.loadEmployees()
      this.loadStatistics()
    }
  }

  searchEmployees(searchTerm) {
    if (!searchTerm) {
      this.loadEmployees()
      return
    }

    const employees = StorageManager.search("employees", searchTerm, ["name", "position", "email"])
    this.loadEmployees(employees)
  }

  filterEmployees(shift) {
    if (!shift) {
      this.loadEmployees()
      return
    }

    const employees = StorageManager.filter("employees", (e) => e.shift === shift)
    this.loadEmployees(employees)
  }

  exportEmployees() {
    const employees = StorageManager.getAll("employees")
    Utils.exportToCSV(employees, "employees_" + new Date().toISOString().split("T")[0])
  }
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove("active")
}

let employeeManager
document.addEventListener("DOMContentLoaded", () => {
  employeeManager = new EmployeeManager()
})

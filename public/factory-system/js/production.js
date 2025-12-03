// Declare Utils and FullCalendar variables before using them
const Utils = {
  checkAuth: () => {
    // Placeholder for actual implementation
    return { username: "John Doe", role: "Admin" }
  },
  formatNumber: (num) => {
    // Placeholder for actual implementation
    return num.toString()
  },
  formatDate: (date) => {
    // Placeholder for actual implementation
    return date
  },
  logAudit: (action, message, userId) => {
    // Placeholder for actual implementation
    console.log(`Audit: ${action} by user ${userId} - ${message}`)
  },
  showNotification: (message, type) => {
    // Placeholder for actual implementation
    alert(`${type}: ${message}`)
  },
}

const FullCalendar = {
  Calendar: (el, options) => {
    // Placeholder for actual implementation
    return {
      render: () => {
        console.log("Calendar rendered")
      },
    }
  },
}

const StorageManager = {
  getAll: (key) => {
    // Placeholder for actual implementation
    return []
  },
  getById: (key, id) => {
    // Placeholder for actual implementation
    return null
  },
  update: (key, id, data) => {
    // Placeholder for actual implementation
    console.log(`Updated ${key} with id ${id}`)
  },
  create: (key, data) => {
    // Placeholder for actual implementation
    console.log(`Created ${key}`)
  },
  delete: (key, id) => {
    // Placeholder for actual implementation
    console.log(`Deleted ${key} with id ${id}`)
  },
  filter: (key, predicate) => {
    // Placeholder for actual implementation
    return []
  },
}

class ProductionManager {
  constructor() {
    this.user = Utils.checkAuth()
    if (this.user) {
      this.calendar = null
      this.initializeProduction()
    }
  }

  initializeProduction() {
    this.displayUserInfo()
    this.loadProductOptions()
    this.initializeCalendar()
    this.setupEventListeners()
    this.loadProductionSchedule()
  }

  displayUserInfo() {
    document.getElementById("currentUser").textContent = this.user.username
    document.getElementById("currentRole").textContent = this.user.role
  }

  loadProductOptions() {
    const select = document.getElementById("productionProduct")
    const products = StorageManager.getAll("finishedProducts")

    select.innerHTML = products.map((p) => `<option value="${p.id}">${p.name} - ${p.variant}</option>`).join("")
  }

  initializeCalendar() {
    const calendarEl = document.getElementById("calendar")
    const schedule = StorageManager.getAll("productionSchedule")

    this.calendar = new FullCalendar.Calendar(calendarEl, {
      initialView: "dayGridMonth",
      headerToolbar: {
        left: "prev,next today",
        center: "title",
        right: "dayGridMonth,timeGridWeek,listWeek",
      },
      events: schedule.map((s) => ({
        id: s.id,
        title: `${s.batchNumber} - ${s.product}`,
        start: s.date,
        color: this.getStatusColor(s.status),
      })),
      eventClick: (info) => {
        this.editProduction(info.event.id)
      },
    })

    this.calendar.render()
  }

  getStatusColor(status) {
    const colors = {
      scheduled: "#3b82f6",
      in_progress: "#f59e0b",
      quality_check: "#8b5cf6",
      completed: "#10b981",
    }
    return colors[status] || "#64748b"
  }

  setupEventListeners() {
    document.getElementById("addProductionBtn").addEventListener("click", () => {
      this.openProductionModal()
    })

    document.getElementById("productionForm").addEventListener("submit", (e) => {
      e.preventDefault()
      this.saveProduction()
    })

    document.getElementById("filterStatus").addEventListener("change", (e) => {
      this.filterProduction(e.target.value)
    })
  }

  loadProductionSchedule(schedule = null) {
    const tbody = document.getElementById("productionBody")
    const data = schedule || StorageManager.getAll("productionSchedule")

    if (data.length === 0) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align: center;">No production scheduled</td></tr>'
      return
    }

    tbody.innerHTML = data
      .map((prod) => {
        const statusBadge = this.getStatusBadge(prod.status)
        return `
                <tr>
                    <td>${prod.batchNumber}</td>
                    <td>${prod.product}</td>
                    <td>${Utils.formatNumber(prod.quantity)}</td>
                    <td>${Utils.formatDate(prod.date)}</td>
                    <td><span class="badge primary">${prod.shift}</span></td>
                    <td>${prod.machineUsed}</td>
                    <td>${statusBadge}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn-icon edit" onclick="productionManager.editProduction('${prod.id}')" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn-icon delete" onclick="productionManager.deleteProduction('${prod.id}')" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `
      })
      .join("")
  }

  getStatusBadge(status) {
    const badges = {
      scheduled: '<span class="badge primary">Scheduled</span>',
      in_progress: '<span class="badge warning">In Progress</span>',
      quality_check: '<span class="badge primary">Quality Check</span>',
      completed: '<span class="badge success">Completed</span>',
    }
    return badges[status] || status
  }

  openProductionModal(production = null) {
    const modal = document.getElementById("productionModal")
    const form = document.getElementById("productionForm")
    const title = document.getElementById("productionModalTitle")

    form.reset()

    if (production) {
      title.textContent = "Edit Production Schedule"
      document.getElementById("productionId").value = production.id
      document.getElementById("batchNumber").value = production.batchNumber
      document.getElementById("productionProduct").value = production.productId || ""
      document.getElementById("productionQuantity").value = production.quantity
      document.getElementById("productionDate").value = production.date
      document.getElementById("productionShift").value = production.shift
      document.getElementById("machineUsed").value = production.machineUsed
      document.getElementById("estimatedCost").value = production.estimatedCost
    } else {
      title.textContent = "Schedule Production"
      document.getElementById("batchNumber").value = "BATCH-" + Math.random().toString(36).substr(2, 9).toUpperCase()
    }

    modal.classList.add("active")
  }

  saveProduction() {
    const id = document.getElementById("productionId").value
    const productId = document.getElementById("productionProduct").value
    const product = StorageManager.getById("finishedProducts", productId)

    const production = {
      batchNumber: document.getElementById("batchNumber").value,
      product: product ? `${product.name} - ${product.variant}` : "",
      productId: productId,
      quantity: Number.parseInt(document.getElementById("productionQuantity").value),
      date: document.getElementById("productionDate").value,
      shift: document.getElementById("productionShift").value,
      machineUsed: document.getElementById("machineUsed").value,
      status: "scheduled",
      estimatedCost: Number.parseFloat(document.getElementById("estimatedCost").value),
      actualCost: 0,
      assignedEmployees: [],
    }

    if (id) {
      StorageManager.update("productionSchedule", id, production)
      Utils.logAudit("update", `Updated production: ${production.batchNumber}`, this.user.userId)
      Utils.showNotification("Production updated successfully", "success")
    } else {
      StorageManager.create("productionSchedule", production)
      Utils.logAudit("create", `Scheduled production: ${production.batchNumber}`, this.user.userId)
      Utils.showNotification("Production scheduled successfully", "success")
    }

    closeModal("productionModal")
    this.loadProductionSchedule()
    this.initializeCalendar()
  }

  editProduction(id) {
    const production = StorageManager.getById("productionSchedule", id)
    if (production) {
      this.openProductionModal(production)
    }
  }

  deleteProduction(id) {
    if (confirm("Are you sure you want to delete this production schedule?")) {
      const production = StorageManager.getById("productionSchedule", id)
      StorageManager.delete("productionSchedule", id)
      Utils.logAudit("delete", `Deleted production: ${production.batchNumber}`, this.user.userId)
      Utils.showNotification("Production deleted successfully", "success")
      this.loadProductionSchedule()
      this.initializeCalendar()
    }
  }

  filterProduction(status) {
    if (!status) {
      this.loadProductionSchedule()
      return
    }

    const schedule = StorageManager.filter("productionSchedule", (p) => p.status === status)
    this.loadProductionSchedule(schedule)
  }
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove("active")
}

let productionManager
document.addEventListener("DOMContentLoaded", () => {
  productionManager = new ProductionManager()
})

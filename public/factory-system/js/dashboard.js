// Dashboard Manager
import { Utils } from "@/utils"
import { Chart } from "@/components/ui/chart"
import { StorageManager } from "@/storage"

class DashboardManager {
  constructor() {
    this.user = Utils.checkAuth()
    if (this.user) {
      this.initializeDashboard()
    }
  }

  initializeDashboard() {
    this.displayUserInfo()
    this.loadStatistics()
    this.loadCharts()
    this.loadLowStockAlerts()
    this.loadRecentActivity()
  }

  displayUserInfo() {
    document.getElementById("currentUser").textContent = this.user.username
    document.getElementById("currentRole").textContent = this.user.role
  }

  loadStatistics() {
    // Today's Production
    const productionSchedule = StorageManager.getAll("productionSchedule")
    const today = new Date().toISOString().split("T")[0]
    const todayProduction = productionSchedule
      .filter((p) => p.date === today && p.status === "completed")
      .reduce((sum, p) => sum + p.quantity, 0)
    document.getElementById("todayProduction").textContent = Utils.formatNumber(todayProduction)

    // Inventory Count
    const rawMaterials = StorageManager.getAll("rawMaterials")
    const finishedProducts = StorageManager.getAll("finishedProducts")
    const totalInventory = rawMaterials.length + finishedProducts.length
    document.getElementById("inventoryCount").textContent = totalInventory

    // Pending Orders
    const orders = StorageManager.getAll("orders")
    const pendingOrders = orders.filter((o) => o.status === "pending").length
    document.getElementById("pendingOrders").textContent = pendingOrders

    // Active Employees
    const employees = StorageManager.getAll("employees")
    document.getElementById("activeEmployees").textContent = employees.length
  }

  loadCharts() {
    this.loadProductionChart()
    this.loadInventoryChart()
  }

  loadProductionChart() {
    const ctx = document.getElementById("productionChart")
    if (!ctx) return

    // Generate last 7 days data
    const labels = []
    const data = []

    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      labels.push(date.toLocaleDateString("en-US", { month: "short", day: "numeric" }))

      // Simulate production data
      data.push(Math.floor(Math.random() * 2000) + 1000)
    }

    new Chart(ctx, {
      type: "line",
      data: {
        labels: labels,
        datasets: [
          {
            label: "Production (Liters)",
            data: data,
            borderColor: "#2563eb",
            backgroundColor: "rgba(37, 99, 235, 0.1)",
            tension: 0.4,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    })
  }

  loadInventoryChart() {
    const ctx = document.getElementById("inventoryChart")
    if (!ctx) return

    const rawMaterials = StorageManager.getAll("rawMaterials")
    const categories = {}

    rawMaterials.forEach((material) => {
      if (!categories[material.category]) {
        categories[material.category] = 0
      }
      categories[material.category] += material.quantity
    })

    new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: Object.keys(categories).map((c) => c.charAt(0).toUpperCase() + c.slice(1)),
        datasets: [
          {
            data: Object.values(categories),
            backgroundColor: ["#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4"],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
          },
        },
      },
    })
  }

  loadLowStockAlerts() {
    const container = document.getElementById("lowStockAlerts")
    if (!container) return

    const rawMaterials = StorageManager.getAll("rawMaterials")
    const lowStock = rawMaterials.filter((m) => m.quantity <= m.reorderLevel)

    if (lowStock.length === 0) {
      container.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">No low stock alerts</p>'
      return
    }

    container.innerHTML = lowStock
      .map(
        (material) => `
            <div class="alert-item">
                <h4><i class="fas fa-exclamation-circle"></i> ${material.name}</h4>
                <p>Current: ${material.quantity} ${material.unit} | Reorder Level: ${material.reorderLevel} ${material.unit}</p>
                <small>Supplier: ${material.supplier}</small>
            </div>
        `,
      )
      .join("")
  }

  loadRecentActivity() {
    const container = document.getElementById("recentActivity")
    if (!container) return

    const auditLogs = StorageManager.getAll("auditLogs")
    const recentLogs = auditLogs.slice(-10).reverse()

    if (recentLogs.length === 0) {
      container.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">No recent activity</p>'
      return
    }

    container.innerHTML = recentLogs
      .map(
        (log) => `
            <div class="activity-item">
                <p><i class="fas fa-circle" style="font-size: 8px; margin-right: 8px;"></i> ${log.description}</p>
                <small>${Utils.formatDateTime(log.timestamp)}</small>
            </div>
        `,
      )
      .join("")
  }
}

// Initialize dashboard
document.addEventListener("DOMContentLoaded", () => {
  new DashboardManager()
})

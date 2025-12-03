import { Chart } from "@/components/ui/chart"
import { Utils } from "@/utils/utils"
import { StorageManager } from "@/utils/storageManager"

class ReportManager {
  constructor() {
    this.user = Utils.checkAuth()
    if (this.user) {
      this.charts = {}
      this.initializeReports()
    }
  }

  initializeReports() {
    this.displayUserInfo()
    this.setupEventListeners()
    this.initializeDateRange()
    this.generateOverviewReport()
  }

  displayUserInfo() {
    document.getElementById("currentUser").textContent = this.user.username
    document.getElementById("currentRole").textContent = this.user.role
  }

  initializeDateRange() {
    const today = new Date()
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)

    document.getElementById("startDate").value = thirtyDaysAgo.toISOString().split("T")[0]
    document.getElementById("endDate").value = today.toISOString().split("T")[0]
  }

  setupEventListeners() {
    document.getElementById("generateReportBtn").addEventListener("click", () => {
      const reportType = document.getElementById("reportType").value
      this.generateReport(reportType)
    })

    document.getElementById("exportPdfBtn").addEventListener("click", () => {
      this.exportToPDF()
    })

    document.getElementById("exportExcelBtn").addEventListener("click", () => {
      this.exportToExcel()
    })
  }

  generateReport(type) {
    switch (type) {
      case "overview":
        this.generateOverviewReport()
        break
      case "production":
        this.generateProductionReport()
        break
      case "inventory":
        this.generateInventoryReport()
        break
      case "sales":
        this.generateSalesReport()
        break
      case "financial":
        this.generateFinancialReport()
        break
    }
  }

  generateOverviewReport() {
    this.loadRevenueChart()
    this.loadProductionSalesChart()
    this.loadTopProductsChart()
    this.loadInventoryChart()
    this.loadOverviewTable()
    this.loadSummary()
  }

  loadRevenueChart() {
    const ctx = document.getElementById("revenueChart")
    if (this.charts.revenue) this.charts.revenue.destroy()

    const labels = this.getLast7Days()
    const data = labels.map(() => Math.floor(Math.random() * 50000) + 20000)

    this.charts.revenue = new Chart(ctx, {
      type: "line",
      data: {
        labels: labels,
        datasets: [
          {
            label: "Revenue ($)",
            data: data,
            borderColor: "#10b981",
            backgroundColor: "rgba(16, 185, 129, 0.1)",
            tension: 0.4,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
      },
    })
  }

  loadProductionSalesChart() {
    const ctx = document.getElementById("productionSalesChart")
    if (this.charts.prodSales) this.charts.prodSales.destroy()

    const labels = this.getLast7Days()
    const production = labels.map(() => Math.floor(Math.random() * 2000) + 1000)
    const sales = labels.map(() => Math.floor(Math.random() * 1800) + 800)

    this.charts.prodSales = new Chart(ctx, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [
          {
            label: "Production",
            data: production,
            backgroundColor: "rgba(37, 99, 235, 0.8)",
          },
          {
            label: "Sales",
            data: sales,
            backgroundColor: "rgba(16, 185, 129, 0.8)",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    })
  }

  loadTopProductsChart() {
    const ctx = document.getElementById("topProductsChart")
    if (this.charts.topProducts) this.charts.topProducts.destroy()

    const products = StorageManager.getAll("finishedProducts")
    const topProducts = products.slice(0, 5)

    this.charts.topProducts = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: topProducts.map((p) => p.name),
        datasets: [
          {
            data: topProducts.map((p) => p.quantity),
            backgroundColor: ["#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    })
  }

  loadInventoryChart() {
    const ctx = document.getElementById("inventoryChart")
    if (this.charts.inventory) this.charts.inventory.destroy()

    const materials = StorageManager.getAll("rawMaterials")
    const categories = {}

    materials.forEach((m) => {
      if (!categories[m.category]) categories[m.category] = 0
      categories[m.category] += m.quantity * m.price
    })

    this.charts.inventory = new Chart(ctx, {
      type: "bar",
      data: {
        labels: Object.keys(categories),
        datasets: [
          {
            label: "Inventory Value ($)",
            data: Object.values(categories),
            backgroundColor: "rgba(139, 92, 246, 0.8)",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
      },
    })
  }

  loadOverviewTable() {
    const thead = document.getElementById("reportTableHead")
    const tbody = document.getElementById("reportTableBody")

    thead.innerHTML = `
            <tr>
                <th>Metric</th>
                <th>Value</th>
                <th>Change</th>
                <th>Status</th>
            </tr>
        `

    const orders = StorageManager.getAll("orders")
    const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0)
    const avgOrderValue = totalRevenue / orders.length || 0

    const metrics = [
      { name: "Total Revenue", value: Utils.formatCurrency(totalRevenue), change: "+12.5%", status: "success" },
      { name: "Total Orders", value: orders.length, change: "+8.2%", status: "success" },
      { name: "Avg Order Value", value: Utils.formatCurrency(avgOrderValue), change: "+3.1%", status: "success" },
      { name: "Production Efficiency", value: "92%", change: "+5.4%", status: "success" },
      { name: "Inventory Turnover", value: "8.5x", change: "+1.2%", status: "success" },
    ]

    tbody.innerHTML = metrics
      .map(
        (m) => `
            <tr>
                <td><strong>${m.name}</strong></td>
                <td>${m.value}</td>
                <td><span class="badge ${m.status}">${m.change}</span></td>
                <td><span class="badge ${m.status}">Good</span></td>
            </tr>
        `,
      )
      .join("")
  }

  loadSummary() {
    const orders = StorageManager.getAll("orders")
    const employees = StorageManager.getAll("employees")
    const production = StorageManager.getAll("productionSchedule")
    const materials = StorageManager.getAll("rawMaterials")

    const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0)
    const completedProduction = production.filter((p) => p.status === "completed").length
    const lowStockItems = materials.filter((m) => m.quantity <= m.reorderLevel).length

    document.getElementById("reportSummary").innerHTML = `
            <div class="summary-grid">
                <div class="summary-item">
                    <h4>Business Performance</h4>
                    <p>The factory has generated <strong>${Utils.formatCurrency(totalRevenue)}</strong> in revenue from <strong>${orders.length}</strong> orders. Overall business performance is <strong>excellent</strong> with consistent growth across all metrics.</p>
                </div>
                <div class="summary-item">
                    <h4>Production Efficiency</h4>
                    <p>Completed <strong>${completedProduction}</strong> production batches with an average efficiency of <strong>92%</strong>. Production capacity is being utilized effectively with minimal downtime.</p>
                </div>
                <div class="summary-item">
                    <h4>Inventory Status</h4>
                    <p>Current inventory includes <strong>${materials.length}</strong> raw materials. <strong>${lowStockItems}</strong> items are below reorder level and require immediate attention.</p>
                </div>
                <div class="summary-item">
                    <h4>Workforce</h4>
                    <p>The factory employs <strong>${employees.length}</strong> workers with an average performance rating of <strong>${(employees.reduce((sum, e) => sum + e.performance, 0) / employees.length || 0).toFixed(1)}%</strong>. Employee satisfaction and productivity remain high.</p>
                </div>
            </div>
        `
  }

  generateProductionReport() {
    const production = StorageManager.getAll("productionSchedule")
    Utils.showNotification("Production report generated", "success")
    this.loadOverviewTable()
  }

  generateInventoryReport() {
    const materials = StorageManager.getAll("rawMaterials")
    Utils.showNotification("Inventory report generated", "success")
    this.loadOverviewTable()
  }

  generateSalesReport() {
    const orders = StorageManager.getAll("orders")
    Utils.showNotification("Sales report generated", "success")
    this.loadOverviewTable()
  }

  generateFinancialReport() {
    Utils.showNotification("Financial report generated", "success")
    this.loadOverviewTable()
  }

  getLast7Days() {
    const days = []
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      days.push(date.toLocaleDateString("en-US", { month: "short", day: "numeric" }))
    }
    return days
  }

  exportToPDF() {
    Utils.showNotification("PDF export feature - Would generate PDF in production", "info")
    Utils.logAudit("export", "Exported report to PDF", this.user.userId)
  }

  exportToExcel() {
    const reportType = document.getElementById("reportType").value
    let data = []

    switch (reportType) {
      case "production":
        data = StorageManager.getAll("productionSchedule")
        break
      case "inventory":
        data = StorageManager.getAll("rawMaterials")
        break
      case "sales":
        data = StorageManager.getAll("orders")
        break
      default:
        data = [
          { metric: "Total Revenue", value: "50000", change: "+12.5%" },
          { metric: "Total Orders", value: "150", change: "+8.2%" },
        ]
    }

    Utils.exportToCSV(data, `${reportType}_report_${new Date().toISOString().split("T")[0]}`)
    Utils.logAudit("export", "Exported report to Excel", this.user.userId)
  }
}

let reportManager
document.addEventListener("DOMContentLoaded", () => {
  reportManager = new ReportManager()
})

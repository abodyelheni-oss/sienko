// Utility Functions
class Utils {
  static formatDate(dateString) {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  static formatDateTime(dateString) {
    const date = new Date(dateString)
    return date.toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  static formatCurrency(amount) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  static formatNumber(number) {
    return new Intl.NumberFormat("en-US").format(number)
  }

  static generateId() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0
      const v = c === "x" ? r : (r & 0x3) | 0x8
      return v.toString(16)
    })
  }

  static showNotification(message, type = "info") {
    const notification = document.getElementById("notification")
    if (notification) {
      notification.textContent = message
      notification.className = `notification ${type} show`

      setTimeout(() => {
        notification.classList.remove("show")
      }, 3000)
    }
  }

  static checkAuth() {
    const currentUser = sessionStorage.getItem("currentUser")
    if (!currentUser) {
      window.location.href = "index.html"
      return null
    }
    return JSON.parse(currentUser)
  }

  static hasPermission(requiredRole) {
    const user = this.checkAuth()
    if (!user) return false

    const roleHierarchy = {
      admin: 3,
      manager: 2,
      employee: 1,
    }

    return roleHierarchy[user.role] >= roleHierarchy[requiredRole]
  }

  static logout() {
    const user = JSON.parse(sessionStorage.getItem("currentUser"))
    if (user) {
      this.logAudit("logout", `User ${user.username} logged out`, user.userId)
    }
    sessionStorage.removeItem("currentUser")
    window.location.href = "index.html"
  }

  static logAudit(action, description, userId) {
    const auditLogs = JSON.parse(localStorage.getItem("auditLogs") || "[]")
    auditLogs.push({
      id: this.generateId(),
      action,
      description,
      userId,
      timestamp: new Date().toISOString(),
    })
    localStorage.setItem("auditLogs", JSON.stringify(auditLogs))
  }

  static exportToCSV(data, filename) {
    if (!data || data.length === 0) {
      this.showNotification("No data to export", "warning")
      return
    }

    const headers = Object.keys(data[0])
    let csv = headers.join(",") + "\n"

    data.forEach((row) => {
      const values = headers.map((header) => {
        const value = row[header]
        return typeof value === "string" && value.includes(",") ? `"${value}"` : value
      })
      csv += values.join(",") + "\n"
    })

    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${filename}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  static debounce(func, wait) {
    let timeout
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout)
        func(...args)
      }
      clearTimeout(timeout)
      timeout = setTimeout(later, wait)
    }
  }

  static validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  static validatePhone(phone) {
    const re = /^[\d\s\-+$$$$]+$/
    return re.test(phone)
  }

  static truncate(str, length) {
    if (str.length <= length) return str
    return str.substring(0, length) + "..."
  }

  static getRandomColor() {
    const colors = ["#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#ec4899", "#14b8a6"]
    return colors[Math.floor(Math.random() * colors.length)]
  }
}

// Global event listeners
document.addEventListener("DOMContentLoaded", () => {
  // Check authentication for protected pages
  if (
    !window.location.pathname.includes("index.html") &&
    window.location.pathname !== "/" &&
    !window.location.pathname.includes("factory-system/index.html")
  ) {
    Utils.checkAuth()
  }

  // Logout button
  const logoutBtn = document.getElementById("logoutBtn")
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      Utils.logout()
    })
  }

  // Mobile menu toggle
  const mobileMenuToggle = document.getElementById("mobileMenuToggle")
  const sidebar = document.getElementById("sidebar")
  if (mobileMenuToggle && sidebar) {
    mobileMenuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("active")
    })
  }

  // Language switcher
  const langBtns = document.querySelectorAll(".lang-btn")
  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang
      document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"))
      btn.classList.add("active")

      const html = document.documentElement
      html.setAttribute("lang", lang)
      html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr")

      localStorage.setItem("preferredLanguage", lang)
    })
  })

  // Load saved language preference
  const savedLang = localStorage.getItem("preferredLanguage")
  if (savedLang) {
    const html = document.documentElement
    html.setAttribute("lang", savedLang)
    html.setAttribute("dir", savedLang === "ar" ? "rtl" : "ltr")

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === savedLang)
    })
  }
})

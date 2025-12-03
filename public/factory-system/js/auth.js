// Authentication System
class AuthManager {
  constructor() {
    this.initializeDemoData()
    this.initializeEventListeners()
  }

  initializeDemoData() {
    // Initialize demo users if not exists
    if (!localStorage.getItem("users")) {
      const demoUsers = [
        {
          id: this.generateId(),
          username: "admin",
          password: this.hashPassword("admin123"),
          email: "admin@soapflow.com",
          role: "admin",
          created_at: new Date().toISOString(),
        },
        {
          id: this.generateId(),
          username: "manager",
          password: this.hashPassword("manager123"),
          email: "manager@soapflow.com",
          role: "manager",
          created_at: new Date().toISOString(),
        },
        {
          id: this.generateId(),
          username: "employee",
          password: this.hashPassword("employee123"),
          email: "employee@soapflow.com",
          role: "employee",
          created_at: new Date().toISOString(),
        },
      ]
      localStorage.setItem("users", JSON.stringify(demoUsers))
    }
  }

  initializeEventListeners() {
    // Tab switching
    const tabBtns = document.querySelectorAll(".tab-btn")
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.tab
        this.switchTab(tab)
      })
    })

    // Login form
    const loginForm = document.getElementById("loginForm")
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault()
        this.handleLogin()
      })
    }

    // Register form
    const registerForm = document.getElementById("registerForm")
    if (registerForm) {
      registerForm.addEventListener("submit", (e) => {
        e.preventDefault()
        this.handleRegister()
      })
    }

    // Language switcher
    const langBtns = document.querySelectorAll(".lang-btn")
    langBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.dataset.lang
        this.switchLanguage(lang)
      })
    })
  }

  switchTab(tab) {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.remove("active")
    })
    document.querySelector(`[data-tab="${tab}"]`).classList.add("active")

    document.querySelectorAll(".auth-form").forEach((form) => {
      form.classList.remove("active")
    })
    document.getElementById(`${tab}Form`).classList.add("active")
  }

  handleLogin() {
    const username = document.getElementById("loginUsername").value.trim()
    const password = document.getElementById("loginPassword").value
    const rememberMe = document.getElementById("rememberMe").checked

    if (!username || !password) {
      this.showNotification("Please fill in all fields", "error")
      return
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const user = users.find((u) => u.username === username)

    if (!user) {
      this.showNotification("User not found", "error")
      return
    }

    if (user.password !== this.hashPassword(password)) {
      this.showNotification("Incorrect password", "error")
      return
    }

    // Successful login
    const session = {
      userId: user.id,
      username: user.username,
      role: user.role,
      email: user.email,
      loginTime: new Date().toISOString(),
    }

    sessionStorage.setItem("currentUser", JSON.stringify(session))

    if (rememberMe) {
      localStorage.setItem("rememberedUser", username)
    }

    // Log audit
    this.logAudit("login", `User ${username} logged in`, user.id)

    this.showNotification("Login successful!", "success")

    setTimeout(() => {
      window.location.href = "dashboard.html"
    }, 1000)
  }

  handleRegister() {
    const username = document.getElementById("regUsername").value.trim()
    const email = document.getElementById("regEmail").value.trim()
    const password = document.getElementById("regPassword").value
    const confirmPassword = document.getElementById("regConfirmPassword").value
    const role = document.getElementById("regRole").value

    // Validation
    if (!username || !email || !password || !confirmPassword) {
      this.showNotification("Please fill in all fields", "error")
      return
    }

    if (password.length < 6) {
      this.showNotification("Password must be at least 6 characters", "error")
      return
    }

    if (password !== confirmPassword) {
      this.showNotification("Passwords do not match", "error")
      return
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]")

    // Check if username exists
    if (users.some((u) => u.username === username)) {
      this.showNotification("Username already exists", "error")
      return
    }

    // Check if email exists
    if (users.some((u) => u.email === email)) {
      this.showNotification("Email already exists", "error")
      return
    }

    // Create new user
    const newUser = {
      id: this.generateId(),
      username,
      email,
      password: this.hashPassword(password),
      role,
      created_at: new Date().toISOString(),
    }

    users.push(newUser)
    localStorage.setItem("users", JSON.stringify(users))

    this.showNotification("Registration successful! Please login.", "success")

    // Switch to login tab
    setTimeout(() => {
      this.switchTab("login")
      document.getElementById("loginUsername").value = username
    }, 1500)
  }

  hashPassword(password) {
    // Simple hash for demo purposes (use bcrypt in production)
    let hash = 0
    for (let i = 0; i < password.length; i++) {
      const char = password.charCodeAt(i)
      hash = (hash << 5) - hash + char
      hash = hash & hash
    }
    return hash.toString()
  }

  generateId() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0
      const v = c === "x" ? r : (r & 0x3) | 0x8
      return v.toString(16)
    })
  }

  logAudit(action, description, userId) {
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

  switchLanguage(lang) {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.remove("active")
    })
    document.querySelector(`[data-lang="${lang}"]`).classList.add("active")

    const html = document.documentElement
    html.setAttribute("lang", lang)
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr")

    localStorage.setItem("preferredLanguage", lang)

    // Update text content based on language (implement translations if needed)
  }

  showNotification(message, type) {
    const notification = document.getElementById("notification")
    notification.textContent = message
    notification.className = `notification ${type} show`

    setTimeout(() => {
      notification.classList.remove("show")
    }, 3000)
  }
}

// Initialize authentication
document.addEventListener("DOMContentLoaded", () => {
  new AuthManager()
})

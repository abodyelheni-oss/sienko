const Utils = {
  checkAuth: () => {
    // Placeholder for authentication check logic
    return { username: "John Doe", role: "Admin" }
  },
  formatCurrency: (amount) => {
    // Placeholder for currency formatting logic
    return `$${amount.toFixed(2)}`
  },
  formatDate: (date) => {
    // Placeholder for date formatting logic
    return new Date(date).toLocaleDateString()
  },
  logAudit: (action, message, userId) => {
    // Placeholder for audit logging logic
    console.log(`${action} - ${message} by user ${userId}`)
  },
  showNotification: (message, type) => {
    // Placeholder for notification logic
    console.log(`${type} notification: ${message}`)
  },
  exportToCSV: (data, filename) => {
    // Placeholder for CSV export logic
    console.log(`Exporting data to ${filename}.csv`)
  },
}

const StorageManager = {
  getAll: (key) => {
    // Placeholder for getting all data logic
    return JSON.parse(localStorage.getItem(key)) || []
  },
  getById: (key, id) => {
    // Placeholder for getting data by ID logic
    const data = JSON.parse(localStorage.getItem(key)) || []
    return data.find((item) => item.id === id)
  },
  create: (key, item) => {
    // Placeholder for creating data logic
    const data = JSON.parse(localStorage.getItem(key)) || []
    data.push(item)
    localStorage.setItem(key, JSON.stringify(data))
  },
  update: (key, id, item) => {
    // Placeholder for updating data logic
    const data = JSON.parse(localStorage.getItem(key)) || []
    const index = data.findIndex((i) => i.id === id)
    if (index !== -1) {
      data[index] = item
      localStorage.setItem(key, JSON.stringify(data))
    }
  },
  delete: (key, id) => {
    // Placeholder for deleting data logic
    const data = JSON.parse(localStorage.getItem(key)) || []
    const updatedData = data.filter((item) => item.id !== id)
    localStorage.setItem(key, JSON.stringify(updatedData))
  },
  search: (key, searchTerm, fields) => {
    // Placeholder for searching data logic
    const data = JSON.parse(localStorage.getItem(key)) || []
    return data.filter((item) => fields.some((field) => item[field].includes(searchTerm)))
  },
  filter: (key, condition) => {
    // Placeholder for filtering data logic
    const data = JSON.parse(localStorage.getItem(key)) || []
    return data.filter(condition)
  },
}

class OrderManager {
  constructor() {
    this.user = Utils.checkAuth()
    if (this.user) {
      this.initializeOrders()
    }
  }

  initializeOrders() {
    this.displayUserInfo()
    this.setupEventListeners()
    this.loadOrders()
  }

  displayUserInfo() {
    document.getElementById("currentUser").textContent = this.user.username
    document.getElementById("currentRole").textContent = this.user.role
  }

  setupEventListeners() {
    document.getElementById("addOrderBtn").addEventListener("click", () => {
      this.openOrderModal()
    })

    document.getElementById("orderForm").addEventListener("submit", (e) => {
      e.preventDefault()
      this.saveOrder()
    })

    document.getElementById("addItemBtn").addEventListener("click", () => {
      this.addOrderItem()
    })

    document.getElementById("searchOrders").addEventListener("input", (e) => {
      this.searchOrders(e.target.value)
    })

    document.getElementById("filterStatus").addEventListener("change", (e) => {
      this.filterOrders(e.target.value)
    })

    document.getElementById("exportOrdersBtn").addEventListener("click", () => {
      this.exportOrders()
    })

    document.getElementById("orderItems").addEventListener("change", () => {
      this.calculateTotal()
    })
  }

  loadOrders(orders = null) {
    const tbody = document.getElementById("ordersBody")
    const data = orders || StorageManager.getAll("orders")

    if (data.length === 0) {
      tbody.innerHTML = '<tr><td colspan="9" style="text-align: center;">No orders found</td></tr>'
      return
    }

    tbody.innerHTML = data
      .map((order) => {
        const statusBadge = this.getStatusBadge(order.status)
        const paymentBadge = this.getPaymentBadge(order.paymentStatus)
        const productsCount = order.products.length

        return `
                <tr>
                    <td>${order.orderNumber}</td>
                    <td>${order.client}</td>
                    <td>${productsCount} item(s)</td>
                    <td>${Utils.formatCurrency(order.totalAmount)}</td>
                    <td>${Utils.formatDate(order.orderDate)}</td>
                    <td>${Utils.formatDate(order.deliveryDate)}</td>
                    <td>${statusBadge}</td>
                    <td>${paymentBadge}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn-icon edit" onclick="orderManager.viewOrder('${order.id}')" title="View">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn-icon delete" onclick="orderManager.deleteOrder('${order.id}')" title="Delete">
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
      pending: '<span class="badge warning">Pending</span>',
      in_production: '<span class="badge primary">In Production</span>',
      shipped: '<span class="badge primary">Shipped</span>',
      delivered: '<span class="badge success">Delivered</span>',
    }
    return badges[status] || status
  }

  getPaymentBadge(status) {
    const badges = {
      unpaid: '<span class="badge danger">Unpaid</span>',
      paid: '<span class="badge success">Paid</span>',
      partial: '<span class="badge warning">Partial</span>',
    }
    return badges[status] || status
  }

  openOrderModal(order = null) {
    const modal = document.getElementById("orderModal")
    const form = document.getElementById("orderForm")
    const title = document.getElementById("orderModalTitle")

    form.reset()
    document.getElementById("orderItems").innerHTML = ""

    if (order) {
      title.textContent = "View Order"
      document.getElementById("orderId").value = order.id
      document.getElementById("orderNumber").value = order.orderNumber
      document.getElementById("clientName").value = order.client
      document.getElementById("orderDate").value = order.orderDate.split("T")[0]
      document.getElementById("deliveryDate").value = order.deliveryDate.split("T")[0]

      order.products.forEach((product) => {
        this.addOrderItem(product)
      })
    } else {
      title.textContent = "New Order"
      document.getElementById("orderNumber").value = "ORD-" + Math.random().toString(36).substr(2, 9).toUpperCase()
      this.addOrderItem()
    }

    this.loadProductOptions()
    this.calculateTotal()
    modal.classList.add("active")
  }

  addOrderItem(product = null) {
    const container = document.getElementById("orderItems")
    const item = document.createElement("div")
    item.className = "order-item"

    item.innerHTML = `
            <select class="product-select" required>
                <option value="">Select Product</option>
            </select>
            <input type="number" class="quantity-input" placeholder="Qty" min="1" value="${product ? product.quantity : 1}" required>
            <button type="button" class="btn-icon delete" onclick="this.parentElement.remove(); orderManager.calculateTotal()">
                <i class="fas fa-trash"></i>
            </button>
        `

    container.appendChild(item)
    this.loadProductOptions()

    if (product) {
      item.querySelector(".product-select").value = product.productId
    }
  }

  loadProductOptions() {
    const products = StorageManager.getAll("finishedProducts")
    const selects = document.querySelectorAll(".product-select")

    selects.forEach((select) => {
      const currentValue = select.value
      select.innerHTML =
        '<option value="">Select Product</option>' +
        products
          .map((p) => `<option value="${p.id}" data-price="${p.price}">${p.name} - ${p.variant} ($${p.price})</option>`)
          .join("")
      if (currentValue) select.value = currentValue
    })
  }

  calculateTotal() {
    const items = document.querySelectorAll(".order-item")
    let total = 0

    items.forEach((item) => {
      const select = item.querySelector(".product-select")
      const quantity = Number.parseFloat(item.querySelector(".quantity-input").value) || 0
      const price = Number.parseFloat(select.selectedOptions[0]?.dataset.price) || 0
      total += price * quantity
    })

    document.getElementById("totalAmount").textContent = Utils.formatCurrency(total)
    return total
  }

  saveOrder() {
    const id = document.getElementById("orderId").value
    const items = document.querySelectorAll(".order-item")
    const products = []

    items.forEach((item) => {
      const select = item.querySelector(".product-select")
      const quantity = Number.parseInt(item.querySelector(".quantity-input").value)
      const productId = select.value
      const price = Number.parseFloat(select.selectedOptions[0]?.dataset.price)
      const product = StorageManager.getById("finishedProducts", productId)

      if (product) {
        products.push({
          productId,
          name: `${product.name} - ${product.variant}`,
          quantity,
          price,
        })
      }
    })

    const order = {
      orderNumber: document.getElementById("orderNumber").value,
      client: document.getElementById("clientName").value,
      products,
      totalAmount: this.calculateTotal(),
      orderDate: new Date(document.getElementById("orderDate").value).toISOString(),
      deliveryDate: new Date(document.getElementById("deliveryDate").value).toISOString(),
      status: "pending",
      paymentStatus: "unpaid",
    }

    if (id) {
      StorageManager.update("orders", id, order)
      Utils.logAudit("update", `Updated order: ${order.orderNumber}`, this.user.userId)
      Utils.showNotification("Order updated successfully", "success")
    } else {
      StorageManager.create("orders", order)
      Utils.logAudit("create", `Created order: ${order.orderNumber}`, this.user.userId)
      Utils.showNotification("Order created successfully", "success")
    }

    closeModal("orderModal")
    this.loadOrders()
  }

  viewOrder(id) {
    const order = StorageManager.getById("orders", id)
    if (order) {
      this.openOrderModal(order)
    }
  }

  deleteOrder(id) {
    if (confirm("Are you sure you want to delete this order?")) {
      const order = StorageManager.getById("orders", id)
      StorageManager.delete("orders", id)
      Utils.logAudit("delete", `Deleted order: ${order.orderNumber}`, this.user.userId)
      Utils.showNotification("Order deleted successfully", "success")
      this.loadOrders()
    }
  }

  searchOrders(searchTerm) {
    if (!searchTerm) {
      this.loadOrders()
      return
    }

    const orders = StorageManager.search("orders", searchTerm, ["orderNumber", "client"])
    this.loadOrders(orders)
  }

  filterOrders(status) {
    if (!status) {
      this.loadOrders()
      return
    }

    const orders = StorageManager.filter("orders", (o) => o.status === status)
    this.loadOrders(orders)
  }

  exportOrders() {
    const orders = StorageManager.getAll("orders")
    Utils.exportToCSV(orders, "orders_" + new Date().toISOString().split("T")[0])
  }
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove("active")
}

let orderManager
document.addEventListener("DOMContentLoaded", () => {
  orderManager = new OrderManager()
})

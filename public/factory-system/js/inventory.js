// Import or declare the Utils variable here
const Utils = {
  checkAuth: () => {
    // Placeholder for actual authentication check
    return { username: "John Doe", role: "Admin" }
  },
  formatNumber: (num) => {
    // Placeholder for actual number formatting
    return num.toString()
  },
  formatCurrency: (amount) => {
    // Placeholder for actual currency formatting
    return amount.toString()
  },
  formatDate: (date) => {
    // Placeholder for actual date formatting
    return date
  },
  logAudit: (action, message, userId) => {
    // Placeholder for actual audit logging
    console.log(`${action} by ${userId}: ${message}`)
  },
  showNotification: (message, type) => {
    // Placeholder for actual notification showing
    console.log(`${type} notification: ${message}`)
  },
  exportToCSV: (data, filename) => {
    // Placeholder for actual CSV export
    console.log(`Exporting ${data.length} items to ${filename}.csv`)
  },
}

// Import or declare the StorageManager variable here
const StorageManager = {
  getAll: (type) => {
    // Placeholder for actual data retrieval
    return []
  },
  create: (type, item) => {
    // Placeholder for actual data creation
    console.log(`Creating ${type}:`, item)
  },
  update: (type, id, item) => {
    // Placeholder for actual data update
    console.log(`Updating ${type} with id ${id}:`, item)
  },
  delete: (type, id) => {
    // Placeholder for actual data deletion
    console.log(`Deleting ${type} with id ${id}`)
  },
  search: (type, searchTerm, fields) => {
    // Placeholder for actual data search
    return []
  },
  filter: (type, condition) => {
    // Placeholder for actual data filtering
    return []
  },
  getById: (type, id) => {
    // Placeholder for actual data retrieval by id
    return null
  },
}

// Inventory Management System
class InventoryManager {
  constructor() {
    this.user = Utils.checkAuth()
    if (this.user) {
      this.initializeInventory()
    }
  }

  initializeInventory() {
    this.displayUserInfo()
    this.setupTabs()
    this.setupEventListeners()
    this.loadRawMaterials()
    this.loadFinishedProducts()
  }

  displayUserInfo() {
    document.getElementById("currentUser").textContent = this.user.username
    document.getElementById("currentRole").textContent = this.user.role
  }

  setupTabs() {
    const tabLinks = document.querySelectorAll(".tab-link")
    tabLinks.forEach((link) => {
      link.addEventListener("click", () => {
        const tabName = link.dataset.tab
        this.switchTab(tabName)
      })
    })
  }

  switchTab(tabName) {
    document.querySelectorAll(".tab-link").forEach((link) => {
      link.classList.remove("active")
    })
    document.querySelector(`[data-tab="${tabName}"]`).classList.add("active")

    document.querySelectorAll(".tab-content").forEach((content) => {
      content.classList.remove("active")
    })
    document.getElementById(tabName).classList.add("active")
  }

  setupEventListeners() {
    // Raw Materials
    document.getElementById("addRawMaterialBtn").addEventListener("click", () => {
      this.openRawMaterialModal()
    })

    document.getElementById("rawMaterialForm").addEventListener("submit", (e) => {
      e.preventDefault()
      this.saveRawMaterial()
    })

    document.getElementById("searchRawMaterials").addEventListener("input", (e) => {
      this.searchRawMaterials(e.target.value)
    })

    document.getElementById("filterCategory").addEventListener("change", (e) => {
      this.filterRawMaterials(e.target.value)
    })

    document.getElementById("exportRawMaterialsBtn").addEventListener("click", () => {
      this.exportRawMaterials()
    })

    // Finished Products
    document.getElementById("addFinishedProductBtn").addEventListener("click", () => {
      this.openFinishedProductModal()
    })

    document.getElementById("finishedProductForm").addEventListener("submit", (e) => {
      e.preventDefault()
      this.saveFinishedProduct()
    })

    document.getElementById("searchFinishedProducts").addEventListener("input", (e) => {
      this.searchFinishedProducts(e.target.value)
    })

    document.getElementById("exportFinishedProductsBtn").addEventListener("click", () => {
      this.exportFinishedProducts()
    })
  }

  // Raw Materials Methods
  loadRawMaterials(materials = null) {
    const tbody = document.getElementById("rawMaterialsBody")
    const data = materials || StorageManager.getAll("rawMaterials")

    if (data.length === 0) {
      tbody.innerHTML = '<tr><td colspan="9" style="text-align: center;">No raw materials found</td></tr>'
      return
    }

    tbody.innerHTML = data
      .map((material) => {
        const status =
          material.quantity <= material.reorderLevel
            ? '<span class="badge danger">Low Stock</span>'
            : '<span class="badge success">In Stock</span>'

        return `
                <tr>
                    <td>${material.name}</td>
                    <td><span class="badge primary">${material.category}</span></td>
                    <td>${Utils.formatNumber(material.quantity)}</td>
                    <td>${material.unit}</td>
                    <td>${Utils.formatNumber(material.reorderLevel)}</td>
                    <td>${material.supplier}</td>
                    <td>${Utils.formatCurrency(material.price)}</td>
                    <td>${status}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn-icon edit" onclick="inventoryManager.editRawMaterial('${material.id}')" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn-icon delete" onclick="inventoryManager.deleteRawMaterial('${material.id}')" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `
      })
      .join("")
  }

  openRawMaterialModal(material = null) {
    const modal = document.getElementById("rawMaterialModal")
    const form = document.getElementById("rawMaterialForm")
    const title = document.getElementById("rawMaterialModalTitle")

    form.reset()

    if (material) {
      title.textContent = "Edit Raw Material"
      document.getElementById("rawMaterialId").value = material.id
      document.getElementById("rawMaterialName").value = material.name
      document.getElementById("rawMaterialCategory").value = material.category
      document.getElementById("rawMaterialQuantity").value = material.quantity
      document.getElementById("rawMaterialUnit").value = material.unit
      document.getElementById("rawMaterialReorderLevel").value = material.reorderLevel
      document.getElementById("rawMaterialSupplier").value = material.supplier
      document.getElementById("rawMaterialPrice").value = material.price
    } else {
      title.textContent = "Add Raw Material"
    }

    modal.classList.add("active")
  }

  saveRawMaterial() {
    const id = document.getElementById("rawMaterialId").value
    const material = {
      name: document.getElementById("rawMaterialName").value,
      category: document.getElementById("rawMaterialCategory").value,
      quantity: Number.parseFloat(document.getElementById("rawMaterialQuantity").value),
      unit: document.getElementById("rawMaterialUnit").value,
      reorderLevel: Number.parseFloat(document.getElementById("rawMaterialReorderLevel").value),
      supplier: document.getElementById("rawMaterialSupplier").value,
      price: Number.parseFloat(document.getElementById("rawMaterialPrice").value),
      lastUpdated: new Date().toISOString(),
    }

    if (id) {
      StorageManager.update("rawMaterials", id, material)
      Utils.logAudit("update", `Updated raw material: ${material.name}`, this.user.userId)
      Utils.showNotification("Raw material updated successfully", "success")
    } else {
      StorageManager.create("rawMaterials", material)
      Utils.logAudit("create", `Added raw material: ${material.name}`, this.user.userId)
      Utils.showNotification("Raw material added successfully", "success")
    }

    closeModal("rawMaterialModal")
    this.loadRawMaterials()
  }

  editRawMaterial(id) {
    const material = StorageManager.getById("rawMaterials", id)
    if (material) {
      this.openRawMaterialModal(material)
    }
  }

  deleteRawMaterial(id) {
    if (confirm("Are you sure you want to delete this raw material?")) {
      const material = StorageManager.getById("rawMaterials", id)
      StorageManager.delete("rawMaterials", id)
      Utils.logAudit("delete", `Deleted raw material: ${material.name}`, this.user.userId)
      Utils.showNotification("Raw material deleted successfully", "success")
      this.loadRawMaterials()
    }
  }

  searchRawMaterials(searchTerm) {
    if (!searchTerm) {
      this.loadRawMaterials()
      return
    }

    const materials = StorageManager.search("rawMaterials", searchTerm, ["name", "category", "supplier"])
    this.loadRawMaterials(materials)
  }

  filterRawMaterials(category) {
    if (!category) {
      this.loadRawMaterials()
      return
    }

    const materials = StorageManager.filter("rawMaterials", (m) => m.category === category)
    this.loadRawMaterials(materials)
  }

  exportRawMaterials() {
    const materials = StorageManager.getAll("rawMaterials")
    Utils.exportToCSV(materials, "raw_materials_" + new Date().toISOString().split("T")[0])
  }

  // Finished Products Methods
  loadFinishedProducts(products = null) {
    const tbody = document.getElementById("finishedProductsBody")
    const data = products || StorageManager.getAll("finishedProducts")

    if (data.length === 0) {
      tbody.innerHTML = '<tr><td colspan="9" style="text-align: center;">No finished products found</td></tr>'
      return
    }

    tbody.innerHTML = data
      .map((product) => {
        const profitMargin = (((product.price - product.productionCost) / product.price) * 100).toFixed(1)

        return `
                <tr>
                    <td>${product.name}</td>
                    <td><span class="badge primary">${product.variant}</span></td>
                    <td>${Utils.formatNumber(product.quantity)}</td>
                    <td>${product.unit}</td>
                    <td>${Utils.formatCurrency(product.price)}</td>
                    <td>${Utils.formatCurrency(product.productionCost)}</td>
                    <td><span class="badge success">${profitMargin}%</span></td>
                    <td>${Utils.formatDate(product.lastProduced)}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn-icon edit" onclick="inventoryManager.editFinishedProduct('${product.id}')" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn-icon delete" onclick="inventoryManager.deleteFinishedProduct('${product.id}')" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `
      })
      .join("")
  }

  openFinishedProductModal(product = null) {
    const modal = document.getElementById("finishedProductModal")
    const form = document.getElementById("finishedProductForm")
    const title = document.getElementById("finishedProductModalTitle")

    form.reset()

    if (product) {
      title.textContent = "Edit Finished Product"
      document.getElementById("finishedProductId").value = product.id
      document.getElementById("finishedProductName").value = product.name
      document.getElementById("finishedProductVariant").value = product.variant
      document.getElementById("finishedProductQuantity").value = product.quantity
      document.getElementById("finishedProductUnit").value = product.unit
      document.getElementById("finishedProductPrice").value = product.price
      document.getElementById("finishedProductCost").value = product.productionCost
    } else {
      title.textContent = "Add Finished Product"
    }

    modal.classList.add("active")
  }

  saveFinishedProduct() {
    const id = document.getElementById("finishedProductId").value
    const product = {
      name: document.getElementById("finishedProductName").value,
      variant: document.getElementById("finishedProductVariant").value,
      quantity: Number.parseInt(document.getElementById("finishedProductQuantity").value),
      unit: document.getElementById("finishedProductUnit").value,
      price: Number.parseFloat(document.getElementById("finishedProductPrice").value),
      productionCost: Number.parseFloat(document.getElementById("finishedProductCost").value),
      lastProduced: new Date().toISOString(),
    }

    if (id) {
      StorageManager.update("finishedProducts", id, product)
      Utils.logAudit("update", `Updated finished product: ${product.name}`, this.user.userId)
      Utils.showNotification("Product updated successfully", "success")
    } else {
      StorageManager.create("finishedProducts", product)
      Utils.logAudit("create", `Added finished product: ${product.name}`, this.user.userId)
      Utils.showNotification("Product added successfully", "success")
    }

    closeModal("finishedProductModal")
    this.loadFinishedProducts()
  }

  editFinishedProduct(id) {
    const product = StorageManager.getById("finishedProducts", id)
    if (product) {
      this.openFinishedProductModal(product)
    }
  }

  deleteFinishedProduct(id) {
    if (confirm("Are you sure you want to delete this product?")) {
      const product = StorageManager.getById("finishedProducts", id)
      StorageManager.delete("finishedProducts", id)
      Utils.logAudit("delete", `Deleted finished product: ${product.name}`, this.user.userId)
      Utils.showNotification("Product deleted successfully", "success")
      this.loadFinishedProducts()
    }
  }

  searchFinishedProducts(searchTerm) {
    if (!searchTerm) {
      this.loadFinishedProducts()
      return
    }

    const products = StorageManager.search("finishedProducts", searchTerm, ["name", "variant"])
    this.loadFinishedProducts(products)
  }

  exportFinishedProducts() {
    const products = StorageManager.getAll("finishedProducts")
    Utils.exportToCSV(products, "finished_products_" + new Date().toISOString().split("T")[0])
  }
}

// Global modal closer
function closeModal(modalId) {
  document.getElementById(modalId).classList.remove("active")
}

// Initialize inventory manager
let inventoryManager
document.addEventListener("DOMContentLoaded", () => {
  inventoryManager = new InventoryManager()
})

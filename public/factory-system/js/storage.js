// Data Storage Manager
class StorageManager {
  constructor() {
    this.initializeData()
  }

  initializeData() {
    this.initializeRawMaterials()
    this.initializeFinishedProducts()
    this.initializeProductionSchedule()
    this.initializeOrders()
    this.initializeEmployees()
  }

  initializeRawMaterials() {
    if (!localStorage.getItem("rawMaterials")) {
      const materials = [
        {
          id: this.generateId(),
          name: "Coconut Oil",
          category: "oils",
          quantity: 500,
          unit: "kg",
          reorderLevel: 100,
          supplier: "Natural Oils Co.",
          price: 5.5,
          lastUpdated: new Date().toISOString(),
        },
        {
          id: this.generateId(),
          name: "Palm Oil",
          category: "oils",
          quantity: 300,
          unit: "kg",
          reorderLevel: 80,
          supplier: "Palm Suppliers Inc.",
          price: 4.2,
          lastUpdated: new Date().toISOString(),
        },
        {
          id: this.generateId(),
          name: "Sodium Hydroxide",
          category: "surfactants",
          quantity: 150,
          unit: "kg",
          reorderLevel: 50,
          supplier: "Chemical Solutions Ltd.",
          price: 2.8,
          lastUpdated: new Date().toISOString(),
        },
        {
          id: this.generateId(),
          name: "Lavender Fragrance",
          category: "fragrances",
          quantity: 45,
          unit: "liters",
          reorderLevel: 20,
          supplier: "Essence Aromas",
          price: 15.0,
          lastUpdated: new Date().toISOString(),
        },
        {
          id: this.generateId(),
          name: "Lemon Fragrance",
          category: "fragrances",
          quantity: 35,
          unit: "liters",
          reorderLevel: 20,
          supplier: "Essence Aromas",
          price: 12.5,
          lastUpdated: new Date().toISOString(),
        },
        {
          id: this.generateId(),
          name: "Distilled Water",
          category: "water",
          quantity: 2000,
          unit: "liters",
          reorderLevel: 500,
          supplier: "Pure Water Systems",
          price: 0.5,
          lastUpdated: new Date().toISOString(),
        },
        {
          id: this.generateId(),
          name: "Glycerin",
          category: "additives",
          quantity: 80,
          unit: "liters",
          reorderLevel: 30,
          supplier: "Chemical Solutions Ltd.",
          price: 8.0,
          lastUpdated: new Date().toISOString(),
        },
        {
          id: this.generateId(),
          name: "Vitamin E",
          category: "additives",
          quantity: 25,
          unit: "kg",
          reorderLevel: 10,
          supplier: "Health Additives Co.",
          price: 45.0,
          lastUpdated: new Date().toISOString(),
        },
      ]
      localStorage.setItem("rawMaterials", JSON.stringify(materials))
    }
  }

  initializeFinishedProducts() {
    if (!localStorage.getItem("finishedProducts")) {
      const products = [
        {
          id: this.generateId(),
          name: "Lavender Liquid Soap",
          variant: "lavender",
          quantity: 500,
          unit: "bottles",
          price: 12.99,
          productionCost: 5.5,
          lastProduced: new Date().toISOString(),
        },
        {
          id: this.generateId(),
          name: "Lemon Fresh Liquid Soap",
          variant: "lemon",
          quantity: 450,
          unit: "bottles",
          price: 11.99,
          productionCost: 5.2,
          lastProduced: new Date().toISOString(),
        },
        {
          id: this.generateId(),
          name: "Antibacterial Liquid Soap",
          variant: "antibacterial",
          quantity: 300,
          unit: "bottles",
          price: 15.99,
          productionCost: 7.0,
          lastProduced: new Date().toISOString(),
        },
        {
          id: this.generateId(),
          name: "Sensitive Skin Liquid Soap",
          variant: "sensitive",
          quantity: 200,
          unit: "bottles",
          price: 14.99,
          productionCost: 6.5,
          lastProduced: new Date().toISOString(),
        },
      ]
      localStorage.setItem("finishedProducts", JSON.stringify(products))
    }
  }

  initializeProductionSchedule() {
    if (!localStorage.getItem("productionSchedule")) {
      const schedule = [
        {
          id: this.generateId(),
          batchNumber: "BATCH-001",
          product: "Lavender Liquid Soap",
          quantity: 1000,
          date: new Date().toISOString().split("T")[0],
          shift: "morning",
          assignedEmployees: [],
          status: "scheduled",
          machineUsed: "Machine A",
          estimatedCost: 5500,
          actualCost: 0,
        },
      ]
      localStorage.setItem("productionSchedule", JSON.stringify(schedule))
    }
  }

  initializeOrders() {
    if (!localStorage.getItem("orders")) {
      const orders = [
        {
          id: this.generateId(),
          orderNumber: "ORD-001",
          client: "Retail Stores Inc.",
          products: [
            { productId: "1", name: "Lavender Liquid Soap", quantity: 100, price: 12.99 },
            { productId: "2", name: "Lemon Fresh Liquid Soap", quantity: 150, price: 11.99 },
          ],
          totalAmount: 3097.5,
          status: "pending",
          orderDate: new Date().toISOString(),
          deliveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          paymentStatus: "unpaid",
        },
      ]
      localStorage.setItem("orders", JSON.stringify(orders))
    }
  }

  initializeEmployees() {
    if (!localStorage.getItem("employees")) {
      const employees = [
        {
          id: this.generateId(),
          name: "John Smith",
          position: "Production Manager",
          shift: "morning",
          salary: 4500,
          attendance: [],
          performance: 95,
          joinDate: "2023-01-15",
          email: "john.smith@soapflow.com",
          phone: "+1-555-0101",
        },
        {
          id: this.generateId(),
          name: "Sarah Johnson",
          position: "Quality Control",
          shift: "afternoon",
          salary: 3800,
          attendance: [],
          performance: 92,
          joinDate: "2023-03-20",
          email: "sarah.johnson@soapflow.com",
          phone: "+1-555-0102",
        },
        {
          id: this.generateId(),
          name: "Michael Brown",
          position: "Machine Operator",
          shift: "morning",
          salary: 3200,
          attendance: [],
          performance: 88,
          joinDate: "2023-05-10",
          email: "michael.brown@soapflow.com",
          phone: "+1-555-0103",
        },
        {
          id: this.generateId(),
          name: "Emily Davis",
          position: "Packaging Supervisor",
          shift: "afternoon",
          salary: 3500,
          attendance: [],
          performance: 90,
          joinDate: "2023-02-28",
          email: "emily.davis@soapflow.com",
          phone: "+1-555-0104",
        },
      ]
      localStorage.setItem("employees", JSON.stringify(employees))
    }
  }

  // CRUD Operations
  static getAll(collection) {
    return JSON.parse(localStorage.getItem(collection) || "[]")
  }

  static getById(collection, id) {
    const items = this.getAll(collection)
    return items.find((item) => item.id === id)
  }

  static create(collection, item) {
    const items = this.getAll(collection)
    item.id = this.generateId()
    items.push(item)
    localStorage.setItem(collection, JSON.stringify(items))
    return item
  }

  static update(collection, id, updatedItem) {
    const items = this.getAll(collection)
    const index = items.findIndex((item) => item.id === id)
    if (index !== -1) {
      items[index] = { ...items[index], ...updatedItem, id }
      localStorage.setItem(collection, JSON.stringify(items))
      return items[index]
    }
    return null
  }

  static delete(collection, id) {
    const items = this.getAll(collection)
    const filtered = items.filter((item) => item.id !== id)
    localStorage.setItem(collection, JSON.stringify(filtered))
    return filtered.length < items.length
  }

  static search(collection, searchTerm, fields) {
    const items = this.getAll(collection)
    const lowerSearch = searchTerm.toLowerCase()

    return items.filter((item) => {
      return fields.some((field) => {
        const value = item[field]
        return value && value.toString().toLowerCase().includes(lowerSearch)
      })
    })
  }

  static filter(collection, filterFn) {
    const items = this.getAll(collection)
    return items.filter(filterFn)
  }

  generateId() {
    return Math.random().toString(36).substr(2, 9)
  }
}

// Initialize storage
document.addEventListener("DOMContentLoaded", () => {
  new StorageManager()
})

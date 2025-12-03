// Translation System
const translations = {
  en: {
    // Authentication
    login: "Login",
    register: "Register",
    username: "Username",
    password: "Password",
    email: "Email",
    confirmPassword: "Confirm Password",
    role: "Role",
    rememberMe: "Remember me",
    welcomeBack: "Welcome Back",
    createAccount: "Create Account",

    // Roles
    admin: "Admin",
    manager: "Manager",
    employee: "Employee",

    // Navigation
    dashboard: "Dashboard",
    inventory: "Inventory",
    production: "Production",
    orders: "Orders",
    employees: "Employees",
    reports: "Reports",
    logout: "Logout",

    // Dashboard
    todayProduction: "Today's Production",
    inventoryItems: "Inventory Items",
    pendingOrders: "Pending Orders",
    activeEmployees: "Active Employees",
    productionTrends: "Production Trends",
    inventoryStatus: "Inventory Status",
    lowStockAlerts: "Low Stock Alerts",
    recentActivity: "Recent Activity",
    quickActions: "Quick Actions",

    // Common
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    add: "Add",
    search: "Search",
    filter: "Filter",
    export: "Export",
    loading: "Loading...",
    noData: "No data available",
    success: "Success",
    error: "Error",
    warning: "Warning",
  },
  ar: {
    // Authentication
    login: "تسجيل الدخول",
    register: "إنشاء حساب",
    username: "اسم المستخدم",
    password: "كلمة المرور",
    email: "البريد الإلكتروني",
    confirmPassword: "تأكيد كلمة المرور",
    role: "الدور",
    rememberMe: "تذكرني",
    welcomeBack: "مرحباً بعودتك",
    createAccount: "إنشاء حساب جديد",

    // Roles
    admin: "مدير",
    manager: "مشرف",
    employee: "موظف",

    // Navigation
    dashboard: "لوحة التحكم",
    inventory: "المخزون",
    production: "الإنتاج",
    orders: "الطلبات",
    employees: "الموظفون",
    reports: "التقارير",
    logout: "تسجيل الخروج",

    // Dashboard
    todayProduction: "إنتاج اليوم",
    inventoryItems: "عناصر المخزون",
    pendingOrders: "الطلبات المعلقة",
    activeEmployees: "الموظفون النشطون",
    productionTrends: "اتجاهات الإنتاج",
    inventoryStatus: "حالة المخزون",
    lowStockAlerts: "تنبيهات المخزون المنخفض",
    recentActivity: "النشاط الأخير",
    quickActions: "إجراءات سريعة",

    // Common
    save: "حفظ",
    cancel: "إلغاء",
    delete: "حذف",
    edit: "تعديل",
    add: "إضافة",
    search: "بحث",
    filter: "تصفية",
    export: "تصدير",
    loading: "جاري التحميل...",
    noData: "لا توجد بيانات",
    success: "نجاح",
    error: "خطأ",
    warning: "تحذير",
  },
}

function translate(key, lang = "en") {
  return translations[lang][key] || key
}

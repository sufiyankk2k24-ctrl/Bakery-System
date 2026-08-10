import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth.js';

// Auth View
import LoginView from '../views/auth/LoginView.vue';

// Customer Views
import HomeView from '../views/customer/HomeView.vue';
import ShopView from '../views/customer/ShopView.vue';
import ProductView from '../views/customer/ProductView.vue';
import CheckoutView from '../views/customer/CheckoutView.vue';
import OrderSuccessView from '../views/customer/OrderSuccessView.vue';
import CustomerProfileView from '../views/customer/CustomerProfileView.vue';

// Admin Views
import DashboardView from '../views/admin/DashboardView.vue';
import ProductsView from '../views/admin/ProductsView.vue';
import InventoryView from '../views/admin/InventoryView.vue';
import OrdersView from '../views/admin/OrdersView.vue';

const routes = [
  { path: '/login', name: 'Login', component: LoginView },

  // Customer Routes
  { path: '/', name: 'Home', component: HomeView },
  { path: '/shop', name: 'Shop', component: ShopView },
  { path: '/product/:id', name: 'ProductDetail', component: ProductView },
  { path: '/checkout', name: 'Checkout', component: CheckoutView },
  { path: '/order-success/:id', name: 'OrderSuccess', component: OrderSuccessView },
  { path: '/profile', name: 'CustomerProfile', component: CustomerProfileView },

  // Admin ERP Command Center Routes
  { path: '/admin', name: 'AdminDashboard', component: DashboardView, meta: { requiresAdmin: true } },
  { path: '/admin/products', name: 'AdminProducts', component: ProductsView, meta: { requiresAdmin: true } },
  { path: '/admin/inventory', name: 'AdminInventory', component: InventoryView, meta: { requiresAdmin: true } },
  { path: '/admin/orders', name: 'AdminOrders', component: OrdersView, meta: { requiresAdmin: true } }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  }
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  if (to.meta.requiresAdmin && !authStore.isAdmin) {
    next('/login');
  } else {
    next();
  }
});

export default router;

<template>
  <aside class="w-64 bg-stone-900 border-r border-stone-800 flex flex-col justify-between p-4 min-h-screen sticky top-0 h-screen z-30 text-stone-200">
    <!-- Top Header -->
    <div class="space-y-6">
      <div class="flex items-center space-x-3 px-2">
        <div class="w-10 h-10 rounded-xl bg-amber-600 p-0.5 shadow-md flex items-center justify-center text-white text-lg font-bold">
          🍰
        </div>
        <div>
          <span class="font-serif text-base font-bold text-white tracking-tight block leading-tight">Kaka Khel Bakery</span>
          <span class="text-[10px] text-amber-400 font-mono uppercase tracking-widest block mt-0.5">Admin Hub</span>
        </div>
      </div>

      <!-- Navigation Links -->
      <nav class="space-y-1">
        <router-link
          v-for="(item, index) in navItems"
          :key="index"
          :to="item.to"
          class="flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all group"
          :class="$route.path === item.to ? 'bg-amber-600 text-white font-bold shadow-md' : 'text-stone-400 hover:text-white hover:bg-stone-800'"
        >
          <component :is="item.icon" class="w-4 h-4 transition-transform group-hover:scale-105" />
          <span>{{ item.label }}</span>
        </router-link>
      </nav>
    </div>

    <!-- Bottom User Profile & Back to Storefront -->
    <div class="space-y-3 pt-4 border-t border-stone-800">
      <router-link
        to="/"
        class="w-full flex items-center justify-center space-x-2 px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-xs font-semibold text-amber-400 hover:bg-amber-600 hover:text-white transition-colors"
      >
        <Store class="w-4 h-4" />
        <span>View Customer Storefront</span>
      </router-link>

      <div class="flex items-center justify-between px-2 pt-1 text-xs text-stone-400">
        <div class="flex items-center space-x-2">
          <div class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></div>
          <span class="font-mono text-[11px]">System Active</span>
        </div>
        <button @click="authStore.logout(); $router.push('/login')" class="hover:text-red-400" title="Sign Out">
          <LogOut class="w-4 h-4" />
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { useAuthStore } from '../../stores/auth.js';
import {
  LayoutDashboard,
  Package,
  Boxes,
  BookOpen,
  ShoppingBag,
  Calculator,
  Users,
  UserCheck,
  Truck,
  DollarSign,
  TrendingUp,
  Store,
  LogOut
} from 'lucide-vue-next';

const authStore = useAuthStore();

const navItems = [
  { to: '/admin', label: 'Admin Dashboard', icon: LayoutDashboard },
  { to: '/admin/orders', label: 'Orders & Deliveries', icon: ShoppingBag },
  { to: '/admin/products', label: 'Products & Pricing', icon: Package },
  { to: '/admin/inventory', label: 'Stock Inventory', icon: Boxes }
];
</script>

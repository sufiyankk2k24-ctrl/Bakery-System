<template>
  <div class="flex min-h-screen bg-stone-100 text-stone-800">
    <Sidebar />

    <main class="flex-1 p-6 sm:p-8 space-y-8 overflow-y-auto max-w-7xl">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <span class="text-xs uppercase tracking-widest text-amber-700 font-semibold">Store Management</span>
          <h1 class="font-serif text-3xl font-bold text-stone-900">Kaka Khel Bakery Dashboard</h1>
        </div>
      </div>

      <!-- Low Stock Warning Banner -->
      <div v-if="inventoryStore.lowStockCount > 0" class="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between shadow-sm">
        <div class="flex items-center space-x-3">
          <AlertTriangle class="w-5 h-5 text-amber-700 animate-bounce" />
          <div>
            <h4 class="text-xs font-bold text-amber-900 uppercase tracking-wider">Low Raw Stock Warning</h4>
            <p class="text-xs text-stone-600">
              {{ inventoryStore.lowStockCount }} raw ingredients have reached minimum reorder threshold level.
            </p>
          </div>
        </div>
        <router-link to="/admin/inventory" class="px-3 py-1.5 rounded-xl bg-amber-600 text-white text-xs font-bold hover:bg-amber-700 shadow-sm">
          Reorder Stock
        </router-link>
      </div>

      <!-- KPI Metrics Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="bg-white p-5 rounded-2xl space-y-2 border border-stone-200 shadow-sm">
          <div class="flex items-center justify-between">
            <span class="text-xs text-stone-500 font-semibold">Daily Sales Today</span>
            <DollarSign class="w-4 h-4 text-amber-700" />
          </div>
          <p class="text-2xl font-bold text-stone-900">PKR 3,450.75</p>
          <span class="text-[11px] text-emerald-700 font-semibold">↑ +14.2% vs yesterday</span>
        </div>

        <div class="bg-white p-5 rounded-2xl space-y-2 border border-stone-200 shadow-sm">
          <div class="flex items-center justify-between">
            <span class="text-xs text-stone-500 font-semibold">Monthly Revenue</span>
            <TrendingUp class="w-4 h-4 text-emerald-700" />
          </div>
          <p class="text-2xl font-bold text-stone-900">PKR 84,250.00</p>
          <span class="text-[11px] text-emerald-700 font-semibold">↑ +22.8% vs last month</span>
        </div>

        <div class="bg-white p-5 rounded-2xl space-y-2 border border-stone-200 shadow-sm">
          <div class="flex items-center justify-between">
            <span class="text-xs text-stone-500 font-semibold">Active Orders</span>
            <ShoppingBag class="w-4 h-4 text-amber-700" />
          </div>
          <p class="text-2xl font-bold text-stone-900">12 Pending</p>
          <span class="text-[11px] text-amber-800 font-semibold">1,420 Completed</span>
        </div>

        <div class="bg-white p-5 rounded-2xl space-y-2 border border-stone-200 shadow-sm">
          <div class="flex items-center justify-between">
            <span class="text-xs text-stone-500 font-semibold">Net Profit Margin</span>
            <PieChart class="w-4 h-4 text-purple-700" />
          </div>
          <p class="text-2xl font-bold text-stone-900">38.8%</p>
          <span class="text-[11px] text-purple-700 font-semibold">PKR 32,680 Net Profit</span>
        </div>
      </div>

      <!-- Charts & Leaderboards Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <!-- Sales & Revenue Trend Chart -->
        <div class="lg:col-span-8 bg-white p-6 rounded-2xl space-y-4 border border-stone-200 shadow-sm">
          <div class="flex items-center justify-between border-b border-stone-100 pb-3">
            <h3 class="font-serif text-lg font-bold text-stone-900">Monthly Sales vs Operating Cost</h3>
            <span class="text-xs text-amber-800 font-mono font-semibold">2026 Fiscal Trend</span>
          </div>

          <!-- Bar Chart Visual -->
          <div class="h-64 flex items-end justify-between gap-3 pt-6 px-2 border-b border-stone-100 pb-4">
            <div v-for="(bar, i) in monthlyGraph" :key="i" class="flex-1 flex flex-col items-center gap-2 group">
              <div class="w-full flex items-end justify-center gap-1 h-48">
                <div
                  class="w-1/2 bg-amber-600 rounded-t-lg transition-all group-hover:bg-amber-700"
                  :style="{ height: `${(bar.revenue / 90000) * 100}%` }"
                  :title="`Revenue: $${bar.revenue}`"
                ></div>
                <div
                  class="w-1/2 bg-stone-300 rounded-t-lg transition-all group-hover:bg-stone-400"
                  :style="{ height: `${(bar.expenses / 90000) * 100}%` }"
                  :title="`Expenses: $${bar.expenses}`"
                ></div>
              </div>
              <span class="text-[10px] font-bold text-stone-500">{{ bar.label }}</span>
            </div>
          </div>

          <div class="flex items-center justify-center space-x-6 text-xs font-semibold pt-1">
            <span class="flex items-center text-amber-800">
              <span class="w-3 h-3 rounded-full bg-amber-600 mr-1.5"></span> Monthly Revenue
            </span>
            <span class="flex items-center text-stone-600">
              <span class="w-3 h-3 rounded-full bg-stone-300 mr-1.5"></span> Operating Cost & Ingredients
            </span>
          </div>
        </div>

        <!-- Best Sellers Leaderboard -->
        <div class="lg:col-span-4 bg-white p-6 rounded-2xl space-y-4 border border-stone-200 shadow-sm">
          <h3 class="font-serif text-lg font-bold text-stone-900 border-b border-stone-100 pb-3">Best Selling Products</h3>
          <div class="space-y-3">
            <div v-for="(prod, i) in bestSellers" :key="i" class="p-3 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between">
              <div>
                <span class="text-xs font-bold text-stone-900 block">{{ prod.name }}</span>
                <span class="text-[10px] text-amber-800 font-semibold">{{ prod.unitsSold }} Units Sold</span>
              </div>
              <span class="text-xs font-bold text-stone-900">PKR {{ prod.revenue.toLocaleString() }}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useInventoryStore } from '../../stores/inventory.js';
import Sidebar from '../../components/admin/Sidebar.vue';
import { DollarSign, TrendingUp, ShoppingBag, PieChart, Calculator, AlertTriangle } from 'lucide-vue-next';

const inventoryStore = useInventoryStore();

onMounted(() => {
  inventoryStore.fetchInventory();
});

const monthlyGraph = [
  { label: 'Jan', revenue: 62000, expenses: 38000 },
  { label: 'Feb', revenue: 68000, expenses: 41500 },
  { label: 'Mar', revenue: 74000, expenses: 45000 },
  { label: 'Apr', revenue: 71000, expenses: 43500 },
  { label: 'May', revenue: 79000, expenses: 48000 },
  { label: 'Jun', revenue: 82000, expenses: 50000 },
  { label: 'Jul', revenue: 84250, expenses: 51570 }
];

const bestSellers = [
  { name: 'Artisanal Royal Chocolate Cake', unitsSold: 340, revenue: 15300 },
  { name: 'French Butter Croissant', unitsSold: 1280, revenue: 5760 },
  { name: 'Sourdough Country Loaf', unitsSold: 620, revenue: 4960 },
  { name: 'Pistachio Raspberry Tart', unitsSold: 410, revenue: 3075 }
];
</script>

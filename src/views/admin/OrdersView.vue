<template>
  <div class="flex min-h-screen bg-stone-100 text-stone-800">
    <Sidebar />

    <main class="flex-1 p-6 sm:p-8 space-y-8 overflow-y-auto max-w-7xl">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <span class="text-xs uppercase tracking-widest text-amber-700 font-semibold">Kitchen Operations & Delivery</span>
          <h1 class="font-serif text-3xl font-bold text-stone-900">Order Pipeline</h1>
        </div>

        <div class="flex p-1 bg-stone-200 rounded-xl border border-stone-300 text-xs font-bold">
          <button
            @click="viewMode = 'kanban'"
            class="px-3 py-1.5 rounded-lg transition-all"
            :class="viewMode === 'kanban' ? 'bg-amber-600 text-white shadow-sm' : 'text-stone-700 hover:text-stone-900'"
          >
            Kanban Board
          </button>
          <button
            @click="viewMode = 'table'"
            class="px-3 py-1.5 rounded-lg transition-all"
            :class="viewMode === 'table' ? 'bg-amber-600 text-white shadow-sm' : 'text-stone-700 hover:text-stone-900'"
          >
            Table View
          </button>
        </div>
      </div>

      <!-- Kanban Pipeline Columns -->
      <div v-if="viewMode === 'kanban'" class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div v-for="statusCol in pipelineColumns" :key="statusCol" class="bg-white p-4 rounded-2xl space-y-4 border border-stone-200 shadow-sm">
          <div class="flex items-center justify-between border-b border-stone-100 pb-2">
            <h3 class="font-serif text-sm font-bold text-stone-900 uppercase tracking-wider">{{ statusCol }}</h3>
            <span class="w-6 h-6 rounded-full bg-amber-100 text-amber-900 text-xs font-bold flex items-center justify-center border border-amber-200">
              {{ getOrdersForStatus(statusCol).length }}
            </span>
          </div>

          <div class="space-y-3 min-h-[300px]">
            <div
              v-for="order in getOrdersForStatus(statusCol)"
              :key="order._id"
              class="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-3 shadow-sm"
            >
              <div class="flex justify-between items-center text-xs">
                <span class="font-mono font-bold text-amber-800">{{ order.orderNumber }}</span>
                <span class="text-[10px] text-stone-500 font-semibold">{{ order.orderType }}</span>
              </div>

              <div>
                <p class="text-xs font-bold text-stone-900">{{ order.customerName }}</p>
                <p class="text-[10px] text-stone-500">{{ order.items?.length || 0 }} Items • PKR {{ order.totalAmount?.toFixed(2) }}</p>
              </div>

              <!-- Status Action Buttons -->
              <div class="pt-2 border-t border-stone-200 flex items-center justify-between text-[11px]">
                <button
                  v-if="statusCol === 'Pending'"
                  @click="ordersStore.updateOrderStatus(order._id || order.id, 'Confirmed')"
                  class="w-full py-1.5 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-sm"
                >
                  ✓ Accept & Confirm
                </button>

                <button
                  v-else-if="statusCol === 'Confirmed'"
                  @click="ordersStore.updateOrderStatus(order._id || order.id, 'Preparing')"
                  class="w-full py-1.5 rounded-lg bg-amber-600 text-white font-bold hover:bg-amber-700 shadow-sm"
                >
                  👨‍🍳 Start Baking
                </button>

                <button
                  v-else-if="statusCol === 'Preparing'"
                  @click="ordersStore.updateOrderStatus(order._id || order.id, 'Ready')"
                  class="w-full py-1.5 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 shadow-sm"
                >
                  📦 Mark Ready
                </button>

                <button
                  v-else-if="statusCol === 'Ready'"
                  @click="ordersStore.updateOrderStatus(order._id || order.id, 'Completed')"
                  class="w-full py-1.5 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-sm"
                >
                  ✓ Complete Order
                </button>

                <span v-else class="text-emerald-700 font-bold">✓ Order Fulfilled</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Table View -->
      <div v-else class="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm">
        <table class="w-full text-left text-xs">
          <thead class="bg-stone-50 text-amber-900 uppercase tracking-wider font-bold border-b border-stone-200">
            <tr>
              <th class="p-4">Order ID</th>
              <th class="p-4">Customer</th>
              <th class="p-4">Fulfillment Type</th>
              <th class="p-4">Total Amount</th>
              <th class="p-4">Payment</th>
              <th class="p-4">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-100">
            <tr v-for="ord in ordersStore.orders" :key="ord._id" class="hover:bg-stone-50">
              <td class="p-4 font-mono font-bold text-amber-800">{{ ord.orderNumber }}</td>
              <td class="p-4 font-bold text-stone-900">{{ ord.customerName }}</td>
              <td class="p-4 text-stone-600">{{ ord.orderType }}</td>
              <td class="p-4 font-bold text-stone-900">PKR {{ ord.totalAmount?.toFixed(2) }}</td>
              <td class="p-4 text-emerald-700 font-semibold">{{ ord.paymentMethod }} (Paid)</td>
              <td class="p-4 font-bold text-amber-800">{{ ord.orderStatus }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useOrdersStore } from '../../stores/orders.js';
import Sidebar from '../../components/admin/Sidebar.vue';

const ordersStore = useOrdersStore();
const viewMode = ref('kanban');

const pipelineColumns = ['Pending', 'Confirmed', 'Preparing', 'Ready'];

onMounted(() => {
  ordersStore.fetchOrders();
});

const getOrdersForStatus = (status) => {
  return ordersStore.orders.filter(o => o.orderStatus === status);
};
</script>

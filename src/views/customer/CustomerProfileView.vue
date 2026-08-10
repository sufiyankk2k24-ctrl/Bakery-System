<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
    <div class="border-b border-stone-200 pb-4 flex items-center justify-between">
      <div>
        <span class="text-xs uppercase tracking-widest text-amber-700 font-semibold">Account Overview</span>
        <h1 class="font-serif text-3xl font-bold text-stone-900">Customer Profile</h1>
      </div>

      <!-- Loyalty Points Badge -->
      <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center space-x-3 shadow-sm">
        <Award class="w-8 h-8 text-amber-700" />
        <div>
          <span class="text-xs text-stone-500 block font-medium">Bakery Loyalty Balance</span>
          <span class="text-xl font-bold text-amber-800">{{ authStore.user?.loyaltyPoints || 120 }} Points</span>
        </div>
      </div>
    </div>

    <!-- Details Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Profile Card -->
      <div class="bg-white p-6 rounded-2xl space-y-4 border border-stone-200 shadow-sm">
        <div class="w-16 h-16 rounded-2xl bg-amber-600 text-white flex items-center justify-center font-bold text-2xl">
          {{ authStore.user?.name?.charAt(0) || 'C' }}
        </div>
        <div>
          <h3 class="font-bold text-lg text-stone-900">{{ authStore.user?.name || 'Valued Customer' }}</h3>
          <p class="text-xs text-stone-500">{{ authStore.user?.email || 'customer@bakery.com' }}</p>
          <span class="inline-block mt-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200 text-[10px] font-bold uppercase tracking-wider">
            Gold Patron Tier
          </span>
        </div>
      </div>

      <!-- Order History -->
      <div class="lg:col-span-2 bg-white p-6 rounded-2xl space-y-4 border border-stone-200 shadow-sm">
        <h3 class="font-serif text-xl font-bold text-stone-900">Order History</h3>
        
        <div class="space-y-3">
          <div v-for="ord in mockHistory" :key="ord.id" class="p-4 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between">
            <div>
              <span class="text-xs font-mono font-bold text-amber-800 block">{{ ord.id }}</span>
              <span class="text-xs text-stone-900 font-medium">{{ ord.items }}</span>
              <span class="text-[10px] text-stone-500 block">{{ ord.date }}</span>
            </div>
            <div class="text-right">
              <span class="text-xs font-bold text-stone-900 block">PKR {{ ord.total.toFixed(2) }}</span>
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                {{ ord.status }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '../../stores/auth.js';
import { Award } from 'lucide-vue-next';

const authStore = useAuthStore();

const mockHistory = [
  { id: 'KKB-94821', items: '1x Artisanal Royal Chocolate Cake, 2x Croissant', total: 51.70, date: 'Aug 07, 2026', status: 'Preparing' },
  { id: 'KKB-94822', items: '2x Sourdough Country Loaf', total: 16.80, date: 'Aug 05, 2026', status: 'Completed' }
];
</script>

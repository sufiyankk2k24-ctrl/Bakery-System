<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 overflow-hidden">
    <!-- Backdrop -->
    <div @click="$emit('close')" class="absolute inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity"></div>

    <div class="fixed inset-y-0 right-0 max-w-full flex pl-10">
      <div class="w-screen max-w-md bg-white border-l border-stone-200 shadow-2xl flex flex-col justify-between text-stone-800 p-6">
        <!-- Header -->
        <div class="flex items-center justify-between border-b border-stone-200 pb-4">
          <div class="flex items-center space-x-2">
            <ShoppingBag class="w-5 h-5 text-amber-700" />
            <h2 class="font-serif text-xl font-bold text-stone-900">Your Bakery Cart</h2>
            <span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-200">
              {{ cartStore.cartCount }}
            </span>
          </div>
          <button @click="$emit('close')" class="p-2 rounded-xl bg-stone-100 border border-stone-200 text-stone-500 hover:text-stone-900">
            <X class="w-5 h-5" />
          </button>
        </div>

        <!-- Delivery vs Pickup Mode -->
        <div class="my-4 p-1 bg-stone-100 rounded-xl border border-stone-200 grid grid-cols-2 text-xs font-bold">
          <button
            @click="cartStore.deliveryType = 'Home Delivery'"
            class="py-2 rounded-lg transition-all flex items-center justify-center space-x-1"
            :class="cartStore.deliveryType === 'Home Delivery' ? 'bg-amber-600 text-white shadow-sm' : 'text-stone-600 hover:text-stone-900'"
          >
            <Truck class="w-3.5 h-3.5" />
            <span>Home Delivery</span>
          </button>
          <button
            @click="cartStore.deliveryType = 'Store Pickup'"
            class="py-2 rounded-lg transition-all flex items-center justify-center space-x-1"
            :class="cartStore.deliveryType === 'Store Pickup' ? 'bg-amber-600 text-white shadow-sm' : 'text-stone-600 hover:text-stone-900'"
          >
            <Store class="w-3.5 h-3.5" />
            <span>Store Pickup</span>
          </button>
        </div>

        <!-- Cart Items List -->
        <div class="flex-1 overflow-y-auto space-y-4 my-2 pr-1">
          <div v-if="cartStore.items.length === 0" class="h-64 flex flex-col items-center justify-center text-center text-stone-400 space-y-3">
            <ShoppingBag class="w-12 h-12 opacity-30 text-amber-700" />
            <p class="text-sm font-medium">Your shopping cart is currently empty</p>
            <router-link
              to="/shop"
              @click="$emit('close')"
              class="px-4 py-2 rounded-xl bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold hover:bg-amber-200"
            >
              Browse Bakery Menu
            </router-link>
          </div>

          <div
            v-for="(item, idx) in cartStore.items"
            :key="idx"
            class="p-3.5 rounded-xl bg-stone-50 border border-stone-200 flex space-x-3 items-center"
          >
            <img :src="item.image" :alt="item.name" class="w-16 h-16 rounded-xl object-cover bg-stone-200" />
            
            <div class="flex-1 min-w-0">
              <h4 class="text-xs font-bold text-stone-900 truncate">{{ item.name }}</h4>
              <p class="text-[10px] text-amber-800 font-semibold">{{ item.size }}</p>
              <p v-if="item.customizations" class="text-[10px] text-stone-500 truncate italic">"{{ item.customizations }}"</p>
              <span class="text-xs font-bold text-stone-900 block mt-1">PKR {{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>

            <!-- Qty Counter -->
            <div class="flex items-center space-x-1.5 bg-white p-1 rounded-lg border border-stone-200 shadow-sm">
              <button @click="cartStore.updateQuantity(idx, -1)" class="w-6 h-6 rounded-md bg-stone-100 text-stone-700 font-bold flex items-center justify-center hover:bg-stone-200">
                -
              </button>
              <span class="text-xs font-bold text-stone-900 px-1">{{ item.quantity }}</span>
              <button @click="cartStore.updateQuantity(idx, 1)" class="w-6 h-6 rounded-md bg-stone-100 text-stone-700 font-bold flex items-center justify-center hover:bg-stone-200">
                +
              </button>
            </div>

            <button @click="cartStore.removeItem(idx)" class="text-stone-400 hover:text-red-600 p-1">
              <Trash2 class="w-4 h-4" />
            </button>
          </div>
        </div>

        <!-- Footer / Order Summary -->
        <div v-if="cartStore.items.length > 0" class="pt-4 border-t border-stone-200 space-y-3">
          <!-- Coupon Input -->
          <div class="flex space-x-2">
            <input
              v-model="couponCode"
              type="text"
              placeholder="Coupon Code (e.g. BAKERY20)"
              class="flex-1 px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 uppercase tracking-wider placeholder-stone-400 focus:outline-none focus:border-amber-600 focus:bg-white"
            />
            <button
              @click="handleApplyCoupon"
              class="px-3 py-2 rounded-xl bg-stone-100 text-amber-800 text-xs font-bold border border-stone-200 hover:bg-stone-200"
            >
              Apply
            </button>
          </div>
          <p v-if="couponMessage" class="text-[11px]" :class="couponSuccess ? 'text-emerald-700 font-semibold' : 'text-red-600'">
            {{ couponMessage }}
          </p>

          <!-- Totals -->
          <div class="space-y-1.5 text-xs text-stone-600 font-normal">
            <div class="flex justify-between">
              <span>Subtotal:</span>
              <span class="font-bold text-stone-900">PKR {{ cartStore.subtotal.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between">
              <span>Tax (5%):</span>
              <span class="text-stone-500">PKR {{ cartStore.tax.toFixed(2) }}</span>
            </div>
            <div v-if="cartStore.couponDiscountAmount > 0" class="flex justify-between text-emerald-700 font-semibold">
              <span>Coupon Discount (20%):</span>
              <span>-PKR {{ cartStore.couponDiscountAmount.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between text-sm font-bold text-stone-900 pt-2 border-t border-stone-200">
              <span>Grand Total:</span>
              <span class="text-amber-700 text-lg">PKR {{ cartStore.total.toFixed(2) }}</span>
            </div>
          </div>

          <router-link
            to="/checkout"
            @click="$emit('close')"
            class="w-full py-3.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-md flex items-center justify-center space-x-2 transition-transform active:scale-95"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight class="w-4 h-4" />
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useCartStore } from '../../stores/cart.js';
import { ShoppingBag, X, Trash2, Truck, Store, ArrowRight } from 'lucide-vue-next';

defineProps({
  isOpen: {
    type: Boolean,
    required: true
  }
});

defineEmits(['close']);

const cartStore = useCartStore();
const couponCode = ref('');
const couponMessage = ref('');
const couponSuccess = ref(false);

const handleApplyCoupon = () => {
  const res = cartStore.applyCoupon(couponCode.value);
  couponMessage.value = res.message;
  couponSuccess.value = res.success;
};
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
    <div class="border-b border-stone-200 pb-4">
      <span class="text-xs uppercase tracking-widest text-amber-700 font-semibold">Finalize Order</span>
      <h1 class="font-serif text-3xl font-bold text-stone-900">Kaka Khel Bakery Checkout</h1>
    </div>

    <div v-if="cartStore.items.length === 0" class="bg-white p-12 rounded-2xl border border-stone-200 text-center space-y-4 shadow-sm">
      <ShoppingBag class="w-12 h-12 text-amber-700 opacity-40 mx-auto" />
      <h2 class="font-serif text-xl font-bold text-stone-900">Your cart is empty</h2>
      <router-link to="/shop" class="inline-block px-6 py-3 rounded-xl bg-amber-600 text-white font-bold text-xs shadow-sm hover:bg-amber-700">
        Browse Bakery Menu
      </router-link>
    </div>

    <form v-else @submit.prevent="handlePlaceOrder" class="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <!-- Left Form Controls -->
      <div class="lg:col-span-7 space-y-6">
        <!-- Fulfillment Selection -->
        <div class="bg-white p-6 rounded-2xl space-y-4 border border-stone-200 shadow-sm">
          <h3 class="font-semibold text-sm text-stone-900 uppercase tracking-wider flex items-center space-x-2">
            <Truck class="w-4 h-4 text-amber-700" />
            <span>Fulfillment Preference</span>
          </h3>

          <div class="grid grid-cols-2 gap-3 text-xs font-bold">
            <button
              type="button"
              @click="cartStore.deliveryType = 'Home Delivery'"
              class="p-3.5 rounded-xl border transition-all flex items-center justify-center space-x-2"
              :class="cartStore.deliveryType === 'Home Delivery' ? 'bg-amber-600 text-white border-amber-600 shadow-sm' : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'"
            >
              <Truck class="w-4 h-4" />
              <span>Express Home Delivery</span>
            </button>

            <button
              type="button"
              @click="cartStore.deliveryType = 'Store Pickup'"
              class="p-3.5 rounded-xl border transition-all flex items-center justify-center space-x-2"
              :class="cartStore.deliveryType === 'Store Pickup' ? 'bg-amber-600 text-white border-amber-600 shadow-sm' : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'"
            >
              <Store class="w-4 h-4" />
              <span>Store Counter Pickup</span>
            </button>
          </div>
        </div>

        <!-- Contact Information -->
        <div class="bg-white p-6 rounded-2xl space-y-4 border border-stone-200 shadow-sm">
          <h3 class="font-semibold text-sm text-stone-900 uppercase tracking-wider">Customer Contact Details</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="text-xs font-semibold text-stone-700">Full Name</label>
              <input
                v-model="customerName"
                type="text"
                required
                class="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white"
              />
            </div>

            <div class="space-y-1">
              <label class="text-xs font-semibold text-stone-700">Phone Number</label>
              <input
                v-model="customerPhone"
                type="text"
                required
                class="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white"
              />
            </div>
          </div>

          <div class="space-y-1">
            <label class="text-xs font-semibold text-stone-700">Email Address (For Receipt & Invoice)</label>
            <input
              v-model="customerEmail"
              type="email"
              required
              class="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white"
            />
          </div>
        </div>

        <!-- Delivery Address (if Delivery) -->
        <div v-if="cartStore.deliveryType === 'Home Delivery'" class="bg-white p-6 rounded-2xl space-y-4 border border-stone-200 shadow-sm">
          <h3 class="font-semibold text-sm text-stone-900 uppercase tracking-wider">Delivery Address</h3>
          <div class="space-y-3">
            <input
              v-model="street"
              type="text"
              required
              placeholder="House / Street Address & Sector"
              class="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white"
            />
            <div class="grid grid-cols-3 gap-3">
              <input
                v-model="city"
                type="text"
                placeholder="City"
                class="px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900"
              />
              <input
                v-model="state"
                type="text"
                placeholder="State / Province"
                class="px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900"
              />
              <input
                v-model="zip"
                type="text"
                placeholder="Postal Code"
                class="px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900"
              />
            </div>
          </div>
        </div>

        <!-- Payment Selection -->
        <div class="bg-white p-6 rounded-2xl space-y-4 border border-stone-200 shadow-sm">
          <h3 class="font-semibold text-sm text-stone-900 uppercase tracking-wider">Payment Method</h3>
          <div class="grid grid-cols-3 gap-3">
            <button
              type="button"
              @click="paymentMethod = 'Card'"
              class="p-3 rounded-xl border text-xs font-bold flex flex-col items-center justify-center space-y-1"
              :class="paymentMethod === 'Card' ? 'bg-amber-50 text-amber-900 border-amber-600' : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'"
            >
              <CreditCard class="w-5 h-5" />
              <span>Credit / Debit Card</span>
            </button>

            <button
              type="button"
              @click="paymentMethod = 'Cash'"
              class="p-3 rounded-xl border text-xs font-bold flex flex-col items-center justify-center space-y-1"
              :class="paymentMethod === 'Cash' ? 'bg-amber-50 text-amber-900 border-amber-600' : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'"
            >
              <Banknote class="w-5 h-5" />
              <span>Cash on Delivery</span>
            </button>

            <button
              type="button"
              @click="paymentMethod = 'Loyalty Points'"
              class="p-3 rounded-xl border text-xs font-bold flex flex-col items-center justify-center space-y-1"
              :class="paymentMethod === 'Loyalty Points' ? 'bg-amber-50 text-amber-900 border-amber-600' : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'"
            >
              <Award class="w-5 h-5" />
              <span>Loyalty Points</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Right Summary Panel -->
      <div class="lg:col-span-5 space-y-6">
        <div class="bg-white p-6 rounded-2xl space-y-4 border border-stone-200 shadow-sm sticky top-28">
          <h3 class="font-serif text-lg font-bold text-stone-900 border-b border-stone-200 pb-3">Order Summary</h3>

          <!-- Items list -->
          <div class="space-y-3 max-h-60 overflow-y-auto pr-1">
            <div v-for="(item, idx) in cartStore.items" :key="idx" class="flex justify-between items-center text-xs">
              <div>
                <span class="font-bold text-stone-900 block">{{ item.name }} x {{ item.quantity }}</span>
                <span class="text-[10px] text-amber-700">{{ item.size }}</span>
              </div>
              <span class="font-bold text-stone-900">PKR {{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
          </div>

          <!-- Calculation breakdown -->
          <div class="pt-4 border-t border-stone-200 space-y-2 text-xs text-stone-600">
            <div class="flex justify-between">
              <span>Subtotal:</span>
              <span>PKR {{ cartStore.subtotal.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between">
              <span>Tax (5%):</span>
              <span>PKR {{ cartStore.tax.toFixed(2) }}</span>
            </div>
            <div v-if="cartStore.couponDiscountAmount > 0" class="flex justify-between text-emerald-700 font-bold">
              <span>Discount Applied:</span>
              <span>-PKR {{ cartStore.couponDiscountAmount.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between text-base font-bold text-stone-900 pt-2 border-t border-stone-200">
              <span>Grand Total:</span>
              <span class="text-amber-700">PKR {{ cartStore.total.toFixed(2) }}</span>
            </div>
          </div>

          <button
            type="submit"
            :disabled="isSubmitting"
            class="w-full py-3.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-md transition-transform active:scale-95 flex items-center justify-center space-x-2"
          >
            <span v-if="!isSubmitting">Confirm & Place Order</span>
            <span v-else>Processing Order...</span>
            <CheckCircle class="w-5 h-5" />
          </button>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '../../stores/cart.js';
import { useAuthStore } from '../../stores/auth.js';
import { useOrdersStore } from '../../stores/orders.js';
import { supabase } from '../../services/supabase.js';
import { ShoppingBag, Truck, Store, CreditCard, Banknote, Award, CheckCircle } from 'lucide-vue-next';

const router = useRouter();
const cartStore = useCartStore();
const authStore = useAuthStore();
const ordersStore = useOrdersStore();

const customerName = ref('');
const customerEmail = ref('');
const customerPhone = ref('');
const street = ref('Main Commercial Area');
const city = ref('Peshawar');
const state = ref('KPK');
const zip = ref('25000');
const paymentMethod = ref('Card');
const isSubmitting = ref(false);

onMounted(() => {
  if (authStore.user) {
    customerName.value = authStore.user.name || '';
    customerEmail.value = authStore.user.email || '';
    customerPhone.value = authStore.user.phone || '+92 (300) 555-BAKE';
  }
});

const handlePlaceOrder = async () => {
  isSubmitting.value = true;

  const payload = {
    items: cartStore.items,
    orderType: cartStore.deliveryType,
    customerName: customerName.value,
    customerEmail: customerEmail.value,
    customerPhone: customerPhone.value,
    deliveryAddress: { street: street.value, city: city.value, state: state.value, zip: zip.value },
    paymentMethod: paymentMethod.value,
    discount: cartStore.couponDiscountAmount
  };

  try {
    const { data, error } = await supabase
      .from('orders')
      .insert([payload])
      .select()
      .single();

    isSubmitting.value = false;

    if (error) throw error;

    if (data) {
      cartStore.clearCart();
      router.push(`/order-success/${data.orderNumber || data.id}`);
    }
  } catch (e) {
    console.error('Supabase insert failed', e);
    isSubmitting.value = false;
    alert('Failed to place order. Please check your connection and try again.');
  }
};
</script>

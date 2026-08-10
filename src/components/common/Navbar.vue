<template>
  <header class="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
      <!-- Logo -->
      <router-link to="/" class="flex items-center space-x-3 group">
        <div class="w-12 h-12 rounded-2xl bg-amber-600 p-0.5 shadow-md group-hover:scale-105 transition-transform duration-300 flex items-center justify-center text-white">
          <span class="text-2xl">🍰</span>
        </div>
        <div>
          <span class="font-serif text-2xl font-bold text-amber-950 tracking-tight block leading-none">
            Kaka Khel Bakery
          </span>
          <span class="block text-[10px] uppercase tracking-widest text-amber-700 font-sans font-semibold mt-1">
            Artisanal Breads & Sweets
          </span>
        </div>
      </router-link>

      <!-- Navigation Links -->
      <nav class="hidden md:flex items-center space-x-1 bg-stone-100 p-1.5 rounded-full border border-stone-200">
        <router-link
          to="/"
          class="px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
          :class="$route.path === '/' ? 'bg-amber-600 text-white font-semibold shadow-sm' : 'text-stone-700 hover:text-amber-800 hover:bg-stone-200/60'"
        >
          Home
        </router-link>
        <router-link
          to="/shop"
          class="px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
          :class="$route.path === '/shop' ? 'bg-amber-600 text-white font-semibold shadow-sm' : 'text-stone-700 hover:text-amber-800 hover:bg-stone-200/60'"
        >
          Bakery Menu
        </router-link>
        <router-link
          v-if="authStore.isAdmin"
          to="/admin"
          class="px-5 py-2 rounded-full text-sm font-medium bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200 transition-all flex items-center space-x-1.5 font-semibold"
        >
          <span>👨‍🍳 Admin POS & ERP</span>
        </router-link>
      </nav>

      <!-- Right Actions -->
      <div class="flex items-center space-x-3 sm:space-x-4">
        <!-- Wishlist -->
        <router-link
          to="/shop"
          class="relative p-2.5 rounded-xl bg-stone-100 border border-stone-200 text-stone-700 hover:text-rose-600 hover:border-stone-300 transition-colors"
          title="Wishlist"
        >
          <Heart class="w-5 h-5" />
          <span
            v-if="productsStore.wishlist.length > 0"
            class="absolute -top-1.5 -right-1.5 w-5 h-5 bg-rose-600 text-white font-bold text-xs rounded-full flex items-center justify-center shadow-md"
          >
            {{ productsStore.wishlist.length }}
          </span>
        </router-link>

        <!-- Cart Button -->
        <button
          @click="isCartOpen = true"
          class="relative flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold shadow-md transition-all hover:scale-105 active:scale-95"
        >
          <ShoppingBag class="w-5 h-5 text-white" />
          <span class="hidden sm:inline text-sm font-bold">PKR {{ cartStore.subtotal.toFixed(2) }}</span>
          <span
            v-if="cartStore.cartCount > 0"
            class="w-5 h-5 bg-amber-950 text-amber-200 font-bold text-xs rounded-full flex items-center justify-center ml-1"
          >
            {{ cartStore.cartCount }}
          </span>
        </button>

        <!-- Role / User Profile -->
        <div v-if="authStore.isAuthenticated" class="relative group">
          <button class="flex items-center space-x-2 p-1.5 rounded-xl bg-stone-100 border border-stone-200 hover:border-amber-500 transition-colors">
            <div class="w-8 h-8 rounded-lg bg-amber-600 text-white font-bold flex items-center justify-center">
              {{ authStore.user?.name?.charAt(0) || 'U' }}
            </div>
            <span class="hidden lg:inline text-xs font-semibold text-stone-800 max-w-[100px] truncate">
              {{ authStore.user?.name }}
            </span>
            <ChevronDown class="w-4 h-4 text-stone-500" />
          </button>

          <!-- Dropdown -->
          <div class="absolute right-0 mt-2 w-52 py-2 bg-white border border-stone-200 rounded-2xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
            <div class="px-4 py-2 border-b border-stone-100">
              <p class="text-xs font-semibold text-stone-900 truncate">{{ authStore.user?.name }}</p>
              <p class="text-[11px] text-amber-700 font-medium uppercase tracking-wider">{{ authStore.userSubRole }}</p>
            </div>
            <router-link to="/profile" class="flex items-center space-x-2 px-4 py-2 text-xs text-stone-700 hover:bg-amber-50 hover:text-amber-800">
              <User class="w-4 h-4" />
              <span>Customer Profile</span>
            </router-link>
            <router-link v-if="authStore.isAdmin" to="/admin" class="flex items-center space-x-2 px-4 py-2 text-xs text-amber-800 hover:bg-amber-50 font-semibold">
              <LayoutDashboard class="w-4 h-4" />
              <span>Admin Dashboard</span>
            </router-link>
            <button @click="logout" class="w-full text-left flex items-center space-x-2 px-4 py-2 text-xs text-red-600 hover:bg-red-50 border-t border-stone-100">
              <LogOut class="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        <router-link
          v-else
          to="/login"
          class="px-4 py-2.5 rounded-xl bg-stone-100 border border-stone-300 text-stone-800 font-medium text-sm hover:bg-amber-600 hover:text-white hover:border-amber-600 transition-all shadow-sm"
        >
          Sign In
        </router-link>
      </div>
    </div>
  </header>

  <!-- Cart Slide-Over Drawer -->
  <CartDrawer :is-open="isCartOpen" @close="isCartOpen = false" />
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth.js';
import { useCartStore } from '../../stores/cart.js';
import { useProductsStore } from '../../stores/products.js';
import { ShoppingBag, Heart, User, LayoutDashboard, LogOut, ChevronDown } from 'lucide-vue-next';
import CartDrawer from '../customer/CartDrawer.vue';

const router = useRouter();
const authStore = useAuthStore();
const cartStore = useCartStore();
const productsStore = useProductsStore();

const isCartOpen = ref(false);

const logout = () => {
  authStore.logout();
  router.push('/login');
};
</script>

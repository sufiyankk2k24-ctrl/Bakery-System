<template>
  <div class="min-h-screen bg-stone-100 flex items-center justify-center p-4 relative overflow-hidden">
    <div class="w-full max-w-md relative z-10 bg-white rounded-2xl p-8 border border-stone-200 shadow-xl space-y-6">
      <!-- Brand Logo Header -->
      <div class="text-center space-y-2">
        <div class="w-16 h-16 rounded-2xl bg-amber-600 p-0.5 mx-auto shadow-md flex items-center justify-center text-white text-3xl">
          🍰
        </div>
        <h1 class="font-serif text-3xl font-bold text-stone-900">
          Kaka Khel Bakery
        </h1>
        <p class="text-xs text-stone-500">Sign in to access your account or Admin Hub</p>
      </div>

      <!-- Role Selection Tabs -->
      <div class="grid grid-cols-2 p-1 bg-stone-100 rounded-xl border border-stone-200 text-xs font-bold">
        <button
          type="button"
          @click="selectedRole = 'customer'"
          class="py-2.5 rounded-lg transition-all flex items-center justify-center space-x-2"
          :class="selectedRole === 'customer' ? 'bg-amber-600 text-white shadow-sm font-bold' : 'text-stone-600 hover:text-stone-900'"
        >
          <span class="text-base">🍰</span>
          <span>Customer Portal</span>
        </button>

        <button
          type="button"
          @click="selectedRole = 'admin'"
          class="py-2.5 rounded-lg transition-all flex items-center justify-center space-x-2"
          :class="selectedRole === 'admin' ? 'bg-amber-800 text-white shadow-sm font-bold' : 'text-stone-600 hover:text-stone-900'"
        >
          <span class="text-base">👨‍🍳</span>
          <span>Admin Hub</span>
        </button>
      </div>

      <!-- Quick Demo Login Shortcuts -->
      <div class="p-3 rounded-xl bg-amber-50/60 border border-amber-200 space-y-2">
        <span class="text-[10px] font-bold text-amber-800 uppercase tracking-widest block text-center">
          ⚡ One-Click Demo Accounts (Instant Access)
        </span>
        <div class="grid grid-cols-2 gap-2">
          <button
            type="button"
            @click="quickDemoLogin('admin')"
            class="py-2 px-1 rounded-lg bg-amber-600 text-white font-bold text-[11px] hover:bg-amber-700 transition-all text-center shadow-sm"
          >
            Demo Admin
          </button>

          <button
            type="button"
            @click="quickDemoLogin('customer')"
            class="py-2 px-1 rounded-lg bg-emerald-600 text-white font-bold text-[11px] hover:bg-emerald-700 transition-all text-center shadow-sm"
          >
            Demo Customer
          </button>
        </div>
      </div>

      <!-- Login Form -->
      <form @submit.prevent="handleLogin" class="space-y-4">
        <div v-if="errorMessage" class="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold text-center">
          {{ errorMessage }}
        </div>

        <div class="space-y-1">
          <label class="text-xs font-bold text-stone-700 uppercase tracking-wider">Email Address</label>
          <div class="relative">
            <Mail class="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
            <input
              v-model="email"
              type="email"
              required
              placeholder="name@example.com"
              class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white"
            />
          </div>
        </div>

        <div class="space-y-1">
          <div class="flex justify-between">
            <label class="text-xs font-bold text-stone-700 uppercase tracking-wider">Password</label>
            <a href="#" class="text-xs text-amber-700 hover:underline">Forgot password?</a>
          </div>
          <div class="relative">
            <Lock class="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
            <input
              v-model="password"
              type="password"
              required
              placeholder="••••••••"
              class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white"
            />
          </div>
        </div>

        <button type="submit" class="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-colors flex items-center justify-center space-x-2 disabled:opacity-70" :disabled="isLoading">
          <span v-if="isLoading">Processing...</span>
          <span v-else>{{ isRegistering ? 'Create Account' : 'Secure Login' }}</span>
          <ArrowRight v-if="!isLoading" class="w-4 h-4" />
        </button>
      </form>

      <!-- Bottom toggle link -->
      <div class="text-center pt-2 border-t border-stone-100">
        <p class="text-xs text-stone-500">
          Don't have an account?
          <button @click="isRegistering = !isRegistering" class="text-amber-700 font-semibold hover:underline ml-1">
            Create Customer Account
          </button>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth.js';
import { Mail, Lock, ArrowRight } from 'lucide-vue-next';

const router = useRouter();
const authStore = useAuthStore();

const selectedRole = ref('customer');
const email = ref('customer@bakery.com');
const password = ref('password123');
const isLoading = ref(false);
const errorMessage = ref('');
const isRegistering = ref(false);

const handleLogin = async () => {
  isLoading.value = true;
  errorMessage.value = '';

  try {
    let res;
    if (isRegistering.value) {
      // In a real app we'd have name/phone fields, but for this demo we'll use defaults
      res = await authStore.register('New User', email.value, password.value, '+92 000 0000000', selectedRole.value);
    } else {
      res = await authStore.login(email.value, password.value, selectedRole.value);
    }
    
    isLoading.value = false;

    if (res.success) {
      if (authStore.isAdmin) {
        router.push('/admin');
      } else {
        router.push('/');
      }
    }
  } catch (err) {
    isLoading.value = false;
    errorMessage.value = err.message || (isRegistering.value ? 'Registration failed.' : 'Login failed. Please check your credentials.');
  }
};

const quickDemoLogin = async (roleType) => {
  isLoading.value = true;
  if (roleType === 'admin') {
    selectedRole.value = 'admin';
    email.value = 'admin@bakery.com';
  } else {
    selectedRole.value = 'customer';
    email.value = 'customer@bakery.com';
  }

  try {
    await authStore.login(email.value, 'password123', selectedRole.value);
    isLoading.value = false;

    if (authStore.isAdmin) {
      router.push('/admin');
    } else {
      router.push('/');
    }
  } catch (err) {
    isLoading.value = false;
    errorMessage.value = 'Demo accounts must be registered first in strict mode. Use standard login if they exist.';
  }
};
</script>

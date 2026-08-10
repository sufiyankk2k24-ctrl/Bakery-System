<template>
  <div class="max-w-4xl mx-auto px-4 py-12">
    <div v-if="product" class="glass-panel p-8 rounded-3xl space-y-6">
      <router-link to="/shop" class="inline-flex items-center space-x-1 text-xs text-amber-400 font-semibold hover:underline">
        <ArrowLeft class="w-4 h-4" />
        <span>Back to Bakery Menu</span>
      </router-link>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <img :src="product.images?.[0]" :alt="product.name" class="w-full h-80 rounded-2xl object-cover" />
        <div class="space-y-4">
          <span class="text-xs font-bold uppercase text-amber-400">{{ product.category }}</span>
          <h1 class="font-serif text-3xl font-bold text-white">{{ product.name }}</h1>
          <p class="text-sm text-slate-300">{{ product.description }}</p>
          <div class="text-2xl font-bold text-amber-400">PKR {{ product.price.toFixed(2) }}</div>
          <button @click="cartStore.addToCart(product)" class="px-6 py-3 bg-amber-500 text-slate-950 font-bold rounded-2xl">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useProductsStore } from '../../stores/products.js';
import { useCartStore } from '../../stores/cart.js';
import { ArrowLeft } from 'lucide-vue-next';

const route = useRoute();
const productsStore = useProductsStore();
const cartStore = useCartStore();

const product = computed(() => {
  return productsStore.products.find(p => p._id === route.params.id || p.slug === route.params.id);
});
</script>

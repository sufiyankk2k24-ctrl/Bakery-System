<template>
  <div class="group bg-white border border-stone-200 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:shadow-md flex flex-col justify-between relative overflow-hidden">
    <!-- Dietary Badge / Tag -->
    <div class="absolute top-6 left-6 z-10 flex flex-wrap gap-1">
      <span
        v-for="(tag, idx) in product.dietaryTags?.slice(0, 2)"
        :key="idx"
        class="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200 shadow-sm"
      >
        {{ tag }}
      </span>
    </div>

    <!-- Wishlist Button -->
    <button
      @click.stop="productsStore.toggleWishlist(product)"
      class="absolute top-6 right-6 z-10 p-2 rounded-xl bg-white/90 border border-stone-200 text-stone-400 hover:text-rose-600 transition-colors shadow-sm"
      :class="{ 'text-rose-600 border-rose-200 bg-rose-50': productsStore.isInWishlist(product._id) }"
    >
      <Heart class="w-4 h-4 fill-current" />
    </button>

    <!-- Product Image -->
    <div
      @click="productsStore.openProductModal(product)"
      class="w-full h-52 sm:h-56 rounded-xl overflow-hidden bg-stone-100 mb-4 cursor-pointer relative"
    >
      <img
        :src="product.images?.[0] || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80'"
        :alt="product.name"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
        <span class="text-xs text-white font-semibold flex items-center space-x-1">
          <Eye class="w-4 h-4" />
          <span>Quick View & Customize</span>
        </span>
      </div>
    </div>

    <!-- Details -->
    <div class="space-y-2">
      <div class="flex items-center justify-between">
        <span class="text-xs font-semibold uppercase tracking-wider text-amber-700">{{ product.category }}</span>
        <div class="flex items-center space-x-1 text-xs text-amber-500">
          <Star class="w-3.5 h-3.5 fill-amber-500" />
          <span class="font-bold text-stone-800">{{ product.rating }}</span>
          <span class="text-stone-400">({{ product.reviewsCount }})</span>
        </div>
      </div>

      <h3
        @click="productsStore.openProductModal(product)"
        class="font-serif text-base font-bold text-stone-900 group-hover:text-amber-700 transition-colors line-clamp-1 cursor-pointer"
      >
        {{ product.name }}
      </h3>

      <p class="text-xs text-stone-500 line-clamp-2 font-normal">
        {{ product.description }}
      </p>

      <div class="pt-3 border-t border-stone-100 flex items-center justify-between">
        <div>
          <span class="text-[11px] text-stone-400 block">Price</span>
          <span class="text-lg font-bold text-stone-900">PKR {{ product.price.toFixed(2) }}</span>
        </div>

        <button
          @click="cartStore.addToCart(product)"
          class="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs flex items-center space-x-1.5 transition-all shadow-sm active:scale-95"
        >
          <Plus class="w-4 h-4" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useProductsStore } from '../../stores/products.js';
import { useCartStore } from '../../stores/cart.js';
import { Heart, Star, Plus, Eye } from 'lucide-vue-next';

defineProps({
  product: {
    type: Object,
    required: true
  }
});

const productsStore = useProductsStore();
const cartStore = useCartStore();
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
    <!-- Header -->
    <div class="space-y-2">
      <span class="text-xs uppercase tracking-widest text-amber-700 font-semibold">Fresh Daily Selections</span>
      <h1 class="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Kaka Khel Bakery Menu</h1>
      <p class="text-sm text-stone-600 font-normal max-w-2xl">
        Explore our daily baked cakes, fresh pastries, traditional sweets, sourdough loaves, and custom celebration cakes.
      </p>
    </div>

    <!-- Filters & Search Toolbar -->
    <div class="bg-white p-4 rounded-2xl space-y-4 border border-stone-200 shadow-sm">
      <div class="flex flex-col md:flex-row items-center justify-between gap-4">
        <!-- Search Input -->
        <div class="relative w-full md:w-80">
          <Search class="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search cakes, pastries, sweets..."
            class="w-full pl-10 pr-4 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:border-amber-600 focus:bg-white"
          />
        </div>

        <!-- Sort by -->
        <div class="flex items-center space-x-3 w-full md:w-auto">
          <label class="text-xs text-stone-500 font-medium whitespace-nowrap">Sort By:</label>
          <select
            v-model="sortBy"
            class="px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white"
          >
            <option value="popularity">Most Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      <!-- Category Filter Pills -->
      <div class="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          v-for="cat in categories"
          :key="cat"
          @click="activeCategory = cat"
          class="px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all"
          :class="activeCategory === cat ? 'bg-amber-600 text-white shadow-sm font-bold' : 'bg-stone-100 text-stone-600 border border-stone-200 hover:text-stone-900 hover:bg-stone-200/70'"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <!-- Product Grid -->
    <div v-if="filteredProducts.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product._id"
        :product="product"
      />
    </div>

    <div v-else class="text-center py-20 bg-white border border-stone-200 rounded-2xl space-y-3 shadow-sm">
      <span class="text-4xl">🍰</span>
      <h3 class="font-serif text-xl font-bold text-stone-900">No Bakery Items Found</h3>
      <p class="text-xs text-stone-500">Try adjusting your search keywords or switching category filters.</p>
    </div>

    <ProductDetailModal />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useProductsStore } from '../../stores/products.js';
import ProductCard from '../../components/customer/ProductCard.vue';
import ProductDetailModal from '../../components/customer/ProductDetailModal.vue';
import { Search } from 'lucide-vue-next';

const route = useRoute();
const productsStore = useProductsStore();

const searchQuery = ref('');
const activeCategory = ref('All');
const sortBy = ref('popularity');

const categories = [
  'All', 'Cakes', 'Pastries', 'Bread', 'Cookies', 'Cupcakes', 'Donuts', 'Pizzas', 'Desserts', 'Beverages', 'Custom Cakes'
];

onMounted(() => {
  productsStore.fetchProducts();
  if (route.query.category) {
    activeCategory.value = route.query.category;
  }
});

watch(() => route.query.category, (newCat) => {
  if (newCat) activeCategory.value = newCat;
});

const filteredProducts = computed(() => {
  let list = productsStore.products;

  if (activeCategory.value !== 'All') {
    list = list.filter(p => p.category === activeCategory.value);
  }

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  }

  if (sortBy.value === 'price-low') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (sortBy.value === 'price-high') {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (sortBy.value === 'rating') {
    list = [...list].sort((a, b) => b.rating - a.rating);
  }

  return list;
});
</script>

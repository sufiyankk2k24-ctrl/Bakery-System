<template>
  <div class="space-y-16 pb-20">
    <!-- Hero Banner -->
    <BakeryHero3D />

    <!-- Bakery Categories Section -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div class="text-center space-y-2">
        <span class="text-xs uppercase tracking-widest text-amber-700 font-semibold">Artisanal Specialties</span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Browse By Category</h2>
        <div class="w-16 h-1 bg-amber-600 mx-auto rounded-full"></div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        <router-link
          v-for="cat in categories"
          :key="cat.name"
          :to="`/shop?category=${cat.name}`"
          class="group glass-card p-5 rounded-2xl text-center space-y-3 transition-all duration-300 hover:-translate-y-1.5 border border-stone-200 hover:border-amber-500 shadow-sm"
        >
          <div class="w-14 h-14 rounded-2xl bg-amber-100 border border-amber-200 text-amber-800 mx-auto flex items-center justify-center text-2xl group-hover:scale-110 group-hover:bg-amber-600 group-hover:text-white transition-all shadow-sm">
            {{ cat.emoji }}
          </div>
          <div>
            <h3 class="font-bold text-sm text-stone-900 group-hover:text-amber-700 transition-colors">{{ cat.name }}</h3>
            <span class="text-[10px] text-stone-500 block mt-0.5">{{ cat.desc }}</span>
          </div>
        </router-link>
      </div>
    </section>

    <!-- Featured Products Showcase -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between border-b border-stone-200 pb-4">
        <div>
          <span class="text-xs uppercase tracking-widest text-amber-700 font-semibold">Fresh Daily Selections</span>
          <h2 class="font-serif text-3xl font-bold text-stone-900 mt-1">Signature Delights</h2>
        </div>
        <router-link to="/shop" class="text-xs font-bold text-amber-700 hover:text-amber-800 flex items-center space-x-1 mt-2 sm:mt-0">
          <span>View Full Menu</span>
          <ArrowRight class="w-4 h-4" />
        </router-link>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProductCard
          v-for="product in featuredProducts"
          :key="product._id"
          :product="product"
        />
      </div>
    </section>

    <!-- Custom Cake Banner -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-900 to-amber-950 p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-white shadow-xl">
        <div class="space-y-4 max-w-xl text-center md:text-left">
          <span class="px-3.5 py-1 rounded-full bg-amber-600/30 text-amber-200 border border-amber-500/40 text-xs font-bold uppercase tracking-wider">
            🎉 Custom Celebration Cakes
          </span>
          <h3 class="font-serif text-3xl sm:text-4xl font-bold leading-tight">
            Order Custom Birthday & Event Cakes
          </h3>
          <p class="text-sm text-amber-100/90 font-normal leading-relaxed">
            Select sponge layers, chocolate fudge, whipped cream frosting, custom color themes, and personalized inscriptions for your special moments.
          </p>
          <div class="pt-2">
            <router-link
              to="/shop?category=Custom Cakes"
              class="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm inline-flex items-center space-x-2 shadow-md transition-transform active:scale-95"
            >
              <span>Build Custom Cake</span>
              <Sparkles class="w-4 h-4" />
            </router-link>
          </div>
        </div>

        <div class="w-full md:w-80 h-64 rounded-2xl overflow-hidden shadow-2xl border border-amber-800/60">
          <img
            src="https://images.unsplash.com/photo-1562777717-dc6984f65a63?w=800&q=80"
            alt="Custom Cake Kaka Khel"
            class="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>

    <!-- Testimonials / Customer Reviews -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div class="text-center space-y-2">
        <span class="text-xs uppercase tracking-widest text-amber-700 font-semibold">Customer Reviews</span>
        <h2 class="font-serif text-3xl font-bold text-stone-900">What Our Patrons Say</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div v-for="(review, i) in testimonials" :key="i" class="glass-card p-6 rounded-2xl space-y-4 border border-stone-200 shadow-sm">
          <div class="flex items-center space-x-1 text-amber-500">
            <Star v-for="s in 5" :key="s" class="w-4 h-4 fill-amber-500" />
          </div>
          <p class="text-xs text-stone-700 italic leading-relaxed">
            "{{ review.text }}"
          </p>
          <div class="flex items-center space-x-3 pt-2 border-t border-stone-100">
            <div class="w-9 h-9 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-xs">
              {{ review.name.charAt(0) }}
            </div>
            <div>
              <p class="text-xs font-bold text-stone-900">{{ review.name }}</p>
              <span class="text-[10px] text-stone-500">{{ review.role }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Product Detail Modal -->
    <ProductDetailModal />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useProductsStore } from '../../stores/products.js';
import BakeryHero3D from '../../components/customer/BakeryHero3D.vue';
import ProductCard from '../../components/customer/ProductCard.vue';
import ProductDetailModal from '../../components/customer/ProductDetailModal.vue';
import { ArrowRight, Sparkles, Star } from 'lucide-vue-next';

const productsStore = useProductsStore();

onMounted(() => {
  productsStore.fetchProducts();
});

const featuredProducts = computed(() => {
  return productsStore.products.filter(p => p.isFeatured).slice(0, 4);
});

const categories = [
  { name: 'Cakes', emoji: '🎂', desc: 'Fudge & Truffle Cakes' },
  { name: 'Pastries', emoji: '🥐', desc: 'Fresh Flaky Pastries' },
  { name: 'Bread', emoji: '🍞', desc: 'Oven Baked Loaves' },
  { name: 'Cookies', emoji: '🍪', desc: 'Fresh Butter Cookies' },
  { name: 'Custom Cakes', emoji: '🎁', desc: 'Bespoke Event Cakes' }
];

const testimonials = [
  {
    name: 'Charlotte Vance',
    role: 'Verified Customer',
    text: 'Kaka Khel Bakery created an amazing chocolate truffle cake for our family celebration. Fresh, delicious, and prompt delivery!'
  },
  {
    name: 'Benjamin Hayes',
    role: 'Daily Bread Purchaser',
    text: 'Best oven-fresh sourdough loaves in town. The crust and aroma are unmatched.'
  },
  {
    name: 'Dr. Evelyn Reed',
    role: 'Event Organizer',
    text: 'Ordered custom party cakes and savory pastries from Kaka Khel Bakery. Exceptional quality, top service, and great presentation!'
  }
];
</script>

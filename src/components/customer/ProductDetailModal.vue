<template>
  <div v-if="product" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm">
    <div class="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-2xl text-stone-800">
      <!-- Close Button -->
      <button
        @click="productsStore.closeProductModal()"
        class="absolute top-6 right-6 p-2 rounded-xl bg-stone-100 border border-stone-200 text-stone-500 hover:text-stone-900 transition-colors z-10"
      >
        <X class="w-5 h-5" />
      </button>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Image & Gallery -->
        <div class="space-y-4">
          <div class="w-full h-72 sm:h-80 rounded-xl overflow-hidden bg-stone-100 border border-stone-200">
            <img
              :src="product.images?.[0] || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80'"
              :alt="product.name"
              class="w-full h-full object-cover"
            />
          </div>
          <!-- Dietary tags -->
          <div class="flex flex-wrap gap-2">
            <span
              v-for="(tag, i) in product.dietaryTags"
              :key="i"
              class="px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-200"
            >
              ✓ {{ tag }}
            </span>
          </div>
        </div>

        <!-- Details & Customization -->
        <div class="space-y-6 flex flex-col justify-between">
          <div class="space-y-4">
            <div>
              <span class="text-xs uppercase tracking-widest text-amber-700 font-semibold">{{ product.category }}</span>
              <h2 class="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">{{ product.name }}</h2>
              <div class="flex items-center space-x-2 mt-2 text-xs">
                <span class="flex items-center text-amber-600 font-bold">
                  <Star class="w-4 h-4 fill-amber-500 mr-1 text-amber-500" />
                  {{ product.rating }}
                </span>
                <span class="text-stone-300">•</span>
                <span class="text-stone-500">{{ product.reviewsCount }} Verified Customer Reviews</span>
              </div>
            </div>

            <p class="text-sm text-stone-600 font-normal leading-relaxed">
              {{ product.description }}
            </p>

            <!-- Ingredients Transparency List -->
            <div v-if="product.ingredientsText" class="p-3.5 rounded-xl bg-amber-50/50 border border-amber-200 space-y-1">
              <span class="text-xs font-semibold text-amber-800 flex items-center">
                <Wheat class="w-3.5 h-3.5 mr-1" /> Quality Ingredients Breakdown:
              </span>
              <p class="text-xs text-stone-600 italic">
                {{ product.ingredientsText }}
              </p>
            </div>

            <!-- Size Selection -->
            <div v-if="product.sizes && product.sizes.length > 0" class="space-y-2">
              <label class="text-xs font-bold uppercase tracking-wider text-stone-700 block">Select Portion / Size:</label>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <button
                  v-for="(size, idx) in product.sizes"
                  :key="idx"
                  @click="selectedSize = size"
                  class="p-2.5 rounded-xl border text-xs font-semibold transition-all text-left"
                  :class="selectedSize.label === size.label ? 'bg-amber-600 text-white border-amber-600 font-bold shadow-sm' : 'bg-stone-50 border-stone-200 text-stone-700 hover:border-amber-500'"
                >
                  <span class="block font-bold">{{ size.label }}</span>
                  <span class="text-[10px] opacity-80">PKR {{ (product.price * size.priceMultiplier).toFixed(2) }}</span>
                </button>
              </div>
            </div>

            <!-- Custom Message / Notes -->
            <div class="space-y-2">
              <label class="text-xs font-bold uppercase tracking-wider text-stone-700 block">Custom Cake Top Text / Special Instructions:</label>
              <input
                v-model="customText"
                type="text"
                placeholder="e.g. Happy Birthday Sarah! (Less sugar)"
                class="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-amber-600 focus:bg-white"
              />
            </div>
          </div>

          <!-- Bottom Action Bar -->
          <div class="pt-4 border-t border-stone-200 flex items-center justify-between">
            <div>
              <span class="text-xs text-stone-500 block">Total Price:</span>
              <span class="text-2xl font-bold text-amber-700">PKR {{ calculatedPrice.toFixed(2) }}</span>
            </div>

            <button
              @click="handleAddToCart"
              class="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm flex items-center space-x-2 shadow-md active:scale-95 transition-transform"
            >
              <ShoppingBag class="w-4 h-4" />
              <span>Add To Shopping Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useProductsStore } from '../../stores/products.js';
import { useCartStore } from '../../stores/cart.js';
import { X, Star, Wheat, ShoppingBag } from 'lucide-vue-next';

const productsStore = useProductsStore();
const cartStore = useCartStore();

const product = computed(() => productsStore.activeProductModal);

const selectedSize = ref({ label: 'Standard', priceMultiplier: 1.0 });
const customText = ref('');

watch(product, (newVal) => {
  if (newVal && newVal.sizes && newVal.sizes.length > 0) {
    selectedSize.value = newVal.sizes[0];
  } else {
    selectedSize.value = { label: 'Standard', priceMultiplier: 1.0 };
  }
  customText.value = '';
});

const calculatedPrice = computed(() => {
  if (!product.value) return 0;
  return +(product.value.price * (selectedSize.value.priceMultiplier || 1)).toFixed(2);
});

const handleAddToCart = () => {
  if (!product.value) return;
  cartStore.addToCart(
    product.value,
    selectedSize.value.label,
    selectedSize.value.priceMultiplier,
    customText.value
  );
  productsStore.closeProductModal();
};
</script>

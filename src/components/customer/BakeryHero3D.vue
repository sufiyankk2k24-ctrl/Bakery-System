<template>
  <div class="relative overflow-hidden bg-gradient-to-b from-amber-500/10 via-amber-50/40 to-transparent py-12 lg:py-20 border-b border-stone-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <!-- Left Content -->
      <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
        <div class="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-900 text-xs font-semibold uppercase tracking-wider shadow-sm">
          <Sparkles class="w-4 h-4 text-amber-700" />
          <span>Fresh Oven Baked Daily • Pure Ingredients</span>
        </div>

        <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-900 tracking-tight leading-tight">
          Welcome to <br />
          <span class="text-amber-700 italic">
            Kaka Khel Bakery & Sweets
          </span>
        </h1>

        <p class="text-stone-600 text-base sm:text-lg max-w-2xl font-normal leading-relaxed mx-auto lg:mx-0">
          Crafting fresh artisanal breads, traditional sweets, mouth-watering pastries, and customized multi-tier celebration cakes every single morning.
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
          <router-link
            to="/shop"
            class="px-8 py-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-md flex items-center space-x-2 transition-all hover:scale-105 active:scale-95"
          >
            <span>Explore Menu</span>
            <ArrowRight class="w-4 h-4" />
          </router-link>

          <router-link
            to="/shop?category=Custom Cakes"
            class="px-8 py-4 rounded-xl bg-white border border-stone-300 hover:border-amber-500 text-stone-800 font-semibold text-sm transition-all flex items-center space-x-2 hover:bg-amber-50 shadow-sm"
          >
            <Gift class="w-4 h-4 text-amber-700" />
            <span>Order Custom Cake</span>
          </router-link>
        </div>

        <!-- Trust Badges -->
        <div class="pt-8 border-t border-stone-200 grid grid-cols-3 gap-4 text-center lg:text-left">
          <div>
            <span class="block font-bold text-2xl text-stone-900">100% Pure</span>
            <span class="text-xs text-stone-500">Quality Guaranteed</span>
          </div>
          <div>
            <span class="block font-bold text-2xl text-amber-700">Daily Fresh</span>
            <span class="text-xs text-stone-500">Early Morning Batches</span>
          </div>
          <div>
            <span class="block font-bold text-2xl text-stone-900">4.9 ★</span>
            <span class="text-xs text-stone-500">Thousands of Happy Patrons</span>
          </div>
        </div>
      </div>

      <!-- Right Visual Showcase -->
      <div class="lg:col-span-5 relative flex items-center justify-center">
        <div class="w-full relative rounded-3xl overflow-hidden bg-white border border-stone-200 shadow-xl p-4 space-y-4">
          <div class="relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-inner">
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80"
              alt="Kaka Khel Bakery Signature Cake"
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent flex items-end p-4">
              <div class="text-white">
                <span class="px-2.5 py-0.5 rounded-full bg-amber-600 text-white font-bold text-[10px] uppercase tracking-wider">Top Favorite</span>
                <h3 class="font-serif text-lg font-bold">Royal Chocolate Truffle Cake</h3>
              </div>
            </div>
          </div>

          <!-- Feature Cards Grid -->
          <div class="grid grid-cols-2 gap-3">
            <div class="p-3 rounded-2xl bg-amber-50/60 border border-amber-200 flex items-center space-x-3">
              <span class="text-2xl">🥐</span>
              <div>
                <p class="text-xs font-bold text-stone-900">Fresh Croissants</p>
                <p class="text-[10px] text-amber-800 font-semibold">PKR 4.50 • Butter Flaky</p>
              </div>
            </div>

            <div class="p-3 rounded-2xl bg-amber-50/60 border border-amber-200 flex items-center space-x-3">
              <span class="text-2xl">🍞</span>
              <div>
                <p class="text-xs font-bold text-stone-900">Artisan Sourdough</p>
                <p class="text-[10px] text-amber-800 font-semibold">PKR 8.00 • Oven Baked</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Sparkles, ArrowRight, Gift } from 'lucide-vue-next';
</script>

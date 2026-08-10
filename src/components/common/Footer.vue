<template>
  <footer class="bg-stone-900 border-t border-stone-800 text-stone-300 text-sm py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
      <!-- Brand column -->
      <div class="space-y-4 md:col-span-1">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 rounded-xl bg-amber-600 p-0.5 shadow-md flex items-center justify-center text-white">
            <span class="text-xl">🍰</span>
          </div>
          <span class="font-serif text-xl font-bold text-white tracking-tight">
            Kaka Khel Bakery
          </span>
        </div>
        <p class="text-xs text-stone-400 leading-relaxed">
          Baking fresh memories every day with traditional recipes, artisanal breads, custom cakes & savory delights made with pure ingredients.
        </p>
        <div class="flex items-center space-x-3 text-xs text-stone-300">
          <span class="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>Oven Hot & Open Daily</span>
          </span>
        </div>
      </div>

      <!-- Quick links -->
      <div class="space-y-3">
        <h4 class="font-semibold text-amber-400 uppercase text-xs tracking-wider">Bakery Menu</h4>
        <ul class="space-y-2 text-xs">
          <li><router-link to="/shop?category=Cakes" class="hover:text-amber-400 transition-colors">Specialty Cakes</router-link></li>
          <li><router-link to="/shop?category=Pastries" class="hover:text-amber-400 transition-colors">Fresh Pastries</router-link></li>
          <li><router-link to="/shop?category=Bread" class="hover:text-amber-400 transition-colors">Artisanal Breads</router-link></li>
          <li><router-link to="/shop?category=Custom Cakes" class="hover:text-amber-400 transition-colors">Bespoke Custom Cakes</router-link></li>
          <li><router-link to="/shop?category=Pizzas" class="hover:text-amber-400 transition-colors">Fresh Oven Pizzas</router-link></li>
        </ul>
      </div>

      <!-- Store Hours & Contact -->
      <div class="space-y-3">
        <h4 class="font-semibold text-amber-400 uppercase text-xs tracking-wider">Bakery Opening Hours</h4>
        <div class="space-y-1.5 text-xs text-stone-300">
          <p><strong class="text-white">Monday - Saturday:</strong> 06:30 AM – 10:00 PM</p>
          <p><strong class="text-white">Sunday:</strong> 07:00 AM – 09:00 PM</p>
          <p class="pt-2 text-stone-400">📍 Kaka Khel, DHA2, Islamabad</p>
          <p class="text-stone-400">📞 Phone Hotline: +92 (300) 555-BAKE</p>
        </div>
      </div>

      <!-- Staff & Admin Hub Portal -->
      <div class="space-y-3">
        <h4 class="font-semibold text-amber-400 uppercase text-xs tracking-wider">Staff & Admin Hub</h4>
        <p class="text-xs text-stone-400 leading-relaxed">
          Authorized staff members can log in to access the Admin Hub, order management, and inventory system.
        </p>
        <router-link
          to="/login"
          class="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-stone-800 border border-stone-700 text-xs text-amber-400 font-medium hover:bg-amber-600 hover:text-white transition-colors shadow-sm"
        >
          <span>🔐 Staff / Admin Sign In</span>
        </router-link>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-stone-800 flex flex-col md:flex-row items-center justify-between text-xs text-stone-500">
      <p>© 2026 Kaka Khel Bakery & Sweets Management System. All Rights Reserved.</p>
      <p class="mt-2 md:mt-0">Freshly Baked Daily with Quality Ingredients.</p>
    </div>
  </footer>
</template>

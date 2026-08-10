<template>
  <div class="flex min-h-screen bg-stone-100 text-stone-800">
    <Sidebar />

    <main class="flex-1 p-6 sm:p-8 space-y-8 overflow-y-auto max-w-7xl">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <span class="text-xs uppercase tracking-widest text-amber-700 font-semibold">Raw Material Inventory</span>
          <h1 class="font-serif text-3xl font-bold text-stone-900">Stock & Ingredients</h1>
        </div>

        <button
          @click="openAddStockModal"
          class="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center space-x-2 shadow-sm"
        >
          <Plus class="w-4 h-4" />
          <span>Add Raw Material Stock</span>
        </button>
      </div>

      <!-- Raw Materials Inventory Table -->
      <div class="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-stone-50 text-amber-900 uppercase tracking-wider font-bold border-b border-stone-200">
              <tr>
                <th class="p-4">Ingredient Name</th>
                <th class="p-4">Unit</th>
                <th class="p-4">Stock Level</th>
                <th class="p-4">Min Alert Threshold</th>
                <th class="p-4">Cost / Unit</th>
                <th class="p-4">Expiry Date</th>
                <th class="p-4 text-right">Stock Action</th>
              </tr>
            </thead>

            <tbody class="divide-y divide-stone-100">
              <tr v-for="ing in inventoryStore.ingredients" :key="ing._id" class="hover:bg-stone-50 transition-colors">
                <td class="p-4 font-bold text-stone-900 flex items-center space-x-2">
                  <Boxes class="w-4 h-4 text-amber-700" />
                  <span>{{ ing.name }}</span>
                </td>
                <td class="p-4 text-stone-500 uppercase font-mono font-bold">{{ ing.unit }}</td>
                <td class="p-4">
                  <span
                    class="px-3 py-1 rounded-full text-xs font-bold"
                    :class="ing.stockQuantity <= ing.minStockLevel ? 'bg-red-100 text-red-800 border border-red-200' : 'bg-emerald-100 text-emerald-800 border border-emerald-200'"
                  >
                    {{ ing.stockQuantity }} {{ ing.unit }}
                  </span>
                </td>
                <td class="p-4 text-stone-500">{{ ing.minStockLevel }} {{ ing.unit }}</td>
                <td class="p-4 font-semibold text-stone-900">PKR {{ ing.costPerUnit?.toFixed(2) }}</td>
                <td class="p-4 text-stone-500">{{ formatDate(ing.expiryDate) }}</td>
                <td class="p-4 text-right space-x-2">
                  <button @click="inventoryStore.adjustStock(ing._id, 10)" class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold hover:bg-emerald-200">
                    + Stock In
                  </button>
                  <button @click="inventoryStore.adjustStock(ing._id, -5)" class="px-2.5 py-1 rounded-lg bg-red-100 text-red-800 border border-red-200 font-bold hover:bg-red-200">
                    - Deduct
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>

    <!-- Add Stock Modal -->
    <div v-if="isAddModalOpen" class="fixed inset-0 bg-stone-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div class="px-6 py-4 border-b border-stone-100 flex justify-between items-center bg-stone-50">
          <h2 class="font-serif text-lg font-bold text-stone-900">Add Raw Material</h2>
          <button @click="isAddModalOpen = false" class="text-stone-400 hover:text-stone-700">
            <X class="w-5 h-5" />
          </button>
        </div>
        
        <form @submit.prevent="handleAddStock" class="p-6 space-y-4 text-left">
          <div class="space-y-1">
            <label class="text-xs font-bold text-stone-700 uppercase tracking-wider">Ingredient Name</label>
            <input 
              v-model="newIngredient.name" 
              list="ingredient-list"
              required
              class="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-amber-600 focus:bg-white bg-stone-50"
              placeholder="Select or type new ingredient"
            />
            <datalist id="ingredient-list">
              <option v-for="ing in inventoryStore.ingredients" :key="ing._id" :value="ing.name"></option>
            </datalist>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="text-xs font-bold text-stone-700 uppercase tracking-wider">Unit</label>
              <select v-model="newIngredient.unit" required class="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm bg-stone-50">
                <option value="kg">kg</option>
                <option value="L">Liters (L)</option>
                <option value="pcs">Pieces (pcs)</option>
                <option value="g">Grams (g)</option>
              </select>
            </div>
            <div class="space-y-1">
              <label class="text-xs font-bold text-stone-700 uppercase tracking-wider">Cost / Unit (PKR)</label>
              <input v-model.number="newIngredient.costPerUnit" type="number" min="0" step="0.01" required class="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm bg-stone-50" />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="text-xs font-bold text-stone-700 uppercase tracking-wider">Add Quantity</label>
              <input v-model.number="newIngredient.stockQuantity" type="number" min="0" required class="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm bg-stone-50" />
            </div>
            <div class="space-y-1">
              <label class="text-xs font-bold text-stone-700 uppercase tracking-wider">Min Threshold</label>
              <input v-model.number="newIngredient.minStockLevel" type="number" min="0" required class="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm bg-stone-50" />
            </div>
          </div>

          <div class="space-y-1">
            <label class="text-xs font-bold text-stone-700 uppercase tracking-wider">Expiry Date</label>
            <input v-model="newIngredient.expiryDate" type="date" required class="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm bg-stone-50" />
          </div>

          <div class="pt-4 flex gap-3">
            <button type="button" @click="isAddModalOpen = false" class="flex-1 py-2.5 rounded-xl border border-stone-200 text-stone-600 font-bold text-sm hover:bg-stone-50">Cancel</button>
            <button type="submit" class="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-sm">Save Stock</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue';
import { useInventoryStore } from '../../stores/inventory.js';
import Sidebar from '../../components/admin/Sidebar.vue';
import { Boxes, Plus, X } from 'lucide-vue-next';

const inventoryStore = useInventoryStore();

onMounted(() => {
  inventoryStore.fetchInventory();
});

const formatDate = (d) => {
  if (!d) return 'N/A';
  return new Date(d).toISOString().split('T')[0];
};

const isAddModalOpen = ref(false);
const newIngredient = reactive({
  name: '',
  unit: 'kg',
  costPerUnit: 0,
  stockQuantity: 0,
  minStockLevel: 0,
  expiryDate: ''
});

const openAddStockModal = () => {
  newIngredient.name = '';
  newIngredient.unit = 'kg';
  newIngredient.costPerUnit = 0;
  newIngredient.stockQuantity = 0;
  newIngredient.minStockLevel = 0;
  newIngredient.expiryDate = '';
  isAddModalOpen.value = true;
};

const handleAddStock = () => {
  // Simple logic to either add new or update existing
  const existing = inventoryStore.ingredients.find(i => i.name.toLowerCase() === newIngredient.name.toLowerCase());
  
  if (existing) {
    inventoryStore.adjustStock(existing._id || existing.id, newIngredient.stockQuantity);
  } else {
    // Add completely new mock ingredient
    const newItem = {
      ...newIngredient,
      _id: 'ing_new_' + Date.now(),
      expiryDate: new Date(newIngredient.expiryDate)
    };
    inventoryStore.ingredients.unshift(newItem);
  }
  
  isAddModalOpen.value = false;
};
</script>

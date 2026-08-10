<template>
  <div class="flex min-h-screen bg-stone-100 text-stone-800">
    <Sidebar />

    <main class="flex-1 p-6 sm:p-8 space-y-8 overflow-y-auto max-w-7xl">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <span class="text-xs uppercase tracking-widest text-amber-700 font-semibold">Bakery Catalog</span>
          <h1 class="font-serif text-3xl font-bold text-stone-900">Products & Pricing</h1>
        </div>

        <button
          @click="openAddModal"
          class="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center space-x-2 shadow-sm"
        >
          <Plus class="w-4 h-4" />
          <span>Add New Bakery Item</span>
        </button>
      </div>

      <!-- Products Data Table -->
      <div class="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-stone-50 text-amber-900 uppercase tracking-wider font-bold border-b border-stone-200">
              <tr>
                <th class="p-4">Item</th>
                <th class="p-4">Category</th>
                <th class="p-4">Cost Price</th>
                <th class="p-4">Selling Price</th>
                <th class="p-4">Stock Qty</th>
                <th class="p-4">Availability</th>
                <th class="p-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody class="divide-y divide-stone-100">
              <tr v-for="prod in productsStore.products" :key="prod._id" class="hover:bg-stone-50 transition-colors">
                <td class="p-4 flex items-center space-x-3">
                  <img :src="prod.images?.[0]" :alt="prod.name" class="w-10 h-10 rounded-xl object-cover bg-stone-100" />
                  <div>
                    <span class="font-bold text-stone-900 block">{{ prod.name }}</span>
                    <span class="text-[10px] text-stone-400">Rating: {{ prod.rating }} ★</span>
                  </div>
                </td>
                <td class="p-4 font-semibold text-amber-800">{{ prod.category }}</td>
                <td class="p-4 text-stone-500">PKR {{ prod.costPrice?.toFixed(2) }}</td>
                <td class="p-4 font-bold text-stone-900">PKR {{ prod.sellingPrice?.toFixed(2) }}</td>
                <td class="p-4">
                  <span
                    class="px-2.5 py-1 rounded-full text-[10px] font-bold"
                    :class="prod.quantity <= prod.minStockThreshold ? 'bg-red-100 text-red-800 border border-red-200' : 'bg-emerald-100 text-emerald-800 border border-emerald-200'"
                  >
                    {{ prod.quantity }} In Stock
                  </span>
                </td>
                <td class="p-4">
                  <span
                    class="px-2 py-0.5 rounded-full text-[10px] font-bold"
                    :class="prod.availability ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'"
                  >
                    {{ prod.availability ? 'Active' : 'Disabled' }}
                  </span>
                </td>
                <td class="p-4 text-right space-x-2">
                  <button @click="editProduct(prod)" class="p-1.5 rounded-lg bg-stone-100 text-amber-800 hover:bg-stone-200 border border-stone-200">
                    <Edit class="w-4 h-4" />
                  </button>
                  <button @click="deleteProduct(prod._id)" class="p-1.5 rounded-lg bg-stone-100 text-red-600 hover:bg-stone-200 border border-stone-200">
                    <Trash2 class="w-4 h-4" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>

    <!-- Product Form Modal -->
    <div v-if="isModalOpen" class="fixed inset-0 bg-stone-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
        <div class="px-6 py-4 border-b border-stone-100 flex justify-between items-center bg-stone-50 shrink-0">
          <h2 class="font-serif text-lg font-bold text-stone-900">{{ isEditing ? 'Edit Bakery Item' : 'Add New Bakery Item' }}</h2>
          <button @click="isModalOpen = false" class="text-stone-400 hover:text-stone-700">
            <X class="w-5 h-5" />
          </button>
        </div>
        
        <form @submit.prevent="handleSaveProduct" class="p-6 space-y-4 text-left overflow-y-auto">
          <div class="space-y-1">
            <label class="text-xs font-bold text-stone-700 uppercase tracking-wider">Item Name</label>
            <input 
              v-model="productForm.name" 
              required
              class="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-amber-600 bg-stone-50"
              placeholder="e.g. Sourdough Loaf"
            />
          </div>

          <div class="space-y-1">
            <label class="text-xs font-bold text-stone-700 uppercase tracking-wider">Category</label>
            <input 
              v-model="productForm.category" 
              list="category-list"
              required
              class="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-amber-600 bg-stone-50"
              placeholder="Select or type category"
            />
            <datalist id="category-list">
              <option value="Bread"></option>
              <option value="Pastry"></option>
              <option value="Cake"></option>
              <option value="Cookie"></option>
              <option value="Savoury"></option>
            </datalist>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="text-xs font-bold text-stone-700 uppercase tracking-wider">Cost Price (PKR)</label>
              <input v-model.number="productForm.costPrice" type="number" min="0" step="0.01" required class="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm bg-stone-50" />
            </div>
            <div class="space-y-1">
              <label class="text-xs font-bold text-stone-700 uppercase tracking-wider">Selling Price (PKR)</label>
              <input v-model.number="productForm.sellingPrice" type="number" min="0" step="0.01" required class="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm bg-stone-50" />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="text-xs font-bold text-stone-700 uppercase tracking-wider">Initial Stock Qty</label>
              <input v-model.number="productForm.quantity" type="number" min="0" required class="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm bg-stone-50" />
            </div>
            <div class="space-y-1">
              <label class="text-xs font-bold text-stone-700 uppercase tracking-wider">Min Threshold</label>
              <input v-model.number="productForm.minStockThreshold" type="number" min="0" required class="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm bg-stone-50" />
            </div>
          </div>

          <div class="space-y-1">
            <label class="text-xs font-bold text-stone-700 uppercase tracking-wider">Image URL (Optional)</label>
            <input v-model="productForm.image" type="url" class="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm bg-stone-50" placeholder="https://..." />
          </div>

          <div class="flex items-center space-x-2 pt-2">
            <input type="checkbox" id="avail" v-model="productForm.availability" class="rounded text-amber-600 focus:ring-amber-500 w-4 h-4" />
            <label for="avail" class="text-sm font-bold text-stone-700">Available for Sale</label>
          </div>

          <div class="pt-4 flex gap-3 shrink-0">
            <button type="button" @click="isModalOpen = false" class="flex-1 py-2.5 rounded-xl border border-stone-200 text-stone-600 font-bold text-sm hover:bg-stone-50">Cancel</button>
            <button type="submit" class="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-sm">{{ isEditing ? 'Update Item' : 'Add Item' }}</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue';
import { useProductsStore } from '../../stores/products.js';
import Sidebar from '../../components/admin/Sidebar.vue';
import { Plus, Edit, Trash2, X } from 'lucide-vue-next';

const productsStore = useProductsStore();

onMounted(() => {
  productsStore.fetchProducts();
});

const isModalOpen = ref(false);
const isEditing = ref(false);
const editingId = ref(null);

const productForm = reactive({
  name: '',
  category: '',
  costPrice: 0,
  sellingPrice: 0,
  quantity: 0,
  minStockThreshold: 0,
  image: '',
  availability: true
});

const resetForm = () => {
  productForm.name = '';
  productForm.category = '';
  productForm.costPrice = 0;
  productForm.sellingPrice = 0;
  productForm.quantity = 0;
  productForm.minStockThreshold = 0;
  productForm.image = '';
  productForm.availability = true;
  isEditing.value = false;
  editingId.value = null;
};

const openAddModal = () => {
  resetForm();
  isModalOpen.value = true;
};

const editProduct = (product) => {
  productForm.name = product.name;
  productForm.category = product.category;
  productForm.costPrice = product.costPrice || 0;
  productForm.sellingPrice = product.sellingPrice || 0;
  productForm.quantity = product.quantity || 0;
  productForm.minStockThreshold = product.minStockThreshold || 0;
  productForm.image = product.images?.[0] || '';
  productForm.availability = product.availability !== false;
  
  isEditing.value = true;
  editingId.value = product._id || product.id;
  isModalOpen.value = true;
};

const handleSaveProduct = () => {
  const payload = {
    ...productForm,
    images: productForm.image ? [productForm.image] : [],
    rating: 0 // Default rating for new items
  };

  if (isEditing.value) {
    const idx = productsStore.products.findIndex(p => (p._id || p.id) === editingId.value);
    if (idx !== -1) {
      productsStore.products[idx] = { ...productsStore.products[idx], ...payload };
    }
  } else {
    productsStore.products.unshift({
      ...payload,
      _id: 'prod_new_' + Date.now()
    });
  }
  isModalOpen.value = false;
};

const deleteProduct = (id) => {
  if (confirm('Are you sure you want to remove this product?')) {
    productsStore.products = productsStore.products.filter(p => (p._id || p.id) !== id);
  }
};
</script>

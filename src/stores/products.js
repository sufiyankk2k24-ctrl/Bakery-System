import { defineStore } from 'pinia';
import { ref } from 'vue';
import { supabase } from '../services/supabase.js';

export const useProductsStore = defineStore('products', () => {
  const products = ref([]);
  const categories = ref([
    { name: 'All', icon: 'Grid' },
    { name: 'Cakes', icon: 'Cake' },
    { name: 'Pastries', icon: 'Croissant' },
    { name: 'Bread', icon: 'Wheat' },
    { name: 'Cookies', icon: 'Cookie' },
    { name: 'Cupcakes', icon: 'Sparkles' },
    { name: 'Donuts', icon: 'CircleDot' },
    { name: 'Pizzas', icon: 'Pizza' },
    { name: 'Desserts', icon: 'PieChart' },
    { name: 'Beverages', icon: 'Coffee' },
    { name: 'Custom Cakes', icon: 'Gift' }
  ]);
  
  const selectedCategory = ref('All');
  const searchQuery = ref('');
  const activeProductModal = ref(null);
  const wishlist = ref(JSON.parse(localStorage.getItem('bakery_wishlist') || '[]'));

  const fetchProducts = async () => {
    const { data, error } = await supabase.from('products').select('*');
    if (error) throw error;
    if (data && data.length > 0) {
      products.value = data;
    }
  };

  const toggleWishlist = (product) => {
    const id = product._id || product.id;
    const idx = wishlist.value.findIndex(item => item === id);
    if (idx > -1) {
      wishlist.value.splice(idx, 1);
    } else {
      wishlist.value.push(id);
    }
    localStorage.setItem('bakery_wishlist', JSON.stringify(wishlist.value));
  };

  const isInWishlist = (productId) => {
    return wishlist.value.includes(productId);
  };

  const openProductModal = (product) => {
    activeProductModal.value = product;
  };

  const closeProductModal = () => {
    activeProductModal.value = null;
  };

  return {
    products,
    categories,
    selectedCategory,
    searchQuery,
    activeProductModal,
    wishlist,
    fetchProducts,
    toggleWishlist,
    isInWishlist,
    openProductModal,
    closeProductModal
  };
});

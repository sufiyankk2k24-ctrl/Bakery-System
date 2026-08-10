import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { supabase } from '../services/supabase.js';

export const useInventoryStore = defineStore('inventory', () => {
  const ingredients = ref([]);

  const lowStockCount = computed(() => {
    return ingredients.value.filter(i => i.stockQuantity <= i.minStockLevel).length;
  });

  const fetchInventory = async () => {
    const { data, error } = await supabase.from('inventory').select('*');
    if (error) throw error;
    if (data && data.length > 0) {
      ingredients.value = data;
    }
  };

  const adjustStock = async (ingredientId, deltaQuantity) => {
    const item = ingredients.value.find(i => (i._id || i.id) === ingredientId);
    let newStock = 0;
    if (item) {
      newStock = Math.max(0, item.stockQuantity + deltaQuantity);
      item.stockQuantity = newStock; // Optimistic local update
    }
    
    const { error } = await supabase
      .from('inventory')
      .update({ stockQuantity: newStock })
      .eq('id', ingredientId);
      
    if (error) throw error;
  };

  return {
    ingredients,
    lowStockCount,
    fetchInventory,
    adjustStock
  };
});

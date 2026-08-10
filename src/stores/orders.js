import { defineStore } from 'pinia';
import { ref } from 'vue';
import { supabase } from '../services/supabase.js';

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref([]);
  const activeOrder = ref(null);

  const fetchOrders = async () => {
    try {
      const { data, error } = await supabase.from('orders').select('*');
      if (error) throw error;
      if (data) {
        orders.value = data;
      }
    } catch (e) {
      console.warn('[Orders Store] Error fetching orders from Supabase', e.message);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    const { data, error } = await supabase
      .from('orders')
      .update({ orderStatus: newStatus })
      .eq('id', orderId)
      .select()
      .single();
      
    if (error) throw error;
    
    const idx = orders.value.findIndex(o => (o._id || o.id) === orderId || o.orderNumber === orderId);
    if (idx !== -1 && data) {
      orders.value[idx] = data;
    }
    return { success: true };
  };

  const addOrder = (order) => {
    orders.value.unshift(order);
  };

  return {
    orders,
    activeOrder,
    fetchOrders,
    updateOrderStatus,
    addOrder
  };
});

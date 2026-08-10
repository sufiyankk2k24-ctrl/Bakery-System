import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useCartStore = defineStore('cart', () => {
  const items = ref(JSON.parse(localStorage.getItem('bakery_cart') || '[]'));
  const appliedCoupon = ref(null);
  const couponDiscountAmount = ref(0);
  const deliveryType = ref('Home Delivery'); // 'Home Delivery' | 'Store Pickup'

  const saveCart = () => {
    localStorage.setItem('bakery_cart', JSON.stringify(items.value));
  };

  const cartCount = computed(() => {
    return items.value.reduce((acc, item) => acc + item.quantity, 0);
  });

  const subtotal = computed(() => {
    return items.value.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  });

  const tax = computed(() => {
    return +(subtotal.value * 0.05).toFixed(2);
  });

  const total = computed(() => {
    const rawTotal = subtotal.value + tax.value - couponDiscountAmount.value;
    return Math.max(0, +rawTotal.toFixed(2));
  });

  const addToCart = (product, selectedSize = 'Standard', sizePriceMultiplier = 1, customizations = '') => {
    const itemPrice = +(product.price * sizePriceMultiplier).toFixed(2);
    const productId = product.id || product._id;
    const existingIndex = items.value.findIndex(
      i => i.productId === productId && i.size === selectedSize && i.customizations === customizations
    );

    if (existingIndex > -1) {
      items.value[existingIndex].quantity += 1;
    } else {
      items.value.push({
        productId: productId,
        name: product.name,
        image: product.images?.[0] || '',
        price: itemPrice,
        size: selectedSize,
        customizations,
        quantity: 1,
        category: product.category
      });
    }

    saveCart();
  };

  const updateQuantity = (index, delta) => {
    if (items.value[index]) {
      items.value[index].quantity += delta;
      if (items.value[index].quantity <= 0) {
        items.value.splice(index, 1);
      }
    }
    saveCart();
  };

  const removeItem = (index) => {
    items.value.splice(index, 1);
    saveCart();
  };

  const applyCoupon = (code) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'BAKERY20' || cleanCode === 'SWEET20') {
      appliedCoupon.value = { code: cleanCode, discountPercent: 20 };
      couponDiscountAmount.value = +(subtotal.value * 0.20).toFixed(2);
      return { success: true, message: '20% Special Bakery Discount Applied!' };
    } else if (cleanCode === 'CHEF10') {
      appliedCoupon.value = { code: cleanCode, discountPercent: 10 };
      couponDiscountAmount.value = +(subtotal.value * 0.10).toFixed(2);
      return { success: true, message: '10% Chef Coupon Applied!' };
    }
    return { success: false, message: 'Invalid or expired coupon code' };
  };

  const clearCart = () => {
    items.value = [];
    appliedCoupon.value = null;
    couponDiscountAmount.value = 0;
    saveCart();
  };

  return {
    items,
    deliveryType,
    appliedCoupon,
    couponDiscountAmount,
    cartCount,
    subtotal,
    tax,
    total,
    addToCart,
    updateQuantity,
    removeItem,
    applyCoupon,
    clearCart
  };
});

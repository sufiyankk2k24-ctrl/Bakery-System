<template>
  <div class="order-success-page max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
    <!-- Success Banner (Hidden on Print) -->
    <div class="no-print text-center bg-white p-8 sm:p-12 rounded-2xl space-y-6 border border-emerald-200 shadow-xl relative overflow-hidden">
      <div class="w-20 h-20 rounded-2xl bg-emerald-600 p-0.5 mx-auto shadow-md flex items-center justify-center text-white">
        <CheckCircle class="w-10 h-10" />
      </div>

      <div class="space-y-2">
        <span class="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-bold uppercase tracking-wider">
          Order Received & Confirmed
        </span>
        <h1 class="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Thank You For Choosing Kaka Khel Bakery!</h1>
        <p class="text-sm text-stone-600 font-mono">
          Order Reference ID: <strong class="text-amber-700">{{ orderId }}</strong>
        </p>
      </div>

      <!-- Live Fulfillment Stepper Tracker -->
      <div class="pt-8 border-t border-stone-200 space-y-4">
        <h3 class="text-xs font-bold text-stone-500 uppercase tracking-widest text-left">Bakery Kitchen Fulfillment Status</h3>
        
        <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
          <div
            v-for="(step, idx) in steps"
            :key="idx"
            class="p-3 rounded-xl border text-xs font-bold space-y-1.5 transition-all"
            :class="idx <= activeStepIndex ? 'bg-amber-100 border-amber-300 text-amber-900' : 'bg-stone-50 border-stone-200 text-stone-400'"
          >
            <div
              class="w-7 h-7 rounded-full mx-auto flex items-center justify-center font-bold text-xs"
              :class="idx <= activeStepIndex ? 'bg-amber-600 text-white' : 'bg-stone-200 text-stone-500'"
            >
              {{ idx + 1 }}
            </div>
            <span class="block truncate">{{ step }}</span>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="pt-6 flex flex-wrap items-center justify-center gap-4">
        <button
          @click="printReceipt"
          class="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center space-x-2 shadow-md"
        >
          <Printer class="w-4 h-4" />
          <span>Print Order Receipt</span>
        </button>
        
        <router-link
          to="/shop"
          class="px-6 py-3 rounded-xl bg-stone-100 border border-stone-300 hover:border-amber-500 text-stone-800 text-xs font-semibold"
        >
          Back To Bakery Menu
        </router-link>
      </div>
    </div>



  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { CheckCircle, Printer } from 'lucide-vue-next';

const printReceipt = () => {
  const invoice = sampleInvoice.value;
  const itemsHtml = invoice.items.map(item => `
    <tr style="border-bottom: 1px solid #e5e7eb;">
      <td style="padding: 12px 0;"><strong>${item.name}</strong><br/><span style="font-size: 10px; color: #6b7280;">${item.size}</span></td>
      <td style="padding: 12px 0; text-align: center;">${item.quantity}</td>
      <td style="padding: 12px 0; text-align: right;">PKR ${item.price.toFixed(2)}</td>
      <td style="padding: 12px 0; text-align: right;"><strong>PKR ${(item.price * item.quantity).toFixed(2)}</strong></td>
    </tr>
  `).join('');

  const html = `
    <html>
      <head>
        <title>Receipt - ${invoice.orderNumber}</title>
        <style>
          body { font-family: monospace; color: #1c1917; max-width: 600px; margin: 0 auto; padding: 40px; }
          .header { text-align: center; border-bottom: 1px solid #d6d3d1; padding-bottom: 24px; margin-bottom: 24px; }
          .header h1 { font-family: serif; text-transform: uppercase; letter-spacing: 0.1em; margin: 0 0 8px 0; }
          .header p { font-size: 12px; color: #78716c; margin: 4px 0; }
          .details { display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 24px; line-height: 1.5; }
          table { width: 100%; text-align: left; border-collapse: collapse; margin-bottom: 24px; font-size: 12px; }
          th { border-bottom: 1px solid #78716c; padding-bottom: 8px; }
          .totals { display: flex; justify-content: flex-end; font-size: 12px; }
          .totals-table { width: 50%; line-height: 1.8; }
          .totals-table .total-row { border-top: 1px solid #78716c; font-weight: bold; font-size: 14px; margin-top: 8px; padding-top: 8px; display: flex; justify-content: space-between; }
          .footer { text-align: center; margin-top: 48px; font-size: 12px; color: #78716c; }
          .footer p { margin: 4px 0; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Kaka Khel Bakery</h1>
          <p>📍 Kaka Khel, DHA2, Islamabad</p>
          <p>📞 +92 (300) 555-BAKE</p>
        </div>
        <div class="details">
          <div>
            <p><strong>Order #:</strong> ${invoice.orderNumber}</p>
            <p><strong>Date:</strong> ${new Date(invoice.createdAt).toLocaleString()}</p>
            <p><strong>Customer:</strong> ${invoice.customerName}</p>
          </div>
          <div style="text-align: right;">
            <p><strong>Payment:</strong> ${invoice.paymentMethod}</p>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Item Description</th>
              <th style="text-align: center;">Qty</th>
              <th style="text-align: right;">Price</th>
              <th style="text-align: right;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>
        <div class="totals">
          <div class="totals-table">
            <div style="display: flex; justify-content: space-between;"><span>Subtotal:</span><strong>PKR ${invoice.subtotal.toFixed(2)}</strong></div>
            <div style="display: flex; justify-content: space-between;"><span>Tax (5%):</span><strong>PKR ${invoice.tax.toFixed(2)}</strong></div>
            <div style="display: flex; justify-content: space-between; color: #047857;"><span>Discount:</span><strong>- PKR ${invoice.discount.toFixed(2)}</strong></div>
            <div class="total-row"><span>Total Amount:</span><span>PKR ${invoice.totalAmount.toFixed(2)}</span></div>
          </div>
        </div>
        <div class="footer">
          <p style="font-weight: bold; color: #292524;">Thank you for your purchase!</p>
          <p>Freshly baked memories, every day.</p>
        </div>
        <script>
          window.onload = () => {
            window.print();
            setTimeout(() => { window.close(); }, 500);
          };
        <\/script>
      </body>
    </html>
  `;
  
  const printWindow = window.open('', '_blank');
  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
};

const route = useRoute();
const orderId = computed(() => route.params.id || 'KKB-94821');

const steps = ['Pending', 'Confirmed', 'Preparing', 'Ready', 'Completed'];
const activeStepIndex = ref(2); // Mock active at "Preparing"

const sampleInvoice = computed(() => ({
  orderNumber: orderId.value,
  customerName: 'Valued Customer',
  customerEmail: 'customer@bakery.com',
  items: [
    { name: 'Artisanal Royal Chocolate Cake', price: 45, quantity: 1, size: '1kg (Serves 8)' },
    { name: 'French Butter Croissant', price: 4.5, quantity: 2, size: 'Single Piece' }
  ],
  subtotal: 54.00,
  tax: 2.70,
  discount: 5.00,
  totalAmount: 51.70,
  paymentMethod: 'Credit Card',
  createdAt: new Date()
}));
</script>

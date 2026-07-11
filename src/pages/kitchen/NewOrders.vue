<script setup>
import { ref, onMounted } from 'vue';

const orders = ref([]);
const loading = ref(true);
const error = ref('');

const fetchOrders = async () => {
  try {
    const response = await fetch(
      'https://g2-sat-11-pos.onrender.com/api/orders'
    );

    if (!response.ok) {
      throw new Error('Failed to fetch orders');
    }

    const data = await response.json();

    console.log("Orders API:", data);

    // API returns array
    orders.value = data;

    // If API returns object:
    // {
    //   "data": [...]
    // }
    // Use:
    // orders.value = data.data;

  } catch (err) {
    console.error(err);
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchOrders();
});
</script>


<template>
  <div class="min-h-screen bg-slate-50 p-8">

    <!-- Loading -->
    <div v-if="loading" class="text-center py-10">
      Loading orders...
    </div>


    <!-- Error -->
    <div v-else-if="error" class="text-center text-red-500 py-10">
      {{ error }}
    </div>


    <!-- Orders -->
    <div v-else class="flex flex-wrap gap-6">

      <div
        v-for="order in orders"
        :key="order.id"
        class="w-full max-w-sm bg-white rounded-xl border border-gray-100 shadow-sm p-6"
      >

        <!-- Header -->
        <div class="flex justify-between items-start mb-4">

          <h2 class="text-xl font-bold text-gray-900">
            Order #{{ order.id }}
          </h2>

          <span
            class="bg-blue-50 text-blue-600 text-xs font-medium px-2.5 py-1 rounded-md border border-blue-100"
          >
            New Order
          </span>

        </div>


        <!-- Customer -->
        <div class="flex gap-4 text-gray-500 text-sm mb-6">

          <span>
            👤 {{ order.customer }}
          </span>

          <span>
            📍 {{ order.table }}
          </span>

        </div>


        <!-- Items -->
        <div class="space-y-4 mb-6">

          <div
            v-for="item in order.items"
            :key="item.id"
            class="flex items-start gap-3"
          >

            <span
              class="bg-orange-50 text-orange-600 font-bold rounded-full w-6 h-6 flex items-center justify-center text-xs"
            >
              {{ item.qty }}
            </span>


            <div>

              <p class="font-medium text-gray-800">
                {{ item.name }}
              </p>


              <p
                v-if="item.note"
                class="text-xs text-gray-400 italic"
              >
                Note: {{ item.note }}
              </p>

            </div>

          </div>

        </div>


        <!-- Footer -->
        <div class="border-t border-gray-100 pt-4">

          <p class="text-xs text-gray-400 mb-4">
            Ordered: {{ order.time }}
          </p>


          <button
            class="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg transition"
          >
            ✓ Start Cooking
          </button>

        </div>


      </div>


      <!-- Empty -->
      <div
        v-if="orders.length === 0"
        class="text-center w-full text-gray-500"
      >
        No orders found.
      </div>


    </div>

  </div>
</template>
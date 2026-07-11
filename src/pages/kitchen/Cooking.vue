<script setup>
import { ref, onMounted } from "vue";

const order = ref({});
const orderItems = ref([]);

const loading = ref(true);
const error = ref("");

const fetchOrderDetail = async () => {
  try {
    const response = await fetch(
      "https://g2-sat-11-pos.onrender.com/api/orders/1003"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch order");
    }

    const data = await response.json();

    console.log("Order Detail API:", data);

    order.value = data;

    orderItems.value = data.items || [];

  } catch (err) {
    console.error(err);
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};


onMounted(() => {
  fetchOrderDetail();
});
</script>


<template>

  <div class="bg-gray-100 min-h-screen flex items-center justify-center p-6">

    <!-- Loading -->
    <div v-if="loading">
      Loading order...
    </div>


    <!-- Error -->
    <div v-else-if="error" class="text-red-500">
      {{ error }}
    </div>


    <div
      v-else
      class="w-full max-w-xl bg-white rounded-3xl shadow-lg overflow-hidden"
    >

      <!-- Header -->
      <div class="p-6 flex justify-between items-start">

        <div>

          <h2 class="text-3xl font-bold text-slate-900">
            Order #{{ order.id }}
          </h2>


          <div class="flex items-center gap-6 mt-4 text-gray-500">

            <div class="flex items-center gap-2">
              👤
              <span>
                {{ order.customer }}
              </span>
            </div>


            <div class="flex items-center gap-2">
              📍
              <span>
                {{ order.table }}
              </span>
            </div>


          </div>

        </div>


        <span
          class="px-6 py-2 rounded-full bg-orange-50 border border-orange-200 text-orange-600 font-medium"
        >
          {{ order.status }}
        </span>


      </div>


      <div class="border-t"></div>


      <!-- Items -->
      <div class="p-6 space-y-8">


        <div
          v-for="item in orderItems"
          :key="item.id"
          class="flex gap-4"
        >

          <div
            class="w-12 h-12 rounded-full bg-orange-50 text-orange-600 font-bold flex items-center justify-center"
          >
            {{ item.qty }}
          </div>


          <div>

            <h3 class="text-2xl font-semibold text-slate-900">
              {{ item.name }}
            </h3>


            <p
              v-if="item.note"
              class="mt-2 italic text-gray-500"
            >
              Note: {{ item.note }}
            </p>


          </div>


        </div>


        <div class="border-t"></div>


        <!-- Footer -->

        <div class="flex justify-between items-center">

          <p class="text-gray-500">
            Ordered: {{ order.time }}
          </p>


          <div
            class="bg-gray-100 rounded-2xl px-5 py-3 flex items-center gap-2"
          >

            ⏱

            <span class="font-bold text-lg">
              {{ order.duration }}
            </span>

          </div>


        </div>


        <!-- Button -->

        <button
          class="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-2xl font-semibold text-xl flex items-center justify-center gap-3 transition"
        >
          ✓ Mark Ready
        </button>


      </div>

    </div>


  </div>

</template>
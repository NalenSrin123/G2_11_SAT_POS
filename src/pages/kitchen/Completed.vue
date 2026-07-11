<script setup>
import { ref, onMounted } from 'vue'

const completedOrders = ref([])
const loading = ref(true)
const error = ref('')

const API_URL = 'https://g2-sat-11-pos.onrender.com/api/orders/completed'


const fetchCompletedOrders = async () => {
  try {
    loading.value = true
    error.value = ''

    const response = await fetch(API_URL)

    console.log("API Status:", response.status)

    if (!response.ok) {
      throw new Error(`Failed to fetch completed orders (${response.status})`)
    }

    const data = await response.json()

    console.log("Completed Orders API:", data)


    // Handle API response
    if (Array.isArray(data)) {
      completedOrders.value = data
    } 
    else if (data.data && Array.isArray(data.data)) {
      completedOrders.value = data.data
    } 
    else {
      completedOrders.value = []
    }


  } catch (err) {

    console.error("API Error:", err)

    error.value = err.message

  } finally {

    loading.value = false

  }
}


onMounted(() => {
  fetchCompletedOrders()
})

</script>



<template>

  <div class="min-h-screen bg-gray-50 p-6">


    <!-- Loading -->
    <div 
      v-if="loading" 
      class="text-center py-10 text-gray-500"
    >
      Loading completed orders...
    </div>



    <!-- Error -->
    <div
      v-else-if="error"
      class="text-center py-10 text-red-500"
    >
      {{ error }}
    </div>




    <!-- Orders -->
    <div v-else>


      <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
      >



        <div
          v-for="order in completedOrders"
          :key="order.id"
          class="bg-white rounded-xl shadow-sm border p-4 min-h-[260px] flex flex-col justify-between"
        >



          <!-- Header -->
          <div>


            <div class="flex justify-between items-center">


              <h2 class="font-bold text-lg text-gray-800">
                Order #{{ order.id }}
              </h2>



              <span
                class="bg-green-100 text-green-600 text-xs px-3 py-1 rounded-full"
              >
                Completed
              </span>


            </div>




            <!-- Customer -->
            <div class="flex gap-4 text-xs text-gray-500 mt-3">


              <span>
                👤 {{ order.customer || 'Unknown' }}
              </span>



              <span class="text-red-500">
                📍 {{ order.table || 'No table' }}
              </span>


            </div>




            <hr class="my-3 border-gray-100">





            <!-- Items -->
            <div class="space-y-3">


              <div
                v-for="(item,index) in order.items"
                :key="index"
                class="flex gap-3 items-start"
              >


                <span
                  class="w-6 h-6 flex items-center justify-center rounded-full bg-orange-100 text-orange-600 text-xs font-bold"
                >
                  {{ item.qty }}
                </span>



                <div>


                  <p class="text-sm font-semibold text-gray-800">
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


          </div>





          <!-- Time -->
          <div>


            <hr class="my-3 border-gray-100">


            <p class="text-xs text-gray-400">
              Ordered:
              {{ order.time || order.createdAt }}
            </p>


          </div>




        </div>





        <!-- Empty -->
        <div
          v-if="completedOrders.length === 0"
          class="col-span-full text-center text-gray-500 py-10"
        >
          No completed orders found.
        </div>




      </div>


    </div>



  </div>


</template>
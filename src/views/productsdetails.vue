<template>
  <div class="min-h-screen bg-gray-50 p-6 md:p-8">
    <div class="max-w-3xl mx-auto">
      
      <!-- Navigation Back Button -->
      <router-link 
        to="/" 
        class="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-6 transition-colors"
      >
        ← Back to Inventory
      </router-link>

      <!-- Loading State -->
      <div v-if="isLoading" class="bg-white p-8 rounded-xl border border-gray-200 text-center text-gray-500 shadow-sm">
        Fetching device details...
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="bg-red-50 border border-red-200 text-red-700 p-6 rounded-xl text-center">
        {{ error }}
      </div>

      <!-- Product Specification View -->
      <div v-else-if="product" class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div class="p-6 md:p-8">
          
          <!-- Header -->
          <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-6 border-b border-gray-100">
            <div>
              <span class="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider mb-2">
                ID: {{ product.id }}
              </span>
              <h1 class="text-2xl font-bold text-gray-900">{{ product.name }}</h1>
            </div>
            
            <!-- Link to Edit Page -->
            <router-link 
              :to="`/edit-product/${product.id}`" 
              class="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Edit Device
            </router-link>
          </div>

          <!-- Specifications Section -->
          <div>
            <h2 class="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Device Specifications</h2>
            
            <!-- Dynamic Spec Rendering -->
            <!-- Iterates over whatever key/value pairs exist in the product.data object -->
            <div v-if="product.data && Object.keys(product.data).length > 0" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div 
                v-for="(value, key) in product.data" 
                :key="key" 
                class="bg-gray-50 p-4 rounded-lg border border-gray-100"
              >
                <p class="text-xs font-medium text-gray-500 capitalize">{{ key.replace(/_/g, ' ') }}</p>
                <p class="text-base font-semibold text-gray-900 mt-1">{{ value }}</p>
              </div>
            </div>

            <!-- Fallback if product.data is null -->
            <div v-else class="text-sm text-gray-500 italic py-4 bg-gray-50 rounded-lg text-center">
              No extra technical specifications were provided for this device.
            </div>
          </div>

        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const product = ref(null)
const isLoading = ref(true)
const error = ref(null)

// GET by ID function
const fetchProductDetails = async () => {
  // Extract the 'id' parameter from the active route URL
  const productId = route.params.id

  try {
    isLoading.value = true
    const response = await fetch(`https://api.restful-api.dev/objects/${productId}`)
    
    if (!response.ok) {
      throw new Error('Device not found or API unavailable.')
    }

    const data = await response.json()
    product.value = data
  } catch (err) {
    console.error('Error fetching details:', err)
    error.value = 'Could not load details for this device. It may not exist.'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchProductDetails()
})
</script>
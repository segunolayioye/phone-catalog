<template>
  <div class="min-h-screen bg-gray-50 p-6 md:p-8">
    <div class="max-w-2xl mx-auto">
      
      <!-- Navigation Back Button -->
      <router-link 
        to="/" 
        class="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-6 transition-colors"
      >
        ← Back to Inventory
      </router-link>

      <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div class="p-6 md:p-8">
          <h1 class="text-2xl font-bold text-gray-900 mb-6">Edit Device</h1>
          
          <!-- Loading State -->
          <div v-if="isLoading" class="text-center text-gray-500 py-8">
            Loading device data...
          </div>

          <!-- Edit Form -->
          <form v-else @submit.prevent="updateDevice" class="space-y-6">
            
            <!-- Basic Info -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Device Name *</label>
              <input 
                v-model="form.name" 
                type="text" 
                required 
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Price -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                <input 
                  v-model="form.data.price" 
                  type="number" 
                  step="0.01"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>

              <!-- Year -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Release Year</label>
                <input 
                  v-model="form.data.year" 
                  type="number" 
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>
              
              <!-- CPU Model -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">CPU Model</label>
                <input 
                  v-model="form.data['CPU model']" 
                  type="text" 
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>

              <!-- Hard Disk Size -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Hard Disk Size</label>
                <input 
                  v-model="form.data['Hard disk size']" 
                  type="text" 
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>
            </div>

            <!-- Submit & Status -->
            <div class="pt-4 flex items-center justify-between border-t border-gray-100">
              <span class="text-sm" :class="statusMessage.includes('Error') ? 'text-red-500' : 'text-green-600'">
                {{ statusMessage }}
              </span>
              
              <button 
                type="submit" 
                :disabled="isSubmitting"
                class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {{ isSubmitting ? 'Updating...' : 'Update Device' }}
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const isLoading = ref(true)
const isSubmitting = ref(false)
const statusMessage = ref('')

// The form data structure
const form = ref({
  name: '',
  data: {
    year: null,
    price: null,
    'CPU model': '',
    'Hard disk size': ''
  }
})

// 1. Fetch the existing data when the page loads
const fetchCurrentDevice = async () => {
  const productId = route.params.id
  try {
    const response = await fetch(`https://api.restful-api.dev/objects/${productId}`)
    if (!response.ok) throw new Error('Device not found')
    
    const deviceData = await response.json()
    
    // Populate our reactive form with the API data
    form.value.name = deviceData.name
    // We check if data exists before assigning it, to prevent errors on empty objects
    if (deviceData.data) {
      form.value.data = { ...form.value.data, ...deviceData.data }
    }
  } catch (error) {
    console.error(error)
    statusMessage.value = 'Error: Could not load device data.'
  } finally {
    isLoading.value = false
  }
}

// 2. Send the updated data back to the API
const updateDevice = async () => {
  isSubmitting.value = true
  statusMessage.value = ''
  const productId = route.params.id

  try {
    const response = await fetch(`https://api.restful-api.dev/objects/${productId}`, {
      method: 'PUT', // PUT replaces the existing data with our new data
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(form.value)
    })

    if (!response.ok) {
      throw new Error('Failed to update')
    }

    statusMessage.value = 'Success! Device updated.'
    
    // Redirect back to the main list after 1 second
    setTimeout(() => {
      router.push('/')
    }, 1000)

  } catch (error) {
    console.error(error)
    statusMessage.value = 'Error: You can only edit devices you created.'
  } finally {
    isSubmitting.value = false
  }
}

// Run the fetch function as soon as the component mounts
onMounted(() => {
  fetchCurrentDevice()
})
</script>
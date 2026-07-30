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
          <h1 class="text-2xl font-bold text-gray-900 mb-6">Add New Device</h1>
          
          <!-- Product Form -->
          <form @submit.prevent="submitForm" class="space-y-6">
            
            <!-- Basic Info -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Device Name *</label>
              <input 
                v-model="form.name" 
                type="text" 
                required 
                placeholder="e.g., Apple MacBook Pro 16"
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
                  placeholder="1849.99"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>

              <!-- Year -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Release Year</label>
                <input 
                  v-model="form.data.year" 
                  type="number" 
                  placeholder="2023"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>

              <!-- CPU Model -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">CPU Model</label>
                <input 
                  v-model="form.data['CPU model']" 
                  type="text" 
                  placeholder="Intel Core i9"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>

              <!-- Hard Disk Size -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Hard Disk Size</label>
                <input 
                  v-model="form.data['Hard disk size']" 
                  type="text" 
                  placeholder="1 TB"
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
                {{ isSubmitting ? 'Saving...' : 'Save Device' }}
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isSubmitting = ref(false)
const statusMessage = ref('')

// Reactive object representing our payload
const form = ref({
  name: '',
  data: {
    year: null,
    price: null,
    'CPU model': '',
    'Hard disk size': ''
  }
})

// POST: Create a new product
const submitForm = async () => {
  isSubmitting.value = true
  statusMessage.value = ''

  try {
    const response = await fetch('https://api.restful-api.dev/objects', {
      method: 'POST', // Tell the API we are creating data
      headers: {
        'Content-Type': 'application/json' // Tell the API we are sending JSON text
      },
      // Convert our reactive Vue object into raw JSON text
      body: JSON.stringify(form.value)
    })

    if (!response.ok) {
      throw new Error('Failed to create device')
    }

    const result = await response.json()
    statusMessage.value = `Success! Created ID: ${result.id}`
    
    // Automatically redirect back to the main list after 1 second
    setTimeout(() => {
      router.push('/')
    }, 1000)

  } catch (error) {
    console.error(error)
    statusMessage.value = 'Error: Could not save the device.'
  } finally {
    isSubmitting.value = false
  }
}
</script>
<template>
  <div class="min-h-screen bg-gray-50 p-6 md:p-8">
    <div class="max-w-7xl mx-auto">
      
      <!-- Header Section -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Device Inventory</h1>
          <p class="text-sm text-gray-500 mt-1">Manage your electronic devices and specifications.</p>
        </div>
        
        <!-- Add New Route Link -->
       
      </div>

      <!-- Loading State -->
      <div v-if="isLoading" class="text-center py-12 text-gray-500 font-medium">
        Loading devices...
      </div>

      <!-- Responsive Grid Layout -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        
        <!-- Individual Card -->
        <div 
          v-for="item in items" 
          :key="item.id" 
          class="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col overflow-hidden"
        >
          <!-- Card Content -->
          <div class="p-5 flex-grow">
            <h2 class="text-lg font-semibold text-gray-800 truncate mb-4" :title="item.name">
              {{ item.name }}
            </h2>
            
            <!-- Details Container -->
            <div v-if="item.data" class="space-y-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg border border-gray-100">
              <div v-if="item.data.price" class="flex justify-between">
                <span class="font-medium text-gray-500">Price</span>
                <span class="text-gray-900 font-semibold">${{ item.data.price }}</span>
              </div>
              <div v-if="item.data.capacity || item.data.Capacity" class="flex justify-between">
                <span class="font-medium text-gray-500">Capacity</span>
                <span class="text-gray-900">{{ item.data.capacity || item.data.Capacity }}</span>
              </div>
              <div v-if="item.data.color || item.data.Color" class="flex justify-between">
                <span class="font-medium text-gray-500">Color</span>
                <span class="text-gray-900">{{ item.data.color || item.data.Color }}</span>
              </div>
            </div>
            
            <!-- Fallback if no extra data exists -->
            <div v-else class="text-sm text-gray-400 italic py-2">
              No additional specifications available.
            </div>
          </div>

          <!-- Card Actions (Footer) -->
          <div class="px-5 py-3 bg-gray-50 border-t border-gray-100 flex justify-between items-center mt-auto">
            
            <!-- View Route Link -->
            <router-link 
              :to="`/product/${item.id}`" 
              class="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
            >
              View Details
            </router-link>
            
            <div class="flex gap-4">
              <!-- Edit Route Link -->
              <router-link 
                :to="`/edit-product/${item.id}`" 
                class="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
              >
                Edit
              </router-link>
              
              <!-- Delete Button -->
              <button 
                @click="deleteItem(item.id)" 
                class="text-sm font-medium text-red-500 hover:text-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const items = ref([])
const isLoading = ref(true)

// GET: Fetch all products
const fetchItems = async () => {
  try {
    isLoading.value = true
    const response = await fetch('https://api.restful-api.dev/objects')
    const data = await response.json()
    items.value = data
  } catch (error) {
    console.error('Failed to fetch items:', error)
    alert('Failed to load inventory. Please try again.')
  } finally {
    isLoading.value = false
  }
}

// DELETE: Delete a product
const deleteItem = async (id) => {
  const isConfirmed = confirm('Are you sure you want to delete this device?')
  if (!isConfirmed) return

  try {
    const response = await fetch(`https://api.restful-api.dev/objects/${id}`, {
      method: 'DELETE',
    })
    
    // The API documentation states that only objects created via POST can be deleted.
    // Default objects will return an error if you try to delete them.
    if (response.ok) {
      // Remove the item from the local array so the UI updates without a page refresh
      items.value = items.value.filter(item => item.id !== id)
      alert('Device successfully deleted.')
    } else {
      alert('Action failed. Note: You can only delete devices that you created yourself.')
    }
  } catch (error) {
    console.error('Failed to delete item:', error)
  }
}

// Run the fetch function when the component mounts
onMounted(() => {
  fetchItems()
})
</script>
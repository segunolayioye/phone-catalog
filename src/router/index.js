import { createRouter, createWebHistory } from 'vue-router'
import products from '../views/products.vue'
import productdetails from '../views/productsdetails.vue'
import addproduct from '../views/addproduct.vue'
import editproduct from '../views/editproduct.vue'

const routes = [
  
{ path: '/',
name: 'products', 
component: products
},
{ path: '/product/:id',
  name: 'Productdetails', 
  component: productdetails
},
{ path: '/add-product',
   name: 'AddProduct', 
  component: addproduct
},
{ path: '/edit-product/:id',
  name: 'editproduct',
  component: editproduct
}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
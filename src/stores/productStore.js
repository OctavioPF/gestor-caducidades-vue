import { defineStore } from 'pinia'

export const useProductStore = defineStore('products', {
  state: () => ({
    products: JSON.parse(localStorage.getItem('products')) || []
  }),

  actions: {
    addProduct(product) {
      this.products.push(product)

      // 🔥 guardar automáticamente
      localStorage.setItem('products', JSON.stringify(this.products))
    },

    deleteProduct(id) {
      this.products = this.products.filter(p => p.id !== id)
      localStorage.setItem('products', JSON.stringify(this.products))
    }
  }
})
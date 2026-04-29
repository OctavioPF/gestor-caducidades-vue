<script setup>
import { ref } from 'vue'
import { useProductStore } from '../stores/productStore'

const stats = ref([
  { title: 'Total', value: 0, color: 'gray', icon: '📦' },
  { title: 'Vencidos', value: 0, color: 'red', icon: '⚠️' },
  { title: 'Críticos', value: 1, color: 'orange', icon: '🔥' },
  { title: 'Próximos', value: 0, color: 'yellow', icon: '⏳' },
  { title: 'Vigentes', value: 0, color: 'green', icon: '✅' }
])

import AddProductModal from '../components/AddProductModal.vue'
const store = useProductStore()
const showModal = ref(true)
</script>

<template>
  <div class="home">

    <!-- HEADER -->
    <header class="header">
      <div>
        <h1>Control de Caducidades</h1>
        <p>Gestión de productos de abarrotería</p>
      </div>

      <<button class="btn-primary" @click="showModal = true">
  + Agregar Producto
</button>
    </header>

    <!-- CARDS -->
    <section class="cards">
      <div
        v-for="stat in stats"
        :key="stat.title"
        class="card"
        :class="stat.color"
      >
        <span class="icon">{{ stat.icon }}</span>
        <h2>{{ stat.value }}</h2>
        <p>{{ stat.title }}</p>
      </div>
    </section>

    <!-- BUSCADOR -->
    <section class="search">
      <input placeholder="Buscar producto o código de barras..." />
    </section>

    <!-- EMPTY STATE -->
    <section class="empty">
      <div class="empty-box">
        <div class="box-icon">📦</div>
        <h3>No hay productos</h3>
        <p>Agrega tu primer producto para comenzar</p>
      </div>
    </section>

  </div>
  <AddProductModal 
  v-if="showModal" 
  @close="showModal = false" 
/>

<div v-if="store.products.length === 0" class="empty">
  <p>No hay productos</p>
</div>

<div v-else class="product-list">
  <div 
    v-for="product in store.products" 
    :key="product.id" 
    class="product-card"
  >
    <h3>{{ product.category }}</h3>
    <p>Código: {{ product.barcode || 'N/A' }}</p>
    <p>Caduca: {{ product.expirationDate }}</p>
    <p>Cantidad: {{ product.quantity }}</p>
  </div>
</div>
</template>

<style scoped>
.home {
  padding: 20px;
  font-family: 'Roboto', sans-serif;
  background: #f5f7fa;
  min-height: 100vh;
}

/* HEADER */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.header h1 {
  font-size: 22px;
  margin: 0;
}

.header p {
  color: #777;
  font-size: 14px;
}

/* BUTTON */
.btn-primary {
  background: linear-gradient(135deg, #04b500, #0689b0);
  border: none;
  padding: 10px 18px;
  color: white;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.3s;
}

.btn-primary:hover {
  transform: scale(1.05);
  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}

/* CARDS */
.cards {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 15px;
  margin-bottom: 20px;
}

.card {
  background: white;
  padding: 20px;
  border-radius: 15px;
  text-align: center;
  transition: 0.3s;
  cursor: pointer;
}

.card:hover {
  transform: translateY(-5px) scale(1.03);
}

/* COLORS */
.card.red { border: 2px solid #ff4d4d }
.card.orange { border: 2px solid #ff9800 }
.card.yellow { border: 2px solid #ffc107 }
.card.green { border: 2px solid #04b500 }
.card.gray { border: 2px solid #ccc }

/* ICON */
.icon {
  font-size: 22px;
}

/* SEARCH */
.search input {
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ddd;
  margin-bottom: 20px;
}

/* EMPTY */
.empty {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
}

.empty-box {
  text-align: center;
  color: #777;
  animation: fadeIn 0.6s ease;
}

.box-icon {
  font-size: 50px;
  margin-bottom: 10px;
}

/* ANIMATIONS */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/*modal*/
.modal-enter-active, .modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from {
  opacity: 0;
  transform: scale(0.8);
}

.modal-leave-to {
  opacity: 0;
  transform: scale(0.8);
}
</style>


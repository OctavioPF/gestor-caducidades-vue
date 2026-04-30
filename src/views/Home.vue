<script setup>
import { ref } from 'vue'
import { useProductStore } from '../stores/productStore'
import AddProductModal from '../components/AddProductModal.vue'
import ProductActionsModal from '../components/ProductActionsModal.vue'
import { computed } from 'vue'
const props = defineProps({
  product: Object
})
const selectedProduct = ref(null)
const showActions = ref(false)
const openAdd = () => {
  editingProduct.value = null
  showModal.value = true
}

const search = ref('')
const store = useProductStore()
const showModal = ref(false)
const editingProduct = ref(null)

const stats = computed(() => [
  {
    title: 'Total',
    value: store.products.length,
    color: 'gray',
    icon: '📦',
    filter: 'all'
  },
  {
    title: 'Vencidos',
    value: store.products.filter(p => getStatus(p.expirationDate) === 'expired').length,
    color: 'red',
    icon: '⚠️',
    filter: 'expired'
  },
  {
    title: 'Críticos',
    value: store.products.filter(p => getStatus(p.expirationDate) === 'critical').length,
    color: 'orange',
    icon: '🔥',
    filter: 'critical'
  },
  {
    title: 'Próximos',
    value: store.products.filter(p => getStatus(p.expirationDate) === 'near').length,
    color: 'yellow',
    icon: '⏳',
    filter: 'near'
  },
  {
    title: 'Vigentes',
    value: store.products.filter(p => getStatus(p.expirationDate) === 'valid').length,
    color: 'green',
    icon: '✅',
    filter: 'valid'
  }
])
const filter = ref('all') 
// all | expired | critical | near | valid
const getStatus = (date) => {
  const today = new Date()
  const exp = new Date(date)

  const diff = (exp - today) / (1000 * 60 * 60 * 24)

  if (diff < 0) return 'expired'
  if (diff <= 3) return 'critical'
  if (diff <= 7) return 'near'
  return 'valid'
}
const filteredProducts = computed(() => {
  return store.products.filter(product => {

    const text = search.value.toLowerCase()

    const matchSearch =
      (product.name || '').toLowerCase().includes(text) ||
      (product.barcode || '').toLowerCase().includes(text) ||
      (product.category || '').toLowerCase().includes(text)

    const matchFilter =
      filter.value === 'all' ||
      getStatus(product.expirationDate) === filter.value

    return matchSearch && matchFilter
  })
})
const openActions = (product) => {
  selectedProduct.value = product
  showActions.value = true
}
const handleDelete = (product) => {
  if (confirm('¿Eliminar producto?')) {
    store.deleteProduct(product.id)
    showActions.value = false
  }
}

const handleEdit = (product) => {
  editingProduct.value = product
  showModal.value = true
}
const updateProduct = (updatedProduct) => {
  const index = store.products.findIndex(p => p.id === updatedProduct.id)

  if (index !== -1) {
    store.products[index] = updatedProduct

    localStorage.setItem(
      'products',
      JSON.stringify(store.products)
    )
  }
}
</script>

<template>
  <div class="home">

    <!-- HEADER -->
    <header class="header">
      <div>
        <h1>Control de Caducidades</h1>
        <p>Gestión de productos de abarrotería</p>
      </div>

      <!-- ✅ BOTÓN CORREGIDO -->
      <button class="btn-primary" @click="openAdd">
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
        @click="filter = stat.filter"
      >
        <span class="icon">{{ stat.icon }}</span>
        <h2>{{ stat.value }}</h2>
        <p>{{ stat.title }}</p>
      </div>
    </section>

    <!-- BUSCADOR -->
    <section class="search">
      <input 
  v-model="search"
  placeholder="Buscar producto o código de barras..." 
/>
    </section>

    <!-- LISTA / EMPTY -->
    <div v-if="store.products.length === 0" class="empty">
      <div class="empty-box">
        <div class="box-icon">📦</div>
        <h3>No hay productos</h3>
        <p>Agrega tu primer producto para comenzar</p>
      </div>
    </div>

    <div v-else class="product-list">
      <div 
v-for="product in filteredProducts"
        :key="product.id" 
        class="product-card"
        @click="openActions(product)"
      >
        <h3>{{ product.name }}</h3>
        <p>{{ product.category }}</p>
        <p>Caduca: {{ product.expirationDate }}</p>
      </div>
    </div>

  </div>

  <!-- ✅ MODAL (ESTO TE FALTABA) -->
<AddProductModal 
  v-if="showModal"
  :product="editingProduct"
  @close="showModal = false"
  @save="store.addProduct"
  @update="updateProduct"
/>
  <ProductActionsModal 
  v-if="showActions"
  :product="selectedProduct"
  @close="showActions = false"
  @delete="handleDelete"
  @edit="handleEdit"
/>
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
/* GRID DE PRODUCTOS */
.product-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

/* CARD */
.product-card {
  background: white;
  border-radius: 16px;
  padding: 18px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  animation: fadeUp 0.4s ease;
}

/* HOVER */
.product-card:hover {
  transform: translateY(-6px) scale(1.02);
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
}

/* TEXTO */
.product-card h3 {
  margin: 0;
  font-size: 16px;
  color: #333;
}

.product-card p {
  margin: 5px 0;
  font-size: 14px;
  color: #666;
}

/* BADGE DE CATEGORÍA */
.product-card::after {
  content: attr(data-category);
  position: absolute;
  top: 12px;
  right: 12px;
  background: #eee;
  color: #333;
  font-size: 11px;
  padding: 4px 8px;
  border-radius: 12px;
}

/* COLORES POR ESTADO */

/* 🔴 Vencido */
.product-card.expired {
  border-left: 6px solid #ff4d4d;
}

/* 🟠 Crítico */
.product-card.critical {
  border-left: 6px solid #ff9800;
}

/* 🟡 Próximo */
.product-card.near {
  border-left: 6px solid #ffc107;
}

/* 🟢 Vigente */
.product-card.valid {
  border-left: 6px solid #04b500;
}

/* ANIMACIÓN */
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>


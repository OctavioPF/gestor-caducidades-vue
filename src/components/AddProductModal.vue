<script setup>
const props = defineProps({
  product: Object // opcional
})
import { computed } from 'vue'
import { ref } from 'vue'
import { useProductStore } from '../stores/productStore'
const store = useProductStore()
const emit = defineEmits(['close', 'save', 'update'])
const name = ref('')
const barcode = ref('')
const category = ref('')
const expirationDate = ref('')
const quantity = ref(1)

const categories = [
  'Bebidas',
  'Lácteos',
  'Abarrotes',
  'Snacks',
  'higiene personal','detergentes','suavissantes','sopas'
]

const save = () => {
  if (!category.value || !expirationDate.value) {
    alert('Completa los campos obligatorios')
    return
  }

  store.addProduct({
    id: Date.now(),
    name: name.value,
    barcode: barcode.value,
    category: category.value,
    expirationDate: expirationDate.value,
    quantity: quantity.value
  })

  if (isEdit.value) {
    emit('update', productData) // ✏️ editar
  } else {
    emit('save', productData) // ➕ nuevo
  }

  emit('close')

}

 const productData = {
    id: props.product?.id || Date.now(),
    name: name.value,
    barcode: barcode.value,
    category: category.value,
    expirationDate: expirationDate.value,
    quantity: quantity.value
  }

const isEdit = computed(() => !!props.product)
</script>

<template>
  
  <div class="overlay" @click.self="emit('close')">
    
    <div class="modal">
<h2>{{ isEdit ? 'Editar Producto' : 'Agregar Producto' }}</h2>      <label>Nombre producto</label>
<input v-model="name" placeholder="Ej: leche 1L..." />

      <!-- Código de barras -->
      <label>Código de barras</label>
      <div class="input-icon">
        <input v-model="barcode" placeholder="4 ultimos digitos" />
      </div>

      <!-- Categoría -->
      <label>Categoría *</label>
      <select v-model="category">
        <option disabled value="">Selecciona una categoría</option>
        <option v-for="cat in categories" :key="cat">
          {{ cat }}
        </option>
      </select>

      <!-- Fecha -->
      <label>Fecha de caducidad *</label>
      <input type="date" v-model="expirationDate" />

      <!-- Cantidad -->
      <label>Cantidad</label>
      <input type="number" v-model="quantity" min="1" />

      <!-- BOTONES -->
      <div class="actions">
        <button class="cancel" @click="emit('close')">Cancelar</button>
<button class="save" @click="save">
  Guardar
</button>      </div>
    </div>

  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.4);
  display: flex;
  justify-content: center;
  align-items: center;
}

/* MODAL */
.modal {
  background: white;
  padding: 25px;
  border-radius: 15px;
  width: 380px;
  animation: scaleIn 0.3s ease;
}

.modal h2 {
  margin-bottom: 15px;
}

/* LABELS */
label {
  font-size: 13px;
  margin-top: 10px;
  display: block;
  color: #555;
}

/* INPUTS */
input, select {
  width: 100%;
  padding: 10px;
  margin-top: 5px;
  border-radius: 8px;
  border: 1px solid #ddd;
}

/* INPUT ICON */
.input-icon {
  position: relative;
}

.input-icon span {
  position: absolute;
  right: 10px;
  top: 10px;
}

/* BOTONES */
.actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 15px;
  gap: 10px;
}

.cancel {
  background: #ccc;
  border: none;
  padding: 8px 12px;
  border-radius: 8px;
}

.save {
  background: linear-gradient(135deg, #04b500, #0689b0);
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 8px;
}

/* ANIMACIÓN */
@keyframes scaleIn {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
</style>
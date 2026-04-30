<script setup>
const props = defineProps({
  product: Object
})

const emit = defineEmits(['close', 'delete', 'edit'])
</script>

<template>
  <div class="overlay" @click.self="emit('close')">
    <div class="modal">
      <h3>{{ product.name }}</h3>

      <button class="edit" @click="emit('edit', product)">
        ✏️ Editar
      </button>

      <button class="delete" @click="emit('delete', product)">
        🗑️ Eliminar
      </button>

      <button class="cancel" @click="emit('close')">
        Cancelar
      </button>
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

.modal {
  background: white;
  padding: 20px;
  border-radius: 15px;
  width: 280px;
  text-align: center;
  animation: scaleIn 0.3s ease;
}

button {
  width: 100%;
  margin-top: 10px;
  padding: 10px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.edit {
  background: #0689b0;
  color: white;
}

.delete {
  background: #ff4d4d;
  color: white;
}

.cancel {
  background: #ccc;
}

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
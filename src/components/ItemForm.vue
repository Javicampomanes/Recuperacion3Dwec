<template>
  <div class="form-container">
    <h3>Añadir Nuevo Elemento</h3>
    <div class="input-group">
      <input v-model="nombre" placeholder="Ej: Monitor, VS Code..." />
      <select v-model="tipo">
        <option value="Software">Software</option>
        <option value="Hardware">Hardware</option>
      </select>
      <button @click="enviarDatos">Agregar</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

// Estado local del formulario
const nombre = ref('');
const tipo = ref('Software');

// Definimos el evento que enviará los datos al padre (App.vue)
const emit = defineEmits(['add-item']);

const enviarDatos = () => {
  if (nombre.value.trim() !== '') {
    emit('add-item', { 
      tipo: tipo.value, 
      nombre: nombre.value 
    });
    // Limpiamos el campo después de añadir
    nombre.value = '';
  } else {
    alert("Por favor, escribe un nombre");
  }
};
</script>

<style scoped>
.form-container {
  background: #fdfdfd;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #eee;
  margin-bottom: 20px;
}
.input-group {
  display: flex;
  gap: 10px;
}
input, select {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
button {
  background-color: #42b883;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
}
button:hover {
  background-color: #33a06f;
}
</style>
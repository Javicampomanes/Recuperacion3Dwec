<template>
  <div class="container">
    <header>
      <h1>Gestor de Inventario Pro</h1>
      <p>Plan de Recuperación - DWEC</p>
    </header>

    <ItemForm @add-item="handleAddItem" />

    <hr />

    <section class="inventory-list">
      <h2>Mi Listado Dinámico</h2>
      <div v-if="items.length === 0" class="empty-msg">
        No hay elementos en el inventario. ¡Añade el primero!
      </div>
      
      <ul>
        <li v-for="item in items" :key="item.id" class="item-card">
          <span class="icon">{{ item.icono }}</span>
          <div class="info">
            <strong>{{ item.nombre }}</strong>
            <small>{{ item.tipo }}</small>
          </div>
          <button @click="removeItem(item.id)" class="btn-delete">Eliminar</button>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
// Importamos el componente que acabas de crear
import ItemForm from './components/ItemForm.vue';
// Importamos la lógica (objetos y persistencia)
import { ContentFactory } from './logic/ContentFactory';
import { StorageManager } from './logic/Storage';

// Estado de la aplicación
const items = ref([]);
const factory = new ContentFactory();

// Al cargar la app, recuperamos los datos de LocalStorage
onMounted(() => {
  items.value = StorageManager.load();
});

// Función que recibe los datos del formulario (ItemForm.vue)
const handleAddItem = (data) => {
  // Usamos el patrón Abstract Factory para crear el objeto
  const newItem = factory.createItem(data.tipo, data.nombre);
  
  // Lo añadimos a la lista reactiva
  items.value.push(newItem);
  
  // Guardamos en LocalStorage
  StorageManager.save(items.value);
};

// Función para borrar elementos
const removeItem = (id) => {
  items.value = items.value.filter(i => i.id !== id);
  StorageManager.save(items.value);
};
</script>

<style>
/* Estilos básicos para que se vea bien */
.container { font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 2rem auto; padding: 20px; color: #2c3e50; }
header { text-align: center; margin-bottom: 2rem; }
h1 { color: #42b883; }
hr { border: 0; border-top: 1px solid #eee; margin: 2rem 0; }
.item-card { 
  display: flex; align-items: center; background: #f9f9f9; 
  padding: 10px 15px; margin-bottom: 10px; border-radius: 8px; 
  border-left: 5px solid #42b883;
}
.icon { font-size: 1.5rem; margin-right: 15px; }
.info { flex-grow: 1; display: flex; flex-direction: column; }
.btn-delete { background: #ff7675; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; }
.btn-delete:hover { background: #d63031; }
.empty-msg { text-align: center; color: #999; font-style: italic; }
ul { padding: 0; }
</style>
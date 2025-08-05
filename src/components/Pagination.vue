<template>
  <div class="pagination">
    <button
      v-for="page in total"
      :key="page"
      :class="{ active: page === current }"
      @click="$emit('change', page)"
    >
      {{ page }}
    </button>
  </div>
</template>

<script setup>
defineProps({ total: Number, current: Number });
</script>

<style scoped>
.pagination {
  display: flex;
  gap: 8px;
  margin-top: 16px;
}
button {
  padding: 6px 12px;
  border: 1px solid #ccc;
  background: #f5f5f5;
  cursor: pointer;
}
button.active {
  background: #333;
  color: white;
  border-color: #333;
}
</style>

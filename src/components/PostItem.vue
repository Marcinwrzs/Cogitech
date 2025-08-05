<template>
  <div class="post">
    <h2>{{ props.post.title }}</h2>
    <p>
      {{ expanded ? props.post.body : props.post.body.slice(0, 100) + "..." }}
      <button @click="expanded = !expanded">
        {{ expanded ? "zwiń" : "zobacz więcej" }}
      </button>
    </p>
    <p class="author">{{ props.author }}</p>
    <button @click="$emit('delete', props.post.id)">Usuń</button>
  </div>
</template>

<script setup>
import { ref } from "vue";
const props = defineProps({ post: Object, author: String });
const expanded = ref(false);
</script>

<style scoped>
.post {
  border: 1px solid #ccc;
  border-radius: 6px;
  padding: 16px;
  margin-bottom: 12px;
}
.post h2 {
  font-size: 18px;
  margin-bottom: 8px;
}
.post p {
  margin-bottom: 8px;
}
button {
  background: #333;
  color: #fff;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
}
button:hover {
  background: #555;
}
.author {
  font-style: italic;
  color: #666;
}

.post {
  max-width: 600px;
  margin: 0 auto 12px;
  padding: 16px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
</style>

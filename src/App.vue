<template>
  <div id="app">
    <PostsView />
  </div>
</template>

<script setup>
import PostsView from "./views/PostsView.vue";
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body,
#app {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}
</style>

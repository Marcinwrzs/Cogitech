<template>
  <div>
    <PostItem
      v-for="post in paginatedPosts"
      :key="post.id"
      :post="post"
      :author="getAuthor(post.userId)"
      @delete="deletePost"
    />
    <Pagination :total="totalPages" :current="currentPage" @change="setPage" />
  </div>
</template>

<script setup>
import { onMounted, computed } from "vue";
import { useStore } from "vuex";
import PostItem from "../components/PostItem.vue";
import Pagination from "../components/Pagination.vue";

const store = useStore();

onMounted(() => {
  store.dispatch("fetchPosts");
  store.dispatch("fetchUsers");
});

const paginatedPosts = computed(() => store.getters.paginatedPosts);
const totalPages = computed(() => store.getters.totalPages);
const currentPage = computed(() => store.state.currentPage);
const getAuthor = (userId) => store.getters.getAuthor(userId);
const deletePost = (id) => store.commit("deletePost", id);
const setPage = (page) => store.commit("setCurrentPage", page);
</script>

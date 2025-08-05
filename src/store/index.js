import { createStore } from "vuex";
import axios from "axios";

const store = createStore({
  state: {
    posts: [],
    users: [],
    currentPage: 1,
    postsPerPage: 10,
  },
  mutations: {
    setPosts(state, posts) {
      state.posts = posts;
    },
    setUsers(state, users) {
      state.users = users;
    },
    deletePost(state, id) {
      state.posts = state.posts.filter((post) => post.id !== id);
    },
    setCurrentPage(state, page) {
      state.currentPage = page;
    },
  },
  actions: {
    async fetchPosts({ commit }) {
      const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
      commit("setPosts", res.data);
    },
    async fetchUsers({ commit }) {
      const res = await axios.get("https://jsonplaceholder.typicode.com/users");
      commit("setUsers", res.data);
    },
  },
  getters: {
    paginatedPosts: (state) => {
      const start = (state.currentPage - 1) * state.postsPerPage;
      return state.posts.slice(start, start + state.postsPerPage);
    },
    totalPages: (state) => Math.ceil(state.posts.length / state.postsPerPage),
    getAuthor: (state) => (userId) => {
      const user = state.users.find((u) => u.id === userId);
      return user ? `${user.name}` : "";
    },
  },
});

export default store;

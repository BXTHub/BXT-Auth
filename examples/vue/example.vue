<!-- Drop lib/vue/src/bxtauth.ts (or dist/bxtauth.js) into your Vue 3 project. -->
<script setup lang="ts">
import { ref } from "vue";
import BXTAuth from "./dist/bxtauth";

const bxtAuth = new BXTAuth({
  name: "your_app_name",
  ownerid: "your_owner_id",
});

const username = ref("");
const password = ref("");
const status = ref("");

async function handleLogin() {
  const initRes = await bxtAuth.init();
  if (!initRes.success) {
    status.value = "Init failed: " + initRes.message;
    return;
  }

  const res = await bxtAuth.login(username.value, password.value);
  status.value = res.success
    ? "Welcome, " + bxtAuth.user_data?.username
    : "Login failed: " + res.message;
}
</script>

<template>
  <form @submit.prevent="handleLogin">
    <input v-model="username" placeholder="Username" />
    <input v-model="password" type="password" placeholder="Password" />
    <button type="submit">Login</button>
    <p>{{ status }}</p>
  </form>
</template>

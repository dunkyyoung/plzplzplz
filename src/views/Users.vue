<template>
  <div>
    <h1>Пользователи</h1>
    <ul>
      <li v-for="user in users" :key="user.id">
        {{ user.firstName }} {{ user.lastName }} — {{ user.email }}
      </li>
    </ul>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { api } from '../services/api';

export default {
  setup() {
    const users = ref([]);

    onMounted(async () => {
      const res = await api.getUsers();
      users.value = res.users;
    });

    return { users };
  }
}
</script>
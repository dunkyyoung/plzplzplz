<template>
  <div>
    <h1>Профиль</h1>
    <div v-if="error" style="color:red">{{ error }}</div>
    <div v-else-if="user">
      <img :src="user.image" alt="profile" width="100"/>
      <p>{{ user.firstName }} {{ user.lastName }}</p>
      <p>{{ user.email }}</p>
    </div>
    <div v-else>Загрузка...</div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { api } from '../services/api';
import { useRouter } from 'vue-router';

export default {
  setup() {
    const user = ref(null);
    const error = ref('');
    const router = useRouter();

    onMounted(async () => {
      const token = localStorage.getItem('token');
      if(!token) return router.push('/login');
      try {
        const res = await api.getProfile(token);
        if(res.id) user.value = res;
        else error.value = res.message || 'Ошибка токена';
      } catch (e) {
        error.value = 'Ошибка сети';
      }
    });

    return { user, error };
  }
}
</script>
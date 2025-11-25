<template>
  <div>
    <h1>Login</h1>
    <form @submit.prevent="submit">
      <input v-model="username" placeholder="Username" />
      <input type="password" v-model="password" placeholder="Password" />
      <button>Login</button>
    </form>
    <p v-if="error" style="color:red">{{ error }}</p>
  </div>
</template>

<script>
import { ref } from 'vue';
import { api } from '../services/api';
import { useRouter } from 'vue-router';

export default {
  setup() {
    const username = ref('');
    const password = ref('');
    const error = ref('');
    const router = useRouter();

    const submit = async () => {
      error.value = '';
      try {
        const res = await api.login(username.value, password.value);
        if(res.token) {
          localStorage.setItem('token', res.token);
          router.push('/profile');
        } else {
          error.value = res.message || 'Ошибка авторизации';
        }
      } catch (e) {
        error.value = 'Ошибка сети';
      }
    }

    return { username, password, error, submit };
  }
}
</script>
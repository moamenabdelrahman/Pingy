<template>
  <div class="card">
    <h1 class="font-bold text-2xl text-center pt-10 mb-10 text-white">Login</h1>
    <form class="flex flex-col gap-5" @submit.prevent="submitForm">
      <input type="text" class="input-field" placeholder="Username" v-model="username">
      <div class="flex items-center">
        <input type="password" class="input-field grow" placeholder="Password" v-model="password" ref="pswdField">
        <i v-if="showPassword" class="fa-regular fa-eye-slash mx-2 hover:cursor-pointer text-white" @click="switchShowPassword"></i>
        <i v-else class="fa-regular fa-eye mx-2 hover:cursor-pointer text-white" @click="switchShowPassword"></i>
      </div>

      <button type="submit" class="btn">Login</button>
    </form>
    <a class="block text-center mt-1 text-sky-500 font-bold hover:cursor-pointer" @click="$emit('nav', 'signup')">Signup Instead</a>
  </div>
</template>

<script>
import useAuthStore from '@/stores/authStore';

export default {
  emits: ['nav'],
  data() {
    return {
      username: '',
      password: '',
      showPassword: false
    };
  },
  methods: {
    switchShowPassword() {
      this.showPassword = !this.showPassword;
      const curr = this.$refs.pswdField.type;
      this.$refs.pswdField.type = curr === 'text'? 'password': 'text';
    },
    async submitForm() {
      if(!this.validateForm()) {
        alert("Not valid input!\nUsername & Password are required!");
        return;
      }
      const response = await fetch('http://localhost:5186/account/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: this.username,
          password: this.password,
        })
      });

      const result = await response.json();
      if(!result.succeeded) { alert(result.errors.join('\n')); return; }

      const authStore = useAuthStore();
      authStore.setUser(result.data);
    },
    validateForm() {
      return this.username && this.password;
    }
  }
}
</script>

<style scoped>
@reference "tailwindcss";

.card { @apply
  bg-gray-800 rounded-2xl mx-auto w-100 p-10 mt-20
}

.input-field { @apply
  bg-white p-2 border border-gray-500 focus:outline-none rounded-md
}

.btn { @apply
  bg-sky-500 mt-20 self-center px-14 py-2 rounded-md text-white font-semibold hover:cursor-pointer
}
</style>
<template>
  <div class="card">
    <h1 class="font-bold text-2xl text-center pt-10 mb-10 text-white">Create Account</h1>
    <form class="flex flex-col gap-5" @submit.prevent="submitForm">
      <input type="email" class="input-field" placeholder="Email Address" v-model.trim="email">
      <input type="text" class="input-field" placeholder="Username" v-model.trim="username">
      <div class="flex items-center">
        <input type="password" class="input-field grow" placeholder="Password" v-model.trim="password" ref="pswdField">
        <i v-if="showPassword" class="fa-regular fa-eye-slash text-white mx-2 hover:cursor-pointer" @click="switchShowPassword"></i>
        <i v-else class="fa-regular fa-eye mx-2 hover:cursor-pointer text-white" @click="switchShowPassword"></i>
      </div>
      <div class="flex items-center">
        <input type="password" class="input-field grow" placeholder="Confirm Password" v-model.trim="confirmPassword" ref="confPswdField">
        <i v-if="showPassword" class="fa-regular fa-eye-slash mx-2 hover:cursor-pointer text-white" @click="switchShowPassword"></i>
        <i v-else class="fa-regular fa-eye mx-2 hover:cursor-pointer text-white" @click="switchShowPassword"></i>
      </div>

      <button type="submit" class="btn">Signup</button>
    </form>
    <a class="block text-center mt-1 text-sky-500 font-bold hover:cursor-pointer" @click="$emit('nav', 'login')">Login Instead</a>
  </div>
</template>

<script>
export default {
  emits: ['nav'],
  data() {
    return {
      email: '',
      username: '',
      password: '',
      confirmPassword: '',
      showPassword: false
    };
  },
  methods: {
    switchShowPassword() {
      this.showPassword = !this.showPassword;
      const curr = this.$refs.pswdField.type;
      const nxt = curr === 'text'? 'password': 'text';
      this.$refs.pswdField.type = nxt;
      this.$refs.confPswdField.type = nxt;
    },
    async submitForm() {
      if(!this.validateForm()) {
        alert("Not valid input!\nEmail: Must contain '@'\nUsername: Must be at least 4 characters\nPassword: Must be at least 8 characters\nPassword & Confirm Password must match!");
        return;
      }
      const response = await fetch(`http://localhost:5186/account/register?loginUrl=${encodeURIComponent('http://localhost:5173#login')}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: this.username,
          email: this.email,
          password: this.password,
          confirmPassword: this.confirmPassword
        })
      });

      const result = await response.json();
      if(!result.succeeded) { alert(result.errors.join('\n')); return; }

      this.$emit('nav', 'confirmEmail');
    },
    validateForm() {
      return this.email.includes('@') && this.username.length >= 4 && this.password.length >= 8 && this.confirmPassword === this.password;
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
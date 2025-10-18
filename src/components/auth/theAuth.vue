<template>
  <login-form v-if="activePage === 'login'" @nav="changePage"></login-form>
  <signup-form v-if="activePage === 'signup'" @nav="changePage"></signup-form>
  <confirm-email v-if="activePage === 'confirmEmail'"></confirm-email>
</template>

<script>
import loginForm from './loginForm.vue';
import signupForm from './signupForm.vue';
import confirmEmail from './confirmEmail.vue';

export default {
  components: {
    loginForm,
    signupForm,
    confirmEmail
  },
  data() {
    return {
      activePage: 'signup'
    };
  },
  methods: {
    changePage(form) {
      this.activePage = form;
    },
    setPageFromHash() {
      const hash = window.location.hash;
      if(hash) {
        const page = hash.substring(1);
        if(['login', 'signup', 'confirmEmail'].includes(page)) {
          this.activePage = page;
        }
        window.location.hash = '';
      }
    }
  },
  created() {
    this.setPageFromHash();
  },
  mounted() {
    window.addEventListener("hashchange", this.setPageFromHash);
  },
  beforeUnmount() {
    window.removeEventListener("hashchange", this.setPageFromHash);
  }
}
</script>

<style scoped>
@reference "tailwindcss";

</style>
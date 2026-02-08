<template>
  <v-app>
    <!-- Logo Component -->
    <Logo />
    
    <v-app-bar color="primary" prominent>
      <v-app-bar-title>Sobre Nosotros</v-app-bar-title>
      <v-spacer></v-spacer>
      <v-btn @click="goToDashboard" variant="outlined">
        <v-icon class="mr-2">mdi-arrow-left</v-icon>
        Volver al Panel
      </v-btn>
    </v-app-bar>

    <v-main>
      <v-container fluid class="pa-6">
        <SobreNosotros />
      </v-container>
    </v-main>

    <!-- Success Notification -->
    <v-snackbar
      v-model="showNotification"
      color="info"
      timeout="4000"
      location="top"
    >
      <v-icon class="mr-2">mdi-information</v-icon>
      {{ notificationMessage }}
    </v-snackbar>
  </v-app>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Logo from '~/components/Logo.vue'
import SobreNosotros from '~/components/SobreNosotros.vue'

const router = useRouter()
const showNotification = ref(false)
const notificationMessage = ref('')

// Check if user is logged in
onMounted(() => {
  const isLoggedIn = localStorage.getItem('isLoggedIn')
  if (!isLoggedIn) {
    router.push('/login')
  } else {
    // Show welcome notification
    notificationMessage.value = 'Conoce más sobre Compufeliz'
    showNotification.value = true
  }
})

const goToDashboard = () => {
  router.push('/dashboard')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>

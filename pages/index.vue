<template>
  <v-container fluid class="fill-height">
    <!-- Logo Component -->
    <Logo />
    
    <v-row justify="center" align="center">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card class="elevation-12 pa-6 text-center">
          <v-card-title class="text-h4 mb-6">
            Bienvenido
          </v-card-title>
          
          <v-card-text>
            <p class="text-h6 mb-6">
              Sistema de Autenticación
            </p>
            
            <v-btn
              color="primary"
              size="large"
              @click="goToLogin"
              class="mb-4"
              block
            >
              Iniciar Sesión / Registrarse
            </v-btn>
            
            <p class="text-body-2 text-medium-emphasis">
              Se activa al dar clic
            </p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { useRouter } from 'vue-router'
import Logo from '~/components/Logo.vue'

const router = useRouter()

const goToLogin = () => {
  router.push('/login')
}
</script>

<style scoped>
.fill-height {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
</style>

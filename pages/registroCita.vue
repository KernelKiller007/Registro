<template>
  <v-app>
    <!-- Logo Component -->
    <Logo />
    
    <v-app-bar color="primary" prominent>
      <v-app-bar-title>Agendar Cita</v-app-bar-title>
      <v-spacer></v-spacer>
      <v-btn @click="goToDashboard" variant="outlined">
        <v-icon class="mr-2">mdi-arrow-left</v-icon>
        Volver al Panel
      </v-btn>
    </v-app-bar>

    <v-main>
      <v-container fluid>
        <v-row justify="center">
          <v-col cols="12" lg="10">
            <!-- Header Section -->
            <v-card class="elevation-2 mb-6">
              <v-card-text class="pa-6">
                <v-row align="center">
                  <v-col cols="12" md="8">
                    <h1 class="text-h3 mb-2">Productos de Computación Empresarial</h1>
                    <p class="text-h6 text-medium-emphasis">
                      Agende una cita con nuestros especialistas para encontrar la solución tecnológica 
                      perfecta para su empresa. Ofrecemos una amplia gama de productos y servicios 
                      de computación adaptados a sus necesidades.
                    </p>
                  </v-col>
                  <v-col cols="12" md="4" class="text-center">
                    <v-icon size="80" color="primary">mdi-laptop</v-icon>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>

            <!-- AgendarCita Component -->
            <AgendarCita @cita-agendada="handleCitaAgendada" />

            <!-- Additional Info Section -->
            <v-card class="elevation-2 mt-6">
              <v-card-title class="text-h5">
                <v-icon color="primary" class="mr-2">mdi-information</v-icon>
                Información Importante
              </v-card-title>
              
              <v-card-text>
                <v-row>
                  <v-col cols="12" md="6">
                    <v-list>
                      <v-list-item>
                        <template v-slot:prepend>
                          <v-icon color="success">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title>Atención Personalizada</v-list-item-title>
                        <v-list-item-subtitle>
                          Especialistas dedicados a entender sus requerimientos específicos
                        </v-list-item-subtitle>
                      </v-list-item>
                      
                      <v-list-item>
                        <template v-slot:prepend>
                          <v-icon color="success">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title>Productos de Calidad</v-list-item-title>
                        <v-list-item-subtitle>
                          Las mejores marcas en computación y tecnología
                        </v-list-item-subtitle>
                      </v-list-item>
                      
                      <v-list-item>
                        <template v-slot:prepend>
                          <v-icon color="success">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title>Soluciones a Medida</v-list-item-title>
                        <v-list-item-subtitle>
                          Configuraciones adaptadas a su presupuesto y necesidades
                        </v-list-item-subtitle>
                      </v-list-item>
                    </v-list>
                  </v-col>
                  
                  <v-col cols="12" md="6">
                    <v-list>
                      <v-list-item>
                        <template v-slot:prepend>
                          <v-icon color="info">mdi-clock</v-icon>
                        </template>
                        <v-list-item-title>Horario de Atención</v-list-item-title>
                        <v-list-item-subtitle>
                          Lunes a Viernes: 9:00 AM - 6:00 PM
                        </v-list-item-subtitle>
                      </v-list-item>
                      
                      <v-list-item>
                        <template v-slot:prepend>
                          <v-icon color="info">mdi-phone</v-icon>
                        </template>
                        <v-list-item-title>Contacto Directo</v-list-item-title>
                        <v-list-item-subtitle>
                          Tel: +1 (555) 123-4567
                        </v-list-item-subtitle>
                      </v-list-item>
                      
                      <v-list-item>
                        <template v-slot:prepend>
                          <v-icon color="info">mdi-email</v-icon>
                        </template>
                        <v-list-item-title>Correo Electrónico</v-list-item-title>
                        <v-list-item-subtitle>
                          ventas@empresa.com
                        </v-list-item-subtitle>
                      </v-list-item>
                    </v-list>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>

    <!-- Success Notification -->
    <v-snackbar
      v-model="showNotification"
      color="success"
      timeout="6000"
      location="top"
    >
      <v-icon class="mr-2">mdi-check-circle</v-icon>
      {{ notificationMessage }}
    </v-snackbar>
  </v-app>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Logo from '~/components/Logo.vue'

const router = useRouter()
const showNotification = ref(false)
const notificationMessage = ref('')

// Check if user is logged in
onMounted(() => {
  const isLoggedIn = localStorage.getItem('isLoggedIn')
  if (!isLoggedIn) {
    router.push('/login')
  }
})

const goToDashboard = () => {
  router.push('/dashboard')
}

const handleCitaAgendada = (citaData) => {
  notificationMessage.value = `¡Cita agendada exitosamente para ${citaData.fecha} a las ${citaData.hora}!`
  showNotification.value = true
  
  // Optional: Redirect to dashboard after successful appointment
  setTimeout(() => {
    router.push('/dashboard')
  }, 3000)
}
</script>

<style scoped>
.v-list-item {
  min-height: auto;
  padding: 8px 0;
}
</style>

<template>
  <v-app>
    <v-app-bar color="primary" prominent>
      <Logo size="small" />
      <v-btn @click="handleLogout" variant="outlined" color="white">
        Cerrar Sesión
      </v-btn>
      <v-btn @click="showProfile = true" variant="text" class="ml-2" color="white">
        Ver Perfil Completo
      </v-btn>
      <v-btn @click="goToRegistroCita" color="white" variant="text" class="ml-2">
        Agendar Cita - Productos de Computación
      </v-btn>
      <v-btn @click="goToInfo" color="white" variant="text" class="ml-2">
        Sobre Nosotros
      </v-btn>
      <v-btn @click="goToVision" color="white" variant="text" class="ml-2">
        Visión de la Empresa
      </v-btn>
      <v-btn @click="goToContacto" color="white" variant="text" class="ml-2">
        Ubicación y Contacto
      </v-btn>
      <v-spacer></v-spacer>
    </v-app-bar>

    <v-main>
      <v-container fluid>
        <v-row>
          <v-col cols="12">
            <v-card class="elevation-2 pa-6">
              <v-card-title class="text-h4 mb-4">
                ¡Bienvenido, {{ userName }}!
              </v-card-title>
              
              <v-card-text>
                <p class="text-h6 mb-4">
                  Has iniciado sesión correctamente en el sistema.
                </p>
                
                <v-divider class="my-4"></v-divider>
                
                <v-row>
                  <v-col cols="12" md="4">
                    <v-card class="h-100">
                      <v-card-title class="d-flex align-center">
                        <v-icon color="primary" class="mr-2">mdi-account</v-icon>
                        Mi Perfil
                      </v-card-title>
                      <v-card-text>
                        <p><strong>Correo:</strong> {{ userEmail }}</p>
                        <p><strong>Estado:</strong> Activo</p>
                      </v-card-text>
                    </v-card>
                  </v-col>
                  
                  <v-col cols="12" md="4">
                    <v-card class="h-100">
                      <v-card-title class="d-flex align-center">
                        <v-icon color="success" class="mr-2">mdi-chart-line</v-icon>
                        Estadísticas
                      </v-card-title>
                      <v-card-text>
                        <p><strong>Visitas hoy:</strong> 24</p>
                        <p><strong>Actividad reciente:</strong> Alta</p>
                      </v-card-text>
                    </v-card>
                  </v-col>
                  
                  <v-col cols="12" md="4">
                    <v-card class="h-100">
                      <v-card-title class="d-flex align-center">
                        <v-icon color="warning" class="mr-2">mdi-cog</v-icon>
                        Configuración
                      </v-card-title>
                      <v-card-text>
                        <p><strong>Notificaciones:</strong> Activadas</p>
                        <p><strong>Tema:</strong> Claro</p>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>
                
                <v-divider class="my-4"></v-divider>
                
                <div class="text-center">
                  <v-btn color="primary" size="large" @click="showProfile = true" class="mb-3">
                    Ver Perfil Completo
                  </v-btn>
                  
                  <v-divider class="my-3"></v-divider>
                  
                  <v-btn color="success" size="large" @click="goToRegistroCita" class="mb-3">
                    <v-icon class="mr-2">mdi-calendar-plus</v-icon>
                    Agendar Cita - Productos de Computación
                  </v-btn>
                  
                  <v-divider class="my-3"></v-divider>
                  
                  <v-btn color="info" size="large" @click="goToInfo" class="mb-3">
                    <v-icon class="mr-2">mdi-information</v-icon>
                    Sobre Nosotros
                  </v-btn>
                  
                  <v-divider class="my-3"></v-divider>
                  
                  <v-btn color="purple" size="large" @click="goToVision" class="mb-3">
                    <v-icon class="mr-2">mdi-eye</v-icon>
                    Visión de la Empresa
                  </v-btn>
                  
                  <v-divider class="my-3"></v-divider>
                  
                  <v-btn color="orange" size="large" @click="goToContacto" class="mb-3">
                    <v-icon class="mr-2">mdi-map-marker-multiple</v-icon>
                    Contacto y Ubicación
                  </v-btn>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>

    <!-- Profile Dialog -->
    <v-dialog v-model="showProfile" max-width="600">
      <v-card>
        <v-card-title class="text-h5 pa-4">
          Información del Perfil
        </v-card-title>
        
        <v-card-text>
          <v-list>
            <v-list-item>
              <template v-slot:prepend>
                <v-icon color="primary">mdi-account-circle</v-icon>
              </template>
              <v-list-item-title>Nombre</v-list-item-title>
              <v-list-item-subtitle>{{ userName || 'Usuario' }}</v-list-item-subtitle>
            </v-list-item>
            
            <v-list-item>
              <template v-slot:prepend>
                <v-icon color="primary">mdi-email</v-icon>
              </template>
              <v-list-item-title>Correo electrónico</v-list-item-title>
              <v-list-item-subtitle>{{ userEmail }}</v-list-item-subtitle>
            </v-list-item>
            
            <v-list-item>
              <template v-slot:prepend>
                <v-icon color="primary">mdi-calendar</v-icon>
              </template>
              <v-list-item-title>Fecha de registro</v-list-item-title>
              <v-list-item-subtitle>{{ new Date().toLocaleDateString('es-ES') }}</v-list-item-subtitle>
            </v-list-item>
            
            <v-list-item>
              <template v-slot:prepend>
                <v-icon color="primary">mdi-check-circle</v-icon>
              </template>
              <v-list-item-title>Estado de la cuenta</v-list-item-title>
              <v-list-item-subtitle>Verificada y activa</v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card-text>
        
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn @click="showProfile = false">
            Cerrar
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-app>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Logo from '~/components/Logo.vue'

const router = useRouter()
const showProfile = ref(false)
const userName = ref('')
const userEmail = ref('')

// Check if user is logged in
onMounted(() => {
  const isLoggedIn = localStorage.getItem('isLoggedIn')
  const email = localStorage.getItem('userEmail')
  const name = localStorage.getItem('userName')
  
  if (!isLoggedIn) {
    // Redirect to login if not logged in
    router.push('/login')
  } else {
    userEmail.value = email || 'usuario@ejemplo.com'
    userName.value = name || email?.split('@')[0] || 'Usuario'
  }
})

// Handle logout
const handleLogout = () => {
  localStorage.removeItem('isLoggedIn')
  localStorage.removeItem('userEmail')
  localStorage.removeItem('userName')
  router.push('/login')
}

// Handle navigation to registroCita
const goToRegistroCita = () => {
  router.push('/registroCita')
}

// Handle navigation to info page
const goToInfo = () => {
  router.push('/info')
}

// Handle navigation to vision page
const goToVision = () => {
  router.push('/vision')
}

// Handle navigation to contact page
const goToContacto = () => {
  router.push('/contactoubicacion')
}
</script>

<style scoped>
.h-100 {
  height: 100%;
}

.header-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.header-card .text-medium-emphasis {
  color: rgba(255, 255, 255, 0.8) !important;
}
</style>

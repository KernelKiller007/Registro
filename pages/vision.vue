<template>
  <v-app>
    <!-- Logo Component -->
    <Logo />
    
    <v-app-bar color="primary" prominent>
      <v-app-bar-title>Visión de la Empresa</v-app-bar-title>
      <v-spacer></v-spacer>
      <v-btn @click="goToDashboard" variant="outlined">
        <v-icon class="mr-2">mdi-arrow-left</v-icon>
        Volver al Panel
      </v-btn>
    </v-app-bar>

    <v-main>
      <v-container fluid class="pa-6">
        <VisionEmpresa @contact-us="handleContactUs" @join-team="handleJoinTeam" />
      </v-container>
    </v-main>

    <!-- Success Notification -->
    <v-snackbar
      v-model="showNotification"
      :color="notificationColor"
      timeout="4000"
      location="top"
    >
      <v-icon class="mr-2">{{ notificationIcon }}</v-icon>
      {{ notificationMessage }}
    </v-snackbar>

    <!-- Contact Dialog -->
    <v-dialog v-model="showContactDialog" max-width="500">
      <v-card>
        <v-card-title class="text-h5 pa-4">
          <v-icon color="primary" class="mr-2">mdi-phone</v-icon>
          Contáctanos
        </v-card-title>
        
        <v-card-text>
          <p class="mb-4">
            Estamos emocionados de escuchar sobre tu interés en nuestra visión. 
            Contáctanos y únete a esta aventura tecnológica.
          </p>
          
          <v-list>
            <v-list-item>
              <template v-slot:prepend>
                <v-icon color="primary">mdi-phone</v-icon>
              </template>
              <v-list-item-title>Teléfono</v-list-item-title>
              <v-list-item-subtitle>+1 (555) 123-4567</v-list-item-subtitle>
            </v-list-item>
            
            <v-list-item>
              <template v-slot:prepend>
                <v-icon color="primary">mdi-email</v-icon>
              </template>
              <v-list-item-title>Correo</v-list-item-title>
              <v-list-item-subtitle>info@compufeliz.com</v-list-item-subtitle>
            </v-list-item>
            
            <v-list-item>
              <template v-slot:prepend>
                <v-icon color="primary">mdi-map-marker</v-icon>
              </template>
              <v-list-item-title>Dirección</v-list-item-title>
              <v-list-item-subtitle>Calle Tecnología #123, Ciudad Digital</v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card-text>
        
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn @click="showContactDialog = false">
            Cerrar
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Join Team Dialog -->
    <v-dialog v-model="showJoinDialog" max-width="500">
      <v-card>
        <v-card-title class="text-h5 pa-4">
          <v-icon color="success" class="mr-2">mdi-account-plus</v-icon>
          Únete al Equipo
        </v-card-title>
        
        <v-card-text>
          <p class="mb-4">
            ¿Quieres ser parte de nuestra visión? ¡Estamos buscando talentos apasionados 
            por la tecnología que quieran hacer la diferencia!
          </p>
          
          <v-form @submit.prevent="handleJoinSubmit">
            <v-text-field
              v-model="joinForm.name"
              label="Nombre completo"
              prepend-inner-icon="mdi-account"
              variant="outlined"
              class="mb-3"
              required
            />
            
            <v-text-field
              v-model="joinForm.email"
              label="Correo electrónico"
              type="email"
              prepend-inner-icon="mdi-email"
              variant="outlined"
              class="mb-3"
              required
            />
            
            <v-text-field
              v-model="joinForm.position"
              label="Posición de interés"
              prepend-inner-icon="mdi-briefcase"
              variant="outlined"
              class="mb-3"
              placeholder="Ej: Desarrollador, Ventas, Soporte Técnico"
              required
            />
            
            <v-textarea
              v-model="joinForm.message"
              label="¿Por qué quieres unirte a Compufeliz?"
              prepend-inner-icon="mdi-text"
              variant="outlined"
              rows="3"
              class="mb-3"
              required
            />
            
            <v-btn
              type="submit"
              color="success"
              size="large"
              block
              :loading="joinLoading"
            >
              Enviar Solicitud
            </v-btn>
          </v-form>
        </v-card-text>
        
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn @click="showJoinDialog = false">
            Cancelar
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
import VisionEmpresa from '~/components/VisionEmpresa.vue'

const router = useRouter()
const showNotification = ref(false)
const notificationMessage = ref('')
const notificationColor = ref('info')
const notificationIcon = ref('mdi-information')

// Dialog states
const showContactDialog = ref(false)
const showJoinDialog = ref(false)
const joinLoading = ref(false)

// Join form data
const joinForm = ref({
  name: '',
  email: '',
  position: '',
  message: ''
})

// Check if user is logged in
onMounted(() => {
  const isLoggedIn = localStorage.getItem('isLoggedIn')
  if (!isLoggedIn) {
    router.push('/login')
  } else {
    // Show welcome notification
    notificationMessage.value = 'Descubre la visión de Compufeliz'
    showNotification.value = true
  }
})

const goToDashboard = () => {
  router.push('/dashboard')
}

const handleContactUs = () => {
  showContactDialog.value = true
}

const handleJoinTeam = () => {
  showJoinDialog.value = true
}

const handleJoinSubmit = async () => {
  if (!joinForm.value.name || !joinForm.value.email || !joinForm.value.position || !joinForm.value.message) {
    return
  }
  
  joinLoading.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Store application (in real app, send to backend)
    const application = {
      ...joinForm.value,
      id: Date.now(),
      createdAt: new Date().toISOString()
    }
    
    const existingApplications = JSON.parse(localStorage.getItem('jobApplications') || '[]')
    existingApplications.push(application)
    localStorage.setItem('jobApplications', JSON.stringify(existingApplications))
    
    // Show success message
    notificationMessage.value = '¡Solicitud enviada exitosamente! Nos pondremos en contacto pronto.'
    notificationColor.value = 'success'
    notificationIcon.value = 'mdi-check-circle'
    showNotification.value = true
    
    // Close dialog and reset form
    showJoinDialog.value = false
    joinForm.value = {
      name: '',
      email: '',
      position: '',
      message: ''
    }
    
  } catch (error) {
    console.error('Error submitting application:', error)
    notificationMessage.value = 'Error al enviar la solicitud. Inténtalo de nuevo.'
    notificationColor.value = 'error'
    notificationIcon.value = 'mdi-alert-circle'
    showNotification.value = true
  } finally {
    joinLoading.value = false
  }
}
</script>

<style scoped>
/* Additional styles if needed */
</style>

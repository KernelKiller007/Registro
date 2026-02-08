<template>
  <!-- Header Section -->
  <v-card class="elevation-4 mb-6 header-card">
    <v-card-text class="pa-6 text-center">
      <h1 class="text-h3 font-weight-bold mb-2">
        <v-icon color="white" class="mr-3">mdi-map-marker-multiple</v-icon>
        Contacto y Ubicación
      </h1>
      <p class="text-h6 mb-0">
        Encuentra toda nuestra información de contacto y ubicación
      </p>
    </v-card-text>
  </v-card>

  <div class="contacto-container">
    <!-- Contact Info and Map -->
    <v-row class="mb-6">
      <!-- Contact Information -->
      <v-col cols="12" md="6">
        <v-card class="elevation-2 h-100">
          <v-card-title class="text-h5 d-flex align-center">
            <v-icon color="primary" class="mr-3">mdi-contact-mail</v-icon>
            Información de Contacto
          </v-card-title>
          
          <v-card-text>
            <v-list>
              <v-list-item class="mb-3">
                <template v-slot:prepend>
                  <v-icon color="primary" size="large">mdi-map-marker</v-icon>
                </template>
                <v-list-item-title class="font-weight-bold">Dirección Principal</v-list-item-title>
                <v-list-item-subtitle class="text-body-1">
                  Calle Tecnología #123, Colonia Digital<br>
                  Ciudad Tecnológica, CP 12345<br>
                  Estado Digital, México
                </v-list-item-subtitle>
              </v-list-item>
              
              <v-list-item class="mb-3">
                <template v-slot:prepend>
                  <v-icon color="success" size="large">mdi-phone</v-icon>
                </template>
                <v-list-item-title class="font-weight-bold">Teléfonos</v-list-item-title>
                <v-list-item-subtitle class="text-body-1">
                  Principal: +1 (555) 123-4567<br>
                  Ventas: +1 (555) 123-4568<br>
                  Soporte: +1 (555) 123-4569
                </v-list-item-subtitle>
              </v-list-item>
              
              <v-list-item class="mb-3">
                <template v-slot:prepend>
                  <v-icon color="info" size="large">mdi-email</v-icon>
                </template>
                <v-list-item-title class="font-weight-bold">Correos Electrónicos</v-list-item-title>
                <v-list-item-subtitle class="text-body-1">
                  General: info@compufeliz.com<br>
                  Ventas: ventas@compufeliz.com<br>
                  Soporte: soporte@compufeliz.com
                </v-list-item-subtitle>
              </v-list-item>
              
              <v-list-item class="mb-3">
                <template v-slot:prepend>
                  <v-icon color="warning" size="large">mdi-clock</v-icon>
                </template>
                <v-list-item-title class="font-weight-bold">Horario de Atención</v-list-item-title>
                <v-list-item-subtitle class="text-body-1">
                  Lunes a Viernes: 9:00 AM - 7:00 PM<br>
                  Sábado: 10:00 AM - 4:00 PM<br>
                  Domingo: Cerrado
                </v-list-item-subtitle>
              </v-list-item>
              
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon color="purple" size="large">mdi-web</v-icon>
                </template>
                <v-list-item-title class="font-weight-bold">Redes Sociales</v-list-item-title>
                <v-list-item-subtitle class="text-body-1">
                  Facebook: @Compufeliz<br>
                  Instagram: @CompufelizTech<br>
                  Twitter: @CompufelizMX
                </v-list-item-subtitle>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Map Section -->
      <v-col cols="12" md="6">
        <v-card class="elevation-2 h-100">
          <v-card-title class="text-h5 d-flex align-center">
            <v-icon color="success" class="mr-3">mdi-map</v-icon>
            Ubicación en el Mapa
          </v-card-title>
          
          <v-card-text>
            <div class="map-container mb-4">
              <!-- Interactive Map Placeholder -->
              <div class="map-placeholder">
                <v-icon size="60" color="primary" class="mb-3">mdi-map-marker</v-icon>
                <h3 class="text-h5 mb-2">Compufeliz Sede Principal</h3>
                <p class="text-body-1 mb-3">
                  Calle Tecnología #123<br>
                  Ciudad Tecnológica
                </p>
                
                <!-- Map Controls -->
                <v-btn-group class="mb-3">
                  <v-btn
                    color="primary"
                    variant="outlined"
                    @click="openGoogleMaps"
                  >
                    <v-icon class="mr-2">mdi-google-maps</v-icon>
                    Google Maps
                  </v-btn>
                  
                  <v-btn
                    color="info"
                    variant="outlined"
                    @click="openWaze"
                  >
                    <v-icon class="mr-2">mdi-waze</v-icon>
                    Waze
                  </v-btn>
                </v-btn-group>
                
                <v-btn
                  color="success"
                  block
                  @click="getDirections"
                >
                  <v-icon class="mr-2">mdi-directions</v-icon>
                  Cómo Llegar
                </v-btn>
              </div>
            </div>
            
            <!-- Location Details -->
            <v-alert type="info" variant="tonal" class="mb-3">
              <strong>Referencias:</strong><br>
              • Frente al Parque Tecnológico<br>
              • A 2 cuadras del Metro Digital<br>
              • Estacionamiento propio disponible
            </v-alert>
            
            <v-alert type="success" variant="tonal">
              <strong>Servicios en sede:</strong><br>
              • Showroom de productos<br>
              • Centro de servicio técnico<br>
              • Sala de capacitación<br>
              • Área de atención a clientes
            </v-alert>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Contact Form -->
    <v-card class="elevation-2 mb-6">
      <v-card-title class="text-h5 d-flex align-center">
        <v-icon color="primary" class="mr-3">mdi-email-send</v-icon>
        Envíanos un Mensaje
      </v-card-title>
      
      <v-card-text>
        <v-form @submit.prevent="handleSubmit">
          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="contactForm.name"
                label="Nombre completo"
                prepend-inner-icon="mdi-account"
                variant="outlined"
                :rules="[v => !!v || 'El nombre es requerido']"
                required
              />
            </v-col>
            
            <v-col cols="12" md="6">
              <v-text-field
                v-model="contactForm.email"
                label="Correo electrónico"
                type="email"
                prepend-inner-icon="mdi-email"
                variant="outlined"
                :rules="[v => !!v || 'El correo es requerido', v => /.+@.+\..+/.test(v) || 'Correo inválido']"
                required
              />
            </v-col>
            
            <v-col cols="12" md="6">
              <v-text-field
                v-model="contactForm.phone"
                label="Teléfono"
                prepend-inner-icon="mdi-phone"
                variant="outlined"
                :rules="[v => !!v || 'El teléfono es requerido']"
                required
              />
            </v-col>
            
            <v-col cols="12" md="6">
              <v-select
                v-model="contactForm.subject"
                label="Asunto"
                :items="subjectOptions"
                prepend-inner-icon="mdi-format-list-bulleted"
                variant="outlined"
                :rules="[v => !!v || 'El asunto es requerido']"
                required
              />
            </v-col>
            
            <v-col cols="12">
              <v-textarea
                v-model="contactForm.message"
                label="Mensaje"
                prepend-inner-icon="mdi-text"
                variant="outlined"
                rows="4"
                :rules="[v => !!v || 'El mensaje es requerido']"
                required
              />
            </v-col>
          </v-row>
          
          <v-btn
            type="submit"
            color="primary"
            size="large"
            :loading="loading"
            class="mt-4"
          >
            <v-icon class="mr-2">mdi-send</v-icon>
            Enviar Mensaje
          </v-btn>
        </v-form>
      </v-card-text>
    </v-card>

    <!-- Success Dialog -->
    <v-dialog v-model="showSuccess" max-width="500">
      <v-card>
        <v-card-title class="text-h5 pa-4">
          <v-icon color="success" class="mr-2">mdi-check-circle</v-icon>
          ¡Mensaje Enviado!
        </v-card-title>
        
        <v-card-text>
          <p class="mb-3">
            Tu mensaje ha sido enviado exitosamente. Nos pondremos en contacto contigo 
            lo antes posible a través de los datos proporcionados.
          </p>
          
          <v-alert type="info" variant="tonal">
            <strong>Tiempo de respuesta:</strong> 24-48 horas hábiles
          </v-alert>
        </v-card-text>
        
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="showSuccess = false">
            Aceptar
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['message-sent'])

const loading = ref(false)
const showSuccess = ref(false)

const contactForm = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

const subjectOptions = [
  'Información general',
  'Ventas y productos',
  'Soporte técnico',
  'Servicio al cliente',
  'Sugerencias',
  'Quejas',
  'Otro'
]

const handleSubmit = async () => {
  if (!contactForm.value.name || !contactForm.value.email || !contactForm.value.phone || 
      !contactForm.value.subject || !contactForm.value.message) {
    return
  }
  
  loading.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Store message (in real app, send to backend)
    const messageData = {
      ...contactForm.value,
      id: Date.now(),
      createdAt: new Date().toISOString()
    }
    
    const existingMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]')
    existingMessages.push(messageData)
    localStorage.setItem('contactMessages', JSON.stringify(existingMessages))
    
    // Show success dialog
    showSuccess.value = true
    
    // Emit event
    emit('message-sent', messageData)
    
    // Reset form
    contactForm.value = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    }
    
  } catch (error) {
    console.error('Error sending message:', error)
  } finally {
    loading.value = false
  }
}

const openGoogleMaps = () => {
  const url = 'https://maps.google.com/?q=Calle+Tecnologia+123,Ciudad+Tecnologica'
  window.open(url, '_blank')
}

const openWaze = () => {
  const url = 'https://waze.com/ul?ll=19.4326,-99.1332&navigate=yes'
  window.open(url, '_blank')
}

const getDirections = () => {
  const url = 'https://maps.google.com/?q=Calle+Tecnologia+123,Ciudad+Tecnologica&directions'
  window.open(url, '_blank')
}
</script>

<style scoped>
.contacto-container {
  max-width: 1200px;
  margin: 0 auto;
}

.hero-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.header-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.header-card .text-medium-emphasis {
  color: rgba(255, 255, 255, 0.8) !important;
}

.map-container {
  height: 400px;
  background: #f5f5f5;
  border-radius: 8px;
  overflow: hidden;
}

.map-placeholder {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 20px;
  background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
  border: 2px dashed #1976D2;
  border-radius: 8px;
}

.h-100 {
  height: 100%;
}

.v-list-item {
  min-height: auto;
  padding: 12px 0;
}
</style>

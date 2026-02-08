<template>
  <!-- Header Section -->
  <v-card class="elevation-4 mb-6 header-card">
    <v-card-text class="pa-6 text-center">
      <h1 class="text-h3 font-weight-bold mb-2">
        <v-icon color="white" class="mr-3">mdi-calendar-plus</v-icon>
        Agendar Cita
      </h1>
      <p class="text-h6 mb-0">
        Sistema de agendamiento de citas para productos de computación
      </p>
    </v-card-text>
  </v-card>

  <v-card class="elevation-4 pa-6">
    <v-card-title class="text-h4 text-center mb-6 primary--text">
      Agendar Cita - Productos de Computación
    </v-card-title>
    
    <v-form @submit.prevent="handleSubmit">
      <!-- Información Personal -->
      <v-card-subtitle class="text-h6 mb-3">
        <v-icon color="primary" class="mr-2">mdi-account</v-icon>
        Información Personal
      </v-card-subtitle>
      
      <v-row>
        <v-col cols="12" md="6">
          <v-text-field
            v-model="formData.nombre"
            label="Nombre completo"
            prepend-inner-icon="mdi-account"
            variant="outlined"
            :rules="[v => !!v || 'El nombre es requerido']"
            required
          />
        </v-col>
        
        <v-col cols="12" md="6">
          <v-text-field
            v-model="formData.email"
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
            v-model="formData.telefono"
            label="Teléfono"
            prepend-inner-icon="mdi-phone"
            variant="outlined"
            :rules="[v => !!v || 'El teléfono es requerido']"
            required
          />
        </v-col>
        
        <v-col cols="12" md="6">
          <v-text-field
            v-model="formData.empresa"
            label="Empresa (opcional)"
            prepend-inner-icon="mdi-office-building"
            variant="outlined"
          />
        </v-col>
      </v-row>

      <v-divider class="my-4"></v-divider>

      <!-- Información de la Cita -->
      <v-card-subtitle class="text-h6 mb-3">
        <v-icon color="primary" class="mr-2">mdi-calendar-clock</v-icon>
        Detalles de la Cita
      </v-card-subtitle>
      
      <v-row>
        <v-col cols="12" md="6">
          <v-text-field
            v-model="formData.fecha"
            label="Fecha de la cita"
            type="date"
            prepend-inner-icon="mdi-calendar"
            variant="outlined"
            :min="minDate"
            :rules="[v => !!v || 'La fecha es requerida']"
            required
          />
        </v-col>
        
        <v-col cols="12" md="6">
          <v-select
            v-model="formData.hora"
            label="Hora preferida"
            :items="horasDisponibles"
            prepend-inner-icon="mdi-clock"
            variant="outlined"
            :rules="[v => !!v || 'La hora es requerida']"
            required
          />
        </v-col>
        
        <v-col cols="12">
          <v-select
            v-model="formData.tipoCita"
            label="Tipo de cita"
            :items="tiposCita"
            item-title="text"
            item-value="value"
            prepend-inner-icon="mdi-format-list-bulleted"
            variant="outlined"
            :rules="[v => !!v || 'El tipo de cita es requerido']"
            required
          />
        </v-col>
      </v-row>

      <v-divider class="my-4"></v-divider>

      <!-- Productos de Interés -->
      <v-card-subtitle class="text-h6 mb-3">
        <v-icon color="primary" class="mr-2">mdi-laptop</v-icon>
        Productos de Computación de Interés
      </v-card-subtitle>
      
      <v-row>
        <v-col cols="12">
          <v-checkbox-btn
            v-for="producto in productosComputacion"
            :key="producto.value"
            v-model="formData.productosInteres"
            :label="producto.text"
            :value="producto.value"
            color="primary"
            class="mb-2"
          />
        </v-col>
        
        <v-col cols="12">
          <v-textarea
            v-model="formData.descripcionRequerimiento"
            label="Descripción de requerimientos específicos"
            placeholder="Ej: Necesito equipos para oficina con capacidad para diseño gráfico..."
            prepend-inner-icon="mdi-text"
            variant="outlined"
            rows="3"
            :rules="[v => !!v || 'La descripción es requerida']"
            required
          />
        </v-col>
      </v-row>

      <v-divider class="my-4"></v-divider>

      <!-- Información Adicional -->
      <v-card-subtitle class="text-h6 mb-3">
        <v-icon color="primary" class="mr-2">mdi-information</v-icon>
        Información Adicional
      </v-card-subtitle>
      
      <v-row>
        <v-col cols="12">
          <v-text-field
            v-model="formData.presupuesto"
            label="Presupuesto aproximado (opcional)"
            prepend-inner-icon="mdi-currency-usd"
            variant="outlined"
            placeholder="Ej: $5,000 - $10,000"
          />
        </v-col>
        
        <v-col cols="12">
          <v-textarea
            v-model="formData.comentarios"
            label="Comentarios adicionales"
            placeholder="Cualquier información adicional que considere relevante..."
            prepend-inner-icon="mdi-comment"
            variant="outlined"
            rows="2"
          />
        </v-col>
      </v-row>

      <!-- Botones de Acción -->
      <v-row class="mt-4">
        <v-col cols="12" md="6">
          <v-btn
            type="submit"
            color="primary"
            size="large"
            block
            :loading="loading"
          >
            <v-icon class="mr-2">mdi-calendar-check</v-icon>
            Agendar Cita
          </v-btn>
        </v-col>
        
        <v-col cols="12" md="6">
          <v-btn
            color="grey"
            variant="outlined"
            size="large"
            block
            @click="resetForm"
          >
            <v-icon class="mr-2">mdi-restore</v-icon>
            Limpiar Formulario
          </v-btn>
        </v-col>
      </v-row>
    </v-form>

    <!-- Success Dialog -->
    <v-dialog v-model="showSuccess" max-width="500">
      <v-card>
        <v-card-title class="text-h5 pa-4">
          <v-icon color="success" class="mr-2">mdi-check-circle</v-icon>
          ¡Cita Agendada Exitosamente!
        </v-card-title>
        
        <v-card-text>
          <p class="mb-2"><strong>Nombre:</strong> {{ formData.nombre }}</p>
          <p class="mb-2"><strong>Fecha:</strong> {{ formatDate(formData.fecha) }}</p>
          <p class="mb-2"><strong>Hora:</strong> {{ formData.hora }}</p>
          <p class="mb-2"><strong>Tipo:</strong> {{ getTipoCitaText(formData.tipoCita) }}</p>
          <p class="mb-2"><strong>Productos de interés:</strong> {{ getProductosText() }}</p>
          
          <v-alert type="info" class="mt-4">
            Nos pondremos en contacto con usted pronto para confirmar los detalles de su cita.
          </v-alert>
        </v-card-text>
        
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="handleSuccessClose">
            Aceptar
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-card>
</template>

<script setup>
import { ref, computed } from 'vue'

const emit = defineEmits(['cita-agendada'])

const loading = ref(false)
const showSuccess = ref(false)

const formData = ref({
  nombre: '',
  email: '',
  telefono: '',
  empresa: '',
  fecha: '',
  hora: '',
  tipoCita: '',
  productosInteres: [],
  descripcionRequerimiento: '',
  presupuesto: '',
  comentarios: ''
})

const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

const horasDisponibles = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
]

const tiposCita = [
  { text: 'Consulta general de productos', value: 'consulta' },
  { text: 'Demostración técnica', value: 'demo' },
  { text: 'Reunión de ventas corporativa', value: 'corporativo' },
  { text: 'Asesoría personalizada', value: 'asesoria' }
]

const productosComputacion = [
  { text: 'Laptops y Notebooks', value: 'laptops' },
  { text: 'Computadoras de escritorio', value: 'desktops' },
  { text: 'Servidores y equipos de red', value: 'servidores' },
  { text: 'Monitores y accesorios', value: 'monitores' },
  { text: 'Software y licencias', value: 'software' },
  { text: 'Soluciones de almacenamiento', value: 'almacenamiento' }
]

const handleSubmit = async () => {
  loading.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Store appointment data (in real app, send to backend)
    const citaData = {
      ...formData.value,
      id: Date.now(),
      createdAt: new Date().toISOString()
    }
    
    // Save to localStorage for demo
    const existingCitas = JSON.parse(localStorage.getItem('citas') || '[]')
    existingCitas.push(citaData)
    localStorage.setItem('citas', JSON.stringify(existingCitas))
    
    // Show success dialog
    showSuccess.value = true
    
    // Emit event
    emit('cita-agendada', citaData)
    
  } catch (error) {
    console.error('Error al agendar cita:', error)
  } finally {
    loading.value = false
  }
}

const resetForm = () => {
  formData.value = {
    nombre: '',
    email: '',
    telefono: '',
    empresa: '',
    fecha: '',
    hora: '',
    tipoCita: '',
    productosInteres: [],
    descripcionRequerimiento: '',
    presupuesto: '',
    comentarios: ''
  }
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const getTipoCitaText = (value) => {
  const tipo = tiposCita.find(t => t.value === value)
  return tipo ? tipo.text : value
}

const getProductosText = () => {
  if (!formData.value.productosInteres.length) return 'Ninguno seleccionado'
  
  return formData.value.productosInteres.map(producto => {
    const prod = productosComputacion.find(p => p.value === producto)
    return prod ? prod.text : producto
  }).join(', ')
}

const handleSuccessClose = () => {
  showSuccess.value = false
  resetForm()
}
</script>

<style scoped>
.v-checkbox-btn {
  width: 100%;
}

.header-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.header-card .text-medium-emphasis {
  color: rgba(255, 255, 255, 0.8) !important;
}
</style>

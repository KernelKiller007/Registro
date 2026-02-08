<template>
  <!-- Header Section -->
  <v-card class="elevation-4 mb-6 header-card">
    <v-card-text class="pa-6 text-center">
      <h1 class="text-h3 font-weight-bold mb-2">
        <v-icon color="white" class="mr-3">mdi-eye</v-icon>
        Visión de la Empresa
      </h1>
      <p class="text-h6 mb-0">
        Conoce nuestros objetivos, metas y valores fundamentales
      </p>
    </v-card-text>
  </v-card>

  <div class="vision-container">
    <!-- Main Vision Statement -->
    <v-card class="elevation-3 mb-6">
      <v-card-title class="text-h4 text-center pa-6">
        <v-icon color="primary" class="mr-3">mdi-bullseye</v-icon>
        Visión 2030
      </v-card-title>
      
      <v-card-text class="pa-6">
        <p class="text-h6 text-center font-weight-medium mb-4">
          "Ser la empresa líder en soluciones tecnológicas de la región, reconocida por nuestra innovación, 
          confiabilidad y compromiso con la felicidad digital de nuestros clientes."
        </p>
        
        <v-divider class="my-4"></v-divider>
        
        <p class="text-body-1 text-center">
          Aspiramos a crear un ecosistema tecnológico donde cada individuo y empresa pueda acceder 
          a soluciones digitales de calidad que impulsen su crecimiento y éxito en el mundo moderno.
        </p>
      </v-card-text>
    </v-card>

    <!-- Strategic Objectives -->
    <v-row class="mb-6">
      <v-col cols="12" md="6">
        <v-card class="elevation-2 h-100">
          <v-card-title class="text-h5 d-flex align-center">
            <v-icon color="primary" class="mr-3">mdi-flag</v-icon>
            Objetivos Estratégicos
          </v-card-title>
          
          <v-card-text>
            <v-timeline density="compact">
              <v-timeline-item
                v-for="(objective, index) in strategicObjectives"
                :key="index"
                dot-color="primary"
                size="small"
              >
                <template v-slot:icon>
                  <v-icon color="white" size="16">mdi-check</v-icon>
                </template>
                <div class="font-weight-medium">{{ objective.title }}</div>
                <div class="text-body-2 text-medium-emphasis">{{ objective.description }}</div>
              </v-timeline-item>
            </v-timeline>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card class="elevation-2 h-100">
          <v-card-title class="text-h5 d-flex align-center">
            <v-icon color="success" class="mr-3">mdi-trending-up</v-icon>
            Metas 2025
          </v-card-title>
          
          <v-card-text>
            <v-list>
              <v-list-item
                v-for="(goal, index) in goals2025"
                :key="index"
                class="mb-2"
              >
                <template v-slot:prepend>
                  <v-icon :color="goal.color" class="mr-3">{{ goal.icon }}</v-icon>
                </template>
                <v-list-item-title class="font-weight-medium">{{ goal.title }}</v-list-item-title>
                <v-list-item-subtitle>{{ goal.description }}</v-list-item-subtitle>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Core Values -->
    <v-card class="elevation-2 mb-6">
      <v-card-title class="text-h5 text-center pa-4">
        <v-icon color="warning" class="mr-2">mdi-heart</v-icon>
        Valores Fundamentales
      </v-card-title>
      
      <v-card-text>
        <v-row>
          <v-col
            v-for="(value, index) in coreValues"
            :key="index"
            cols="12"
            sm="6"
            md="3"
            class="text-center"
          >
            <v-card class="h-100 pa-4" variant="outlined">
              <v-icon :color="value.color" size="40" class="mb-3">{{ value.icon }}</v-icon>
              <h3 class="text-h6 font-weight-bold mb-2">{{ value.title }}</h3>
              <p class="text-body-2">{{ value.description }}</p>
            </v-card>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Impact Goals -->
    <v-row class="mb-6">
      <v-col cols="12" md="8">
        <v-card class="elevation-2 h-100">
          <v-card-title class="text-h5 d-flex align-center">
            <v-icon color="info" class="mr-3">mdi-earth</v-icon>
            Impacto Social y Tecnológico
          </v-card-title>
          
          <v-card-text>
            <p class="text-body-1 mb-4">
              Buscamos trascender más allá de lo comercial, generando un impacto positivo 
              en nuestra comunidad y contribuyendo al desarrollo tecnológico de la región.
            </p>
            
            <v-row>
              <v-col
                v-for="(impact, index) in socialImpact"
                :key="index"
                cols="12"
                sm="6"
              >
                <div class="d-flex align-center mb-3">
                  <v-icon :color="impact.color" class="mr-3">{{ impact.icon }}</v-icon>
                  <div>
                    <div class="font-weight-medium">{{ impact.title }}</div>
                    <div class="text-body-2 text-medium-emphasis">{{ impact.description }}</div>
                  </div>
                </div>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="elevation-2 h-100">
          <v-card-title class="text-h5 d-flex align-center">
            <v-icon color="purple" class="mr-3">mdi-rocket</v-icon>
            Innovación
          </v-card-title>
          
          <v-card-text>
            <div class="text-center mb-4">
              <v-icon size="60" color="purple" class="mb-3">mdi-lightbulb</v-icon>
              <h3 class="text-h6 font-weight-bold">Futuro Digital</h3>
            </div>
            
            <p class="text-body-2 mb-3">
              Estamos comprometidos con la innovación constante y la adopción de 
              tecnologías emergentes para ofrecer siempre lo mejor a nuestros clientes.
            </p>
            
            <v-chip color="purple" variant="outlined" class="mb-2">
              <v-icon start>mdi-ai</v-icon>
              Inteligencia Artificial
            </v-chip>
            
            <v-chip color="purple" variant="outlined" class="mb-2">
              <v-icon start>mdi-cloud</v-icon>
              Cloud Computing
            </v-chip>
            
            <v-chip color="purple" variant="outlined">
              <v-icon start>mdi-security</v-icon>
              Ciberseguridad
            </v-chip>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Call to Action -->
    <v-card class="elevation-2">
      <v-card-text class="pa-6 text-center">
        <v-icon size="50" color="primary" class="mb-3">mdi-handshake</v-icon>
        <h2 class="text-h4 font-weight-bold mb-3">Únete a Nuestra Visión</h2>
        <p class="text-h6 text-medium-emphasis mb-4">
          Juntos podemos construir un futuro tecnológico más brillante y accesible para todos
        </p>
        
        <v-btn
          color="primary"
          size="large"
          @click="$emit('contact-us')"
          class="mr-3"
        >
          <v-icon class="mr-2">mdi-phone</v-icon>
          Contáctanos
        </v-btn>
        
        <v-btn
          color="success"
          size="large"
          variant="outlined"
          @click="$emit('join-team')"
        >
          <v-icon class="mr-2">mdi-account-plus</v-icon>
          Únete al Equipo
        </v-btn>
      </v-card-text>
    </v-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['contact-us', 'join-team'])

const strategicObjectives = ref([
  {
    title: 'Liderazgo Regional',
    description: 'Consolidarnos como la empresa #1 en soluciones tecnológicas de la región para 2028'
  },
  {
    title: 'Expansión Digital',
    description: 'Implementar plataformas digitales propias para mejorar la experiencia del cliente'
  },
  {
    title: 'Sostenibilidad',
    description: 'Integrar prácticas eco-amigables en todos nuestros procesos y productos'
  },
  {
    title: 'Innovación Continua',
    description: 'Mantenernos a la vanguardia tecnológica con actualizaciones constantes'
  }
])

const goals2025 = ref([
  {
    title: '15,000 Clientes Satisfechos',
    description: 'Alcanzar y superar las expectativas de miles de usuarios',
    icon: 'mdi-account-group',
    color: 'success'
  },
  {
    title: 'Expansión a 3 Nuevas Ciudades',
    description: 'Abrir sucursales en mercados estratégicos',
    icon: 'mdi-map-marker-multiple',
    color: 'primary'
  },
  {
    title: 'Lanzamiento de Plataforma Online',
    description: 'E-commerce y servicios digitales integrados',
    icon: 'mdi-web',
    color: 'info'
  },
  {
    title: 'Certificación ISO 9001',
    description: 'Estándares internacionales de calidad',
    icon: 'mdi-certificate',
    color: 'warning'
  }
])

const coreValues = ref([
  {
    title: 'Excelencia',
    description: 'Compromiso con la calidad en cada producto y servicio',
    icon: 'mdi-star',
    color: 'warning'
  },
  {
    title: 'Integridad',
    description: 'Actuar con honestidad y transparencia en todo momento',
    icon: 'mdi-shield-check',
    color: 'success'
  },
  {
    title: 'Innovación',
    description: 'Creatividad y adaptación al cambio tecnológico',
    icon: 'mdi-lightbulb',
    color: 'purple'
  },
  {
    title: 'Pasión',
    description: 'Amor por lo que hacemos y dedicación total',
    icon: 'mdi-heart',
    color: 'error'
  }
])

const socialImpact = ref([
  {
    title: 'Educación Digital',
    description: 'Programas de capacitación para comunidades',
    icon: 'mdi-school',
    color: 'primary'
  },
  {
    title: 'Accesibilidad',
    description: 'Tecnología para todos sin importar su nivel económico',
    icon: 'mdi-human',
    color: 'success'
  },
  {
    title: 'Emprendimiento',
    description: 'Apoyo a negocios locales con soluciones tecnológicas',
    icon: 'mdi-store',
    color: 'warning'
  },
  {
    title: 'Sostenibilidad',
    description: 'Prácticas responsables con el medio ambiente',
    icon: 'mdi-leaf',
    color: 'green'
  }
])
</script>

<style scoped>
.vision-container {
  max-width: 1200px;
  margin: 0 auto;
}

.header-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.header-card .text-medium-emphasis {
  color: rgba(255, 255, 255, 0.8) !important;
}

.hero-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.h-100 {
  height: 100%;
}

.v-timeline-item {
  padding-bottom: 16px;
}

.v-list-item {
  min-height: auto;
  padding: 8px 0;
}
</style>

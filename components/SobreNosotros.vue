<template>
  <!-- Header Section -->
  <v-card class="elevation-4 mb-6 header-card">
    <v-card-text class="pa-6 text-center">
      <h1 class="text-h3 font-weight-bold mb-2">
        <v-icon color="white" class="mr-3">mdi-information</v-icon>
        Sobre Nosotros
      </h1>
      <p class="text-h6 mb-0">
        Conoce la historia y trayectoria de Compufeliz
      </p>
    </v-card-text>
  </v-card>

  <div class="sobre-nosotros-container">
    <!-- Main Content Grid -->
    <v-row>
      <!-- Nuestra Historia -->
      <v-col cols="12" md="6">
        <v-card class="elevation-2 h-100">
          <v-card-title class="text-h5 d-flex align-center">
            <v-icon color="primary" class="mr-3">mdi-history</v-icon>
            Nuestra Historia
          </v-card-title>
          
          <v-card-text>
            <p class="mb-3">
              <strong>Compufeliz nació en 2015</strong> con una misión clara: hacer la tecnología accesible y feliz para todos. 
              Comenzamos como un pequeño local de reparación de computadoras y hemos crecido hasta convertirnos en 
              un proveedor integral de soluciones tecnológicas.
            </p>
            <p class="mb-3">
              Fundada por un grupo de apasionados de la tecnología, nuestra empresa ha evolucionado adaptándose 
              a las necesidades cambiantes del mercado digital, manteniendo siempre nuestro compromiso con la 
              calidad y el servicio excepcional.
            </p>
            <p>
              Hoy, con más de 8 años de experiencia, hemos servido a más de 10,000 clientes satisfechos y 
              establecido alianzas estratégicas con las mejores marcas del sector tecnológico.
            </p>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Qué Vendemos -->
      <v-col cols="12" md="6">
        <v-card class="elevation-2 h-100">
          <v-card-title class="text-h5 d-flex align-center">
            <v-icon color="success" class="mr-3">mdi-shopping</v-icon>
            Qué Vendemos
          </v-card-title>
          
          <v-card-text>
            <h3 class="text-h6 mb-3">Productos de Computación:</h3>
            
            <v-list density="compact">
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon color="primary" size="small">mdi-laptop</v-icon>
                </template>
                <v-list-item-title>Laptops y Notebooks</v-list-item-title>
                <v-list-item-subtitle>Para trabajo, estudio y gaming</v-list-item-subtitle>
              </v-list-item>
              
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon color="primary" size="small">mdi-desktop-tower</v-icon>
                </template>
                <v-list-item-title>Computadoras de Escritorio</v-list-item-title>
                <v-list-item-subtitle>PCs de alto rendimiento</v-list-item-subtitle>
              </v-list-item>
              
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon color="primary" size="small">mdi-server</v-icon>
                </template>
                <v-list-item-title>Servidores y Redes</v-list-item-title>
                <v-list-item-subtitle>Infraestructura empresarial</v-list-item-subtitle>
              </v-list-item>
              
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon color="primary" size="small">mdi-monitor</v-icon>
                </template>
                <v-list-item-title>Monitores y Accesorios</v-list-item-title>
                <v-list-item-subtitle>Periféricos y componentes</v-list-item-subtitle>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Qué Ofrecemos -->
      <v-col cols="12" md="6">
        <v-card class="elevation-2 h-100">
          <v-card-title class="text-h5 d-flex align-center">
            <v-icon color="warning" class="mr-3">mdi-star</v-icon>
            Qué Ofrecemos
          </v-card-title>
          
          <v-card-text>
            <h3 class="text-h6 mb-3">Servicios Profesionales:</h3>
            
            <v-list density="compact">
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon color="success" size="small">mdi-wrench</v-icon>
                </template>
                <v-list-item-title>Reparación y Mantenimiento</v-list-item-title>
                <v-list-item-subtitle>Servicio técnico especializado</v-list-item-subtitle>
              </v-list-item>
              
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon color="success" size="small">mdi-cog</v-icon>
                </template>
                <v-list-item-title>Configuración e Instalación</v-list-item-title>
                <v-list-item-subtitle>Setup personalizado</v-list-item-subtitle>
              </v-list-item>
              
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon color="success" size="small">mdi-school</v-icon>
                </template>
                <v-list-item-title>Capacitación Técnica</v-list-item-title>
                <v-list-item-subtitle>Cursos y talleres</v-list-item-subtitle>
              </v-list-item>
              
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon color="success" size="small">mdi-headset</v-icon>
                </template>
                <v-list-item-title>Soporte 24/7</v-list-item-title>
                <v-list-item-subtitle>Asistencia continua</v-list-item-subtitle>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Misión y Visión -->
      <v-col cols="12" md="6">
        <v-card class="elevation-2 h-100">
          <v-card-title class="text-h5 d-flex align-center">
            <v-icon color="info" class="mr-3">mdi-bullseye</v-icon>
            Misión y Visión
          </v-card-title>
          
          <v-card-text>
            <div class="mb-4">
              <h3 class="text-h6 mb-2">
                <v-icon color="primary" size="small" class="mr-2">mdi-flag</v-icon>
                Nuestra Misión
              </h3>
              <p>
                Proporcionar soluciones tecnológicas integrales que mejoren la vida de nuestros clientes, 
                ofreciendo productos de calidad, servicio excepcional y asesoría experta para garantizar 
                su satisfacción y éxito digital.
              </p>
            </div>
            
            <div>
              <h3 class="text-h6 mb-2">
                <v-icon color="primary" size="small" class="mr-2">mdi-eye</v-icon>
                Nuestra Visión
              </h3>
              <p>
                Ser la empresa líder en soluciones tecnológicas de la región, reconocida por nuestra 
                innovación, confiabilidad y compromiso con la felicidad digital de nuestros clientes.
              </p>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Statistics Section -->
    <v-card class="elevation-2 mt-6">
      <v-card-title class="text-h5 text-center mb-4">
        <v-icon color="primary" class="mr-2">mdi-chart-line</v-icon>
        Nuestros Logros
      </v-card-title>
      
      <v-card-text>
        <v-row>
          <v-col cols="6" md="3" class="text-center">
            <v-icon size="40" color="primary" class="mb-2">mdi-calendar</v-icon>
            <div class="text-h4 font-weight-bold primary--text">2015</div>
            <div class="text-body-2">Año de Fundación</div>
          </v-col>
          
          <v-col cols="6" md="3" class="text-center">
            <v-icon size="40" color="success" class="mb-2">mdi-account-group</v-icon>
            <div class="text-h4 font-weight-bold success--text">10,000+</div>
            <div class="text-body-2">Clientes Satisfechos</div>
          </v-col>
          
          <v-col cols="6" md="3" class="text-center">
            <v-icon size="40" color="warning" class="mb-2">mdi-laptop</v-icon>
            <div class="text-h4 font-weight-bold warning--text">5,000+</div>
            <div class="text-body-2">Productos Vendidos</div>
          </v-col>
          
          <v-col cols="6" md="3" class="text-center">
            <v-icon size="40" color="info" class="mb-2">mdi-star</v-icon>
            <div class="text-h4 font-weight-bold info--text">4.9/5</div>
            <div class="text-body-2">Calificación Promedio</div>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Contact Section -->
    <v-card class="elevation-2 mt-6">
      <v-card-title class="text-h5 text-center mb-4">
        <v-icon color="primary" class="mr-2">mdi-contact-mail</v-icon>
        Contáctanos
      </v-card-title>
      
      <v-card-text>
        <v-row justify="center">
          <v-col cols="12" md="4" class="text-center">
            <v-icon size="32" color="primary" class="mb-2">mdi-map-marker</v-icon>
            <div class="font-weight-bold">Dirección</div>
            <div class="text-medium-emphasis">Calle Tecnología #123, Ciudad Digital</div>
          </v-col>
          
          <v-col cols="12" md="4" class="text-center">
            <v-icon size="32" color="primary" class="mb-2">mdi-phone</v-icon>
            <div class="font-weight-bold">Teléfono</div>
            <div class="text-medium-emphasis">+1 (555) 123-4567</div>
          </v-col>
          
          <v-col cols="12" md="4" class="text-center">
            <v-icon size="32" color="primary" class="mb-2">mdi-email</v-icon>
            <div class="font-weight-bold">Correo</div>
            <div class="text-medium-emphasis">info@compufeliz.com</div>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </div>
</template>

<script setup>
// Component logic if needed
</script>

<style scoped>
.sobre-nosotros-container {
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

.hero-card .text-medium-emphasis {
  color: rgba(255, 255, 255, 0.8) !important;
}

.max-width-800 {
  max-width: 800px;
}

.h-100 {
  height: 100%;
}

.v-list-item {
  min-height: auto;
  padding: 4px 0;
}
</style>

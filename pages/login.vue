<template>
  <v-container fluid class="fill-height">
    <!-- Logo Component -->
    <Logo />
    
    <v-row justify="center" align="center">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card class="elevation-12 pa-6">
          <v-card-title class="text-center text-h4 mb-6">
            Iniciar Sesión
          </v-card-title>
          
          <v-form @submit.prevent="handleLogin">
            <v-text-field
              v-model="email"
              label="Correo electrónico"
              type="email"
              prepend-inner-icon="mdi-email"
              variant="outlined"
              class="mb-4"
              :rules="[v => !!v || 'El correo es requerido']"
            />
            
            <v-text-field
              v-model="password"
              label="Contraseña"
              :type="showPassword ? 'text' : 'password'"
              prepend-inner-icon="mdi-lock"
              :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
              @click:append-inner="showPassword = !showPassword"
              variant="outlined"
              class="mb-4"
              :rules="[v => !!v || 'La contraseña es requerida']"
            />
            
            <v-btn
              type="submit"
              color="primary"
              size="large"
              block
              class="mb-4"
              :loading="loading"
            >
              Iniciar Sesión
            </v-btn>
            
            <v-divider class="my-4"></v-divider>
            
            <v-btn
              variant="outlined"
              size="large"
              block
              @click="showRegister = true"
            >
              Registrarse
            </v-btn>
          </v-form>
        </v-card>
      </v-col>
    </v-row>

    <!-- Registration Dialog -->
    <v-dialog v-model="showRegister" max-width="500">
      <v-card>
        <v-card-title class="text-h5 pa-4">
          Registrarse
        </v-card-title>
        
        <v-card-text>
          <v-form @submit.prevent="handleRegister">
            <v-text-field
              v-model="registerName"
              label="Nombre completo"
              prepend-inner-icon="mdi-account"
              variant="outlined"
              class="mb-3"
              :rules="[v => !!v || 'El nombre es requerido']"
            />
            
            <v-text-field
              v-model="registerEmail"
              label="Correo electrónico"
              type="email"
              prepend-inner-icon="mdi-email"
              variant="outlined"
              class="mb-3"
              :rules="[v => !!v || 'El correo es requerido']"
            />
            
            <v-text-field
              v-model="registerPassword"
              label="Contraseña"
              :type="showRegisterPassword ? 'text' : 'password'"
              prepend-inner-icon="mdi-lock"
              :append-inner-icon="showRegisterPassword ? 'mdi-eye' : 'mdi-eye-off'"
              @click:append-inner="showRegisterPassword = !showRegisterPassword"
              variant="outlined"
              class="mb-3"
              :rules="[v => !!v || 'La contraseña es requerida']"
            />
            
            <v-text-field
              v-model="confirmPassword"
              label="Confirmar contraseña"
              :type="showConfirmPassword ? 'text' : 'password'"
              prepend-inner-icon="mdi-lock-check"
              :append-inner-icon="showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'"
              @click:append-inner="showConfirmPassword = !showConfirmPassword"
              variant="outlined"
              class="mb-4"
              :rules="[v => !!v || 'La confirmación es requerida', v => v === registerPassword || 'Las contraseñas no coinciden']"
            />
            
            <v-btn
              type="submit"
              color="primary"
              size="large"
              block
              :loading="registerLoading"
            >
              Registrarse
            </v-btn>
          </v-form>
        </v-card-text>
        
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn @click="showRegister = false">
            Cancelar
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Logo from '~/components/Logo.vue'

const router = useRouter()

// Login form data
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)

// Register form data
const showRegister = ref(false)
const registerName = ref('')
const registerEmail = ref('')
const registerPassword = ref('')
const confirmPassword = ref('')
const showRegisterPassword = ref(false)
const showConfirmPassword = ref(false)
const registerLoading = ref(false)

// Handle login
const handleLogin = async () => {
  if (!email.value || !password.value) {
    return
  }
  
  loading.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Basic validation (in real app, this would be server-side)
    if (email.value && password.value) {
      // Store login state (in real app, use proper auth)
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('userEmail', email.value)
      
      // Redirect to dashboard
      await router.push('/dashboard')
    }
  } catch (error) {
    console.error('Login error:', error)
  } finally {
    loading.value = false
  }
}

// Handle registration
const handleRegister = async () => {
  if (!registerName.value || !registerEmail.value || !registerPassword.value || !confirmPassword.value) {
    return
  }
  
  if (registerPassword.value !== confirmPassword.value) {
    return
  }
  
  registerLoading.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Auto-login after registration
    localStorage.setItem('isLoggedIn', 'true')
    localStorage.setItem('userEmail', registerEmail.value)
    localStorage.setItem('userName', registerName.value)
    
    // Close dialog and redirect
    showRegister.value = false
    await router.push('/dashboard')
  } catch (error) {
    console.error('Registration error:', error)
  } finally {
    registerLoading.value = false
  }
}
</script>

<style scoped>
.fill-height {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
</style>

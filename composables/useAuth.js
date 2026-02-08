import { ref } from 'vue'

export const useAuth = () => {
  const isAuthenticated = ref(false)
  const user = ref(null)
  const isLoading = ref(false)

  const login = async (credentials) => {
    isLoading.value = true
    try {
      // Simulación de autenticación
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Simular usuario autenticado
      user.value = {
        id: 1,
        name: credentials.name || 'Usuario',
        email: credentials.email,
        avatar: null
      }
      
      isAuthenticated.value = true
      
      // Guardar en localStorage
      localStorage.setItem('auth_user', JSON.stringify(user.value))
      
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    } finally {
      isLoading.value = false
    }
  }

  const register = async (userData) => {
    isLoading.value = true
    try {
      // Simulación de registro
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Simular usuario registrado y autenticado
      user.value = {
        id: 1,
        name: userData.name,
        email: userData.email,
        avatar: null
      }
      
      isAuthenticated.value = true
      
      // Guardar en localStorage
      localStorage.setItem('auth_user', JSON.stringify(user.value))
      
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    } finally {
      isLoading.value = false
    }
  }

  const logout = () => {
    isAuthenticated.value = false
    user.value = null
    localStorage.removeItem('auth_user')
  }

  const checkAuth = () => {
    const savedUser = localStorage.getItem('auth_user')
    if (savedUser) {
      user.value = JSON.parse(savedUser)
      isAuthenticated.value = true
    }
  }

  // Verificar autenticación al iniciar
  if (process.client) {
    checkAuth()
  }

  return {
    isAuthenticated,
    user,
    isLoading,
    login,
    register,
    logout,
    checkAuth
  }
}

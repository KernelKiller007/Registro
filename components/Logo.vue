<template>
  <div class="logo-container">
    <!-- Company Logo -->
    <div class="logo-wrapper">
      <v-icon 
        size="32" 
        color="primary" 
        class="logo-icon"
      >
        mdi-laptop
      </v-icon>
    </div>
    
    <!-- Company Name -->
    <div class="company-name">
      <span class="name-text">Compufeliz</span>
    </div>
    
    <!-- Website Name -->
    <div class="website-name">
      <span class="website-text">www.compufeliz.com</span>
    </div>
  </div>
</template>

<script setup>
// Component props for customization
const props = defineProps({
  size: {
    type: String,
    default: 'medium',
    validator: (value) => ['small', 'medium', 'large'].includes(value)
  }
})
</script>

<style scoped>
.logo-container {
  position: fixed;
  top: 16px;
  right: 8px;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: 6px 10px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.logo-container:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 25px rgba(0, 0, 0, 0.15);
}

.logo-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
}

.logo-icon {
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
}

.company-name {
  text-align: center;
}

.name-text {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  font-size: 14px;
  font-weight: 700;
  color: #1976D2;
  letter-spacing: -0.5px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.website-name {
  text-align: center;
}

.website-text {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  font-size: 10px;
  font-weight: 500;
  color: #666;
  letter-spacing: 0.2px;
  line-height: 1.2;
}

/* Size variations */
.logo-container.small {
  padding: 4px 8px;
}

.logo-container.small .logo-icon {
  font-size: 24px !important;
}

.logo-container.small .name-text {
  font-size: 12px;
}

.logo-container.small .website-text {
  font-size: 9px;
}

.logo-container.large {
  padding: 8px 14px;
}

.logo-container.large .logo-icon {
  font-size: 40px !important;
}

.logo-container.large .name-text {
  font-size: 16px;
}

.logo-container.large .website-text {
  font-size: 11px;
}

/* Responsive adjustments */
@media (max-width: 600px) {
  .logo-container {
    top: 12px;
    right: 8px;
    padding: 4px 8px;
  }
  
  .logo-icon {
    font-size: 28px !important;
  }
  
  .name-text {
    font-size: 12px;
  }
  
  .website-text {
    font-size: 9px;
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .logo-container {
    background: rgba(30, 30, 30, 0.95);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
  
  .name-text {
    color: #64B5F6;
  }
  
  .website-text {
    color: #AAA;
  }
}
</style>

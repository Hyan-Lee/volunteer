// #ifdef VUE3
import { createSSRApp } from 'vue'
import App from './App'
import uviewPlus from '@/uni_modules/uview-plus'
import './uni.promisify.adaptor'
import { createPinia } from 'pinia'
const pinia = createPinia()
export function createApp() {
  const app = createSSRApp(App)
  app.use(uviewPlus)
  app.use(pinia) 
  return {
    app
  }
}
// #endif
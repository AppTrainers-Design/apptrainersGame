import { createApp } from 'vue'
import '@fontsource-variable/cairo'
import '@fontsource-variable/nunito'
import '@fontsource-variable/nunito/wght-italic.css'
import './styles/main.css'
import App from './App.vue'
import { i18n } from './i18n'
import { router } from './router'

createApp(App).use(i18n).use(router).mount('#app')

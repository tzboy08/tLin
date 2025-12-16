import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index'

import pinia from '@tlin/stores'

import ArcoVue from '@tlin/components/arco'
import "./assets/main.css"

const app = createApp(App)

app.use(pinia)
app.use(router)
app.use(ArcoVue)
app.mount('#app')

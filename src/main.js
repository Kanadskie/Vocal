import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import anchorScroll from './directives/anchorScroll'
import './assets/main.css'

const app = createApp(App)

app.directive('anchor-scroll', anchorScroll)

app.use(router)

app.mount('#app')

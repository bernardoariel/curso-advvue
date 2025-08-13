import App from './App.vue'
import { createApp } from 'vue'
import { VueQueryPlugin } from '@tanstack/vue-query'
import router from './router'
import './assets/main.css'


const app = createApp(App)

// app.use(VueQueryPlugin)
VueQueryPlugin.install(app,{
    queryClientConfig:{
        defaultOptions:{
            queries:{   
                gcTime: 1000 * 120, // guarda la data por dos minutos
                refetchOnReconnect: 'always' // se reconecta siempre
            }
        }
    }
})
app.use(router)

app.mount('#app')

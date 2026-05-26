import './styles/main.css'
import { addRoute, initRouter } from './utils/router.js'
import { HomePage } from './pages/HomePage.js'
import { ChatPage } from './pages/ChatPage.js'
import { AboutPage } from './pages/AboutPage.js'
import { CharactersPage } from './pages/CharactersPage.js'

// Registrar todas las rutas
addRoute('/home', HomePage)
addRoute('/chat', ChatPage)
addRoute('/about', AboutPage)
addRoute('/characters', CharactersPage)

// Arrancar el router
initRouter()
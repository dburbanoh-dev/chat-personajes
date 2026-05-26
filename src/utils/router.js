const routes = {}
let currentPath = null

export function addRoute(path, component) {
    routes[path] = component
}

export function navigateTo(path) {
    window.history.pushState({}, '', path)
    renderRoute(path)
}

export function renderRoute(path) {
    const app = document.getElementById('app')

    // Busca la ruta exacta, si no existe muestra home
    const component = routes[path] || routes['/home']

    if (component) {
        app.innerHTML = ''
        app.appendChild(component())
        currentPath = path
    }
}

export function initRouter() {
    // Maneja botones back/forward del navegador
    window.addEventListener('popstate', () => {
        renderRoute(window.location.pathname)
    })

    // Intercepta todos los clicks en links <a>
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a[data-link]')
        if (link) {
            e.preventDefault()
            navigateTo(link.getAttribute('href'))
        }
    })

    // Renderiza la ruta inicial al cargar
    const initialPath = window.location.pathname
    const validPaths = ['/home', '/chat', '/about', '/characters']
    const startPath = validPaths.includes(initialPath) ? initialPath : '/home'
    renderRoute(startPath)
}
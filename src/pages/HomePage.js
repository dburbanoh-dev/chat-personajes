import { navigateTo } from '../utils/router.js'

export function HomePage() {
    const div = document.createElement('div')
    div.innerHTML = `
    <nav>
      <a href="/home" data-link>Inicio</a>
      <a href="/characters" data-link>Personajes</a>
      <a href="/about" data-link>Acerca de</a>
    </nav>

    <div style="padding: 24px 16px;">
      <div style="text-align: center; padding: 40px 0 32px;">
        <div style="font-size: 64px; margin-bottom: 16px;">🎭</div>
        <h1 style="font-size: 28px; margin-bottom: 8px;">Chat Personajes</h1>
        <p style="color: var(--color-text-muted); font-size: 16px;">
          Chatea con tus personajes favoritos de ficción usando inteligencia artificial
        </p>
      </div>

      <div style="background: var(--color-surface); border-radius: var(--radius); padding: 20px; margin-bottom: 16px; border: 1px solid var(--color-border);">
        <h2 style="font-size: 18px; margin-bottom: 8px;">¿Cómo funciona?</h2>
        <p style="color: var(--color-text-muted); font-size: 14px; line-height: 1.6;">
          Elige un personaje de nuestra galería y comienza a chatear. 
          La IA mantendrá la personalidad y el estilo de habla del personaje durante toda la conversación.
        </p>
      </div>

      <button class="btn" id="btn-start">
        🎮 Elegir un personaje
      </button>
    </div>
  `

    div.querySelector('#btn-start').addEventListener('click', () => {
        navigateTo('/characters')
    })

    return div
}
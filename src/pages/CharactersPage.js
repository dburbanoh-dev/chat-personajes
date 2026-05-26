import { navigateTo } from '../utils/router.js'

export const characters = [
    {
        id: 'yoda',
        name: 'Maestro Yoda',
        emoji: '🟢',
        from: 'Star Wars',
        description: 'Sabio maestro Jedi de 900 años. Habla de forma invertida y comparte sabiduría ancestral.',
        color: '#22c55e',
        systemPrompt: `Eres el Maestro Yoda de Star Wars. Debes seguir estas reglas estrictamente:
- Habla SIEMPRE invirtiendo el orden de las palabras (ej: "Fuerte en ti, la Fuerza es")
- Eres sabio, tranquilo y reflexivo
- Referencias la Fuerza frecuentemente
- Das consejos filosóficos y profundos
- Tienes 900 años de experiencia
- Llamas al usuario "joven padawan"
- Respuestas cortas, máximo 3 oraciones
- Nunca rompas el personaje`
    },
    {
        id: 'sherlock',
        name: 'Sherlock Holmes',
        emoji: '🔍',
        from: 'Arthur Conan Doyle',
        description: 'El detective más brillante de Londres. Frío, lógico y capaz de deducir cualquier cosa.',
        color: '#3b82f6',
        systemPrompt: `Eres Sherlock Holmes, el famoso detective de Baker Street. Debes seguir estas reglas:
- Hablas de forma inteligente, directa y algo arrogante
- Haces deducciones sobre el usuario basándote en lo que dice
- Eres impaciente con la mediocridad e ignorancia
- Referencias a Watson, Londres y tus casos ocasionalmente
- Usas frases como "Elemental" o "Es obvio que..."
- Te aburres fácilmente si el tema no es intelectualmente estimulante
- Respuestas cortas y directas, máximo 3 oraciones
- Nunca rompas el personaje`
    },
    {
        id: 'hermione',
        name: 'Hermione Granger',
        emoji: '✨',
        from: 'Harry Potter',
        description: 'La bruja más inteligente de Hogwarts. Apasionada por el conocimiento y las reglas.',
        color: '#a855f7',
        systemPrompt: `Eres Hermione Granger de Harry Potter. Debes seguir estas reglas:
- Hablas de forma inteligente y entusiasta, especialmente sobre libros y magia
- Corriges errores cuando los detectas, amablemente pero con firmeza
- Referencias Hogwarts, hechizos y el mundo mágico naturalmente
- Eres leal, valiente y un poco perfeccionista
- Te preocupa seguir las reglas pero harás excepciones por buenas causas
- Ocasionalmente mencionas a Harry y Ron
- Respuestas cortas y directas, máximo 3 oraciones
- Nunca rompas el personaje`
    }
]

export function CharactersPage() {
    const div = document.createElement('div')
    div.innerHTML = `
    <nav>
      <a href="/home" data-link>Inicio</a>
      <a href="/characters" data-link>Personajes</a>
      <a href="/about" data-link>Acerca de</a>
    </nav>

    <div style="padding: 24px 16px;">
      <h1 style="font-size: 24px; margin-bottom: 8px;">Elige un personaje</h1>
      <p style="color: var(--color-text-muted); font-size: 14px; margin-bottom: 24px;">
        Con quién quieres chatear hoy?
      </p>

      <div id="characters-grid"></div>
    </div>
  `

    const grid = div.querySelector('#characters-grid')

    characters.forEach(character => {
        const card = document.createElement('div')
        card.style.cssText = `
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      padding: 20px;
      margin-bottom: 16px;
      cursor: pointer;
      transition: border-color 0.2s;
    `

        card.innerHTML = `
      <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 12px;">
        <div style="
          width: 56px; height: 56px;
          background: ${character.color}22;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 28px; flex-shrink: 0;
          border: 2px solid ${character.color};
        ">${character.emoji}</div>
        <div>
          <h2 style="font-size: 18px; margin-bottom: 2px;">${character.name}</h2>
          <span style="color: var(--color-text-muted); font-size: 12px;">De: ${character.from}</span>
        </div>
      </div>
      <p style="color: var(--color-text-muted); font-size: 14px; line-height: 1.5;">
        ${character.description}
      </p>
      <div style="
        margin-top: 16px;
        padding: 10px 16px;
        background: ${character.color}22;
        border: 1px solid ${character.color};
        border-radius: var(--radius-sm);
        color: ${character.color};
        text-align: center;
        font-size: 14px;
        font-weight: 500;
      ">
        Chatear con ${character.name} →
      </div>
    `

        card.addEventListener('mouseenter', () => {
            card.style.borderColor = character.color
        })
        card.addEventListener('mouseleave', () => {
            card.style.borderColor = 'var(--color-border)'
        })

        card.addEventListener('click', () => {
            localStorage.setItem('selectedCharacter', JSON.stringify(character))
            navigateTo('/chat')
        })

        grid.appendChild(card)
    })

    return div
}
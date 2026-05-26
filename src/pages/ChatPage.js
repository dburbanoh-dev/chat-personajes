import { navigateTo } from '../utils/router.js'

export function ChatPage() {
    // Recuperar personaje seleccionado del localStorage
    const savedCharacter = localStorage.getItem('selectedCharacter')

    if (!savedCharacter) {
        navigateTo('/characters')
        return document.createElement('div')
    }

    const character = JSON.parse(savedCharacter)

    // Cargar historial previo o empezar vacío
    const storageKey = `chat_history_${character.id}`
    let messages = []
    const savedHistory = localStorage.getItem(storageKey)
    if (savedHistory) {
        messages = JSON.parse(savedHistory)
    }

    const div = document.createElement('div')
    div.style.cssText = 'display: flex; flex-direction: column; height: 100vh;'
    div.innerHTML = `
    <nav>
      <a href="/home" data-link>Inicio</a>
      <a href="/characters" data-link>Personajes</a>
      <a href="/about" data-link>Acerca de</a>
    </nav>

    <div style="
      padding: 12px 16px;
      background: var(--color-surface);
      border-bottom: 1px solid var(--color-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
    ">
      <div style="display: flex; align-items: center; gap: 10px;">
        <div style="
          width: 36px; height: 36px;
          background: ${character.color}22;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px;
          border: 2px solid ${character.color};
        ">${character.emoji}</div>
        <div>
          <div style="font-size: 15px; font-weight: 500;">${character.name}</div>
          <div style="font-size: 12px; color: var(--color-text-muted);">De: ${character.from}</div>
        </div>
      </div>
      <button id="btn-clear" style="
        background: none;
        border: 1px solid var(--color-border);
        color: var(--color-text-muted);
        padding: 6px 12px;
        border-radius: var(--radius-sm);
        cursor: pointer;
        font-size: 12px;
      ">🗑 Borrar</button>
    </div>

    <div id="messages-container" style="
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    "></div>

    <div id="typing-indicator" style="
      display: none;
      padding: 8px 16px;
      color: var(--color-text-muted);
      font-size: 13px;
      font-style: italic;
    ">
      ${character.name} está escribiendo...
    </div>

    <div style="
      padding: 12px 16px;
      background: var(--color-surface);
      border-top: 1px solid var(--color-border);
      display: flex;
      gap: 8px;
    ">
      <input 
        id="message-input"
        type="text"
        placeholder="Escribe un mensaje..."
        style="
          flex: 1;
          background: var(--color-surface2);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          padding: 12px 16px;
          color: var(--color-text);
          font-size: 15px;
          outline: none;
        "
      />
      <button id="btn-send" style="
        background: var(--color-primary);
        border: none;
        border-radius: var(--radius);
        padding: 12px 16px;
        color: white;
        font-size: 20px;
        cursor: pointer;
        flex-shrink: 0;
      ">➤</button>
    </div>
  `

    // Referencias a elementos del DOM
    const messagesContainer = div.querySelector('#messages-container')
    const messageInput = div.querySelector('#message-input')
    const btnSend = div.querySelector('#btn-send')
    const typingIndicator = div.querySelector('#typing-indicator')
    const btnClear = div.querySelector('#btn-clear')

    // Función para agregar mensaje a la pantalla
    function addMessageToUI(text, isUser) {
        const messageDiv = document.createElement('div')
        messageDiv.style.cssText = `
      display: flex;
      justify-content: ${isUser ? 'flex-end' : 'flex-start'};
    `
        messageDiv.innerHTML = `
      <div style="
        max-width: 75%;
        padding: 10px 14px;
        border-radius: ${isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px'};
        background: ${isUser ? character.color : 'var(--color-surface2)'};
        color: var(--color-text);
        font-size: 15px;
        line-height: 1.5;
        border: 1px solid ${isUser ? character.color : 'var(--color-border)'};
      ">${text}</div>
    `
        messagesContainer.appendChild(messageDiv)
        messagesContainer.scrollTop = messagesContainer.scrollHeight
    }

    // Cargar historial guardado en pantalla
    messages.forEach(msg => addMessageToUI(msg.text, msg.isUser))

    // Mostrar mensaje de bienvenida si no hay historial
    if (messages.length === 0) {
        addMessageToUI(`¡Hola! Soy ${character.name}. ¿En qué puedo ayudarte?`, false)
    }

    // Función principal: enviar mensaje
    async function sendMessage() {
        const text = messageInput.value.trim()
        if (!text) return

        // Mostrar mensaje del usuario
        addMessageToUI(text, true)
        messages.push({ text, isUser: true })
        messageInput.value = ''
        btnSend.disabled = true
        typingIndicator.style.display = 'block'

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: text,
                    systemPrompt: character.systemPrompt,
                    history: messages.slice(-10)
                })
            })

            const data = await response.json()

            if (!response.ok) throw new Error(data.error || 'Error del servidor')

            addMessageToUI(data.reply, false)
            messages.push({ text: data.reply, isUser: false })

            // Guardar historial en localStorage
            localStorage.setItem(storageKey, JSON.stringify(messages))

        } catch (error) {
            addMessageToUI('⚠️ Error al conectar. Intenta de nuevo.', false)
        } finally {
            btnSend.disabled = false
            typingIndicator.style.display = 'none'
        }
    }

    // Eventos
    btnSend.addEventListener('click', sendMessage)
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage()
    })

    btnClear.addEventListener('click', () => {
        if (confirm('¿Borrar el historial de esta conversación?')) {
            localStorage.removeItem(storageKey)
            messages = []
            messagesContainer.innerHTML = ''
            addMessageToUI(`¡Hola! Soy ${character.name}. ¿En qué puedo ayudarte?`, false)
        }
    })

    return div
}
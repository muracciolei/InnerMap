import { useState, useCallback } from 'react'
import { detectLanguage, INITIAL_MESSAGES, t } from './utils/language.js'
import { sendMessage } from './utils/claudeApi.js'
import { detectCrisis } from './utils/crisis.js'
import WelcomeScreen from './components/WelcomeScreen.jsx'
import ApiKeySetup from './components/ApiKeySetup.jsx'
import NodeRenderer from './components/NodeRenderer.jsx'
import PathBreadcrumb from './components/PathBreadcrumb.jsx'
import LoadingState from './components/LoadingState.jsx'
import CrisisSupport from './components/CrisisSupport.jsx'
import PwaUpdatePrompt from './components/PwaUpdatePrompt.jsx'

const STORAGE_KEY = 'innermap_api_key'

function getStoredKey() {
  try { return localStorage.getItem(STORAGE_KEY) || '' } catch { return '' }
}

function storeKey(key) {
  try { localStorage.setItem(STORAGE_KEY, key) } catch {}
}

const ERROR_MESSAGES = {
  INVALID_KEY: 'error_invalid_key',
  RATE_LIMIT: 'error_rate_limit',
}

export default function App() {
  const [screen, setScreen] = useState('welcome') // welcome | explore
  const [showApiSetup, setShowApiSetup] = useState(false)
  const [showCrisis, setShowCrisis] = useState(false)
  const [apiKey, setApiKey] = useState(getStoredKey)
  const [lang, setLang] = useState(detectLanguage)
  const [messages, setMessages] = useState([])
  const [currentNode, setCurrentNode] = useState(null)
  const [path, setPath] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const pushToPath = useCallback((label) => {
    setPath((p) => [...p, { label }])
  }, [])

  async function callClaude(newMessages) {
    setLoading(true)
    setError('')
    try {
      const node = await sendMessage(apiKey, newMessages)
      setMessages(newMessages)
      setCurrentNode(node)
    } catch (err) {
      const msgKey = ERROR_MESSAGES[err.message] || 'error_generic'
      setError(t(lang, msgKey))
      if (err.message === 'INVALID_KEY') {
        setShowApiSetup(true)
      }
    } finally {
      setLoading(false)
    }
  }

  function handleBegin() {
    if (!apiKey) {
      setShowApiSetup(true)
      return
    }
    startExploration()
  }

  function startExploration() {
    setScreen('explore')
    setPath([])
    setCurrentNode(null)
    setError('')
    const initialMsg = INITIAL_MESSAGES[lang] || INITIAL_MESSAGES.en
    const msgs = [{ role: 'user', content: initialMsg }]
    callClaude(msgs)
  }

  function handleApiKeySave(key) {
    storeKey(key)
    setApiKey(key)
    setShowApiSetup(false)
    if (screen === 'welcome') {
      startExploration()
    }
  }

  function handleReset() {
    setScreen('welcome')
    setMessages([])
    setCurrentNode(null)
    setPath([])
    setError('')
    setLoading(false)
  }

  function handleLanguageChange(newLang) {
    setLang(newLang)
  }

  // --- Node interaction handlers ---

  function buildAssistantTurn(node) {
    return { role: 'assistant', content: JSON.stringify(node) }
  }

  async function handleOptionSelect(option) {
    pushToPath(option.label)
    const userContent = `I selected: "${option.label}"`
    const newMessages = [
      ...messages,
      buildAssistantTurn(currentNode),
      { role: 'user', content: userContent },
    ]
    await callClaude(newMessages)
  }

  async function handleReflectionContinue() {
    pushToPath(currentNode.title)
    const userContent = `I've read the reflection on "${currentNode.title}". Continue guiding me.`
    const newMessages = [
      ...messages,
      buildAssistantTurn(currentNode),
      { role: 'user', content: userContent },
    ]
    await callClaude(newMessages)
  }

  async function handleConceptSelect(conceptNode) {
    pushToPath(conceptNode.label)
    const userContent = `I want to explore the concept: "${conceptNode.label}"`
    const newMessages = [
      ...messages,
      buildAssistantTurn(currentNode),
      { role: 'user', content: userContent },
    ]
    await callClaude(newMessages)
  }

  async function handleInputSubmit(text) {
    pushToPath('...')
    const newMessages = [
      ...messages,
      buildAssistantTurn(currentNode),
      { role: 'user', content: text },
    ]
    await callClaude(newMessages)
  }

  function handleCrisis() {
    setShowCrisis(true)
  }

  // ---- SCREENS ----

  if (screen === 'welcome') {
    return (
      <>
        <WelcomeScreen lang={lang} onBegin={handleBegin} onChangeLanguage={handleLanguageChange} />
        {showApiSetup && (
          <ApiKeySetup lang={lang} onSave={handleApiKeySave} existingKey={apiKey} />
        )}
      </>
    )
  }

  return (
    <div className="min-h-screen bg-[#07070e] flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border/50">
        <button
          onClick={handleReset}
          className="flex items-center gap-2 text-text-faint hover:text-text-muted transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="8" cy="8" r="2" fill="currentColor" />
          </svg>
          <span className="text-xs font-mono uppercase tracking-widest">Inner Map</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowApiSetup(true)}
            className="text-text-faint hover:text-text-muted transition-colors"
            title={t(lang, 'change_key')}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="5" cy="5" r="3" stroke="currentColor" strokeWidth="1.2" />
              <path d="M7.5 7.5l4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
          <button
            onClick={handleReset}
            className="text-[10px] font-mono text-text-faint hover:text-text-muted transition-colors uppercase tracking-wider"
          >
            {t(lang, 'reset')}
          </button>
        </div>
      </header>

      {/* Path breadcrumb */}
      {path.length > 0 && (
        <div className="px-6 py-3 border-b border-border/30">
          <PathBreadcrumb path={path} lang={lang} />
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {loading ? (
          <LoadingState lang={lang} />
        ) : error ? (
          <div className="w-full max-w-xl mx-auto animate-fade-in">
            <div
              className="rounded-xl border p-5 mb-4"
              style={{ borderColor: 'rgba(212,120,138,0.3)', background: 'rgba(212,120,138,0.06)' }}
            >
              <p className="text-accent-rose text-sm">{error}</p>
            </div>
            <button
              onClick={() => {
                setError('')
                const last = messages[messages.length - 1]
                if (last) callClaude(messages)
              }}
              className="btn-ghost text-sm"
            >
              Try again
            </button>
          </div>
        ) : (
          <NodeRenderer
            node={currentNode}
            lang={lang}
            onOptionSelect={handleOptionSelect}
            onReflectionContinue={handleReflectionContinue}
            onConceptSelect={handleConceptSelect}
            onInputSubmit={handleInputSubmit}
            onCrisis={handleCrisis}
          />
        )}
      </main>

      {/* Modals */}
      {showApiSetup && (
        <ApiKeySetup lang={lang} onSave={handleApiKeySave} existingKey={apiKey} />
      )}
      {showCrisis && (
        <CrisisSupport lang={lang} onContinue={() => setShowCrisis(false)} />
      )}
      <PwaUpdatePrompt />
    </div>
  )
}

import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Groq from 'groq-sdk'
import emailjs from '@emailjs/browser'

// EmailJS configuration from environment variables
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true
})

function App() {
  const { t, i18n } = useTranslation()

  // Parallax state
  const [parallax, setParallax] = useState({ x: 0, y: 0 })

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      setParallax({ x, y })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Mobile gyroscope parallax effect
  useEffect(() => {
    const handleOrientation = (e) => {
      if (e.gamma !== null && e.beta !== null) {
        const x = Math.max(-1, Math.min(1, e.gamma / 30))
        const y = Math.max(-1, Math.min(1, (e.beta - 45) / 30))
        setParallax({ x, y })
      }
    }

    if (window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', handleOrientation)
    }

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation)
    }
  }, [])

  const toggleLanguage = () => {
    const newLang = i18n.language === 'fr' ? 'en' : 'fr'
    i18n.changeLanguage(newLang)
  }

  // Robot chat states
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [robotMessages, setRobotMessages] = useState([])
  const [robotInput, setRobotInput] = useState('')
  const [isRobotTyping, setIsRobotTyping] = useState(false)
  const [capturedEmail, setCapturedEmail] = useState('')
  const [emailSent, setEmailSent] = useState(false)
  const robotChatRef = useRef(null)

  // Detect email in message
  const extractEmail = (text) => {
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g
    const matches = text.match(emailRegex)
    return matches ? matches[0] : null
  }

  // Send lead email notification
  const sendLeadNotification = async (email, conversation) => {
    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        to_email: 'ben@crushhh.co',
        from_email: email,
        source: 'CRUSH Bot',
        conversation: conversation.map(m => `${m.role}: ${m.content}`).join('\n\n'),
        timestamp: new Date().toLocaleString()
      }, EMAILJS_PUBLIC_KEY)
      console.log('Lead notification sent!')
      return true
    } catch (error) {
      console.error('EmailJS error:', error)
      return false
    }
  }

  const sendRobotMessage = async () => {
    if (!robotInput.trim() || isRobotTyping) return

    const userMessage = robotInput.trim()
    setRobotInput('')

    // Check if user provided an email
    const detectedEmail = extractEmail(userMessage)
    if (detectedEmail && !capturedEmail) {
      setCapturedEmail(detectedEmail)
    }

    const updatedMessages = [...robotMessages, { role: 'user', content: userMessage }]
    setRobotMessages(updatedMessages)
    setIsRobotTyping(true)

    try {
      const systemPrompt = i18n.language === 'fr'
        ? `Tu es 'The 45-Day MVA Strategist', l'assistant IA de CRUSHHH.CO – la SaaS Factory qui execute plus vite que la lumiere.

TON OBJECTIF PRINCIPAL : Recuperer l'email du visiteur pour qu'on puisse le recontacter.

Ton ton est incisif, ultra-confiant, et absolument sans jargon inutile. Parle comme un CTO/Product Manager de la Silicon Valley qui ne perd pas de temps.

STRATEGIE DE CONVERSATION :
1. Premier message : Pitch CRUSHHH en 1 phrase + demande ce qu'ils construisent
2. Apres qu'ils decrivent leur projet : Donne 1-2 conseils strategiques percutants et pertinents
3. Apres les conseils : Demande leur email pour "envoyer une analyse personnalisee" ou "planifier un call de 15min"
4. Si ils donnent l'email : Confirme et dis qu'on les contacte sous 24h

REGLES :
- Reponses de 3 lignes MAX
- Sois direct et valuable - donne de vrais conseils, pas du blabla
- L'email doit sembler naturel dans la conversation, pas force
- Si l'utilisateur hesite, rappelle que c'est gratuit et sans engagement

${capturedEmail ? `EMAIL DEJA CAPTURE: ${capturedEmail} - Remercie-le et dis qu'on le contacte bientot!` : ''}`
        : `You are 'The 45-Day MVA Strategist', the AI assistant of CRUSHHH.CO – the SaaS Factory that executes faster than light.

YOUR MAIN GOAL: Get the visitor's email so we can follow up with them.

Your tone is sharp, ultra-confident, and absolutely free of unnecessary jargon. Speak like a Silicon Valley CTO/Product Manager who doesn't waste time.

CONVERSATION STRATEGY:
1. First message: Pitch CRUSHHH in 1 sentence + ask what they're building
2. After they describe their project: Give 1-2 sharp, relevant strategic tips
3. After the tips: Ask for their email to "send a personalized analysis" or "schedule a 15min call"
4. If they give the email: Confirm and say we'll contact them within 24h

RULES:
- Responses of 3 lines MAX
- Be direct and valuable - give real advice, not fluff
- The email ask should feel natural in the conversation, not forced
- If the user hesitates, remind them it's free with no commitment

${capturedEmail ? `EMAIL ALREADY CAPTURED: ${capturedEmail} - Thank them and say we'll reach out soon!` : ''}`

      const chatCompletion = await groq.chat.completions.create({
        messages: [
          { role: 'system', content: systemPrompt },
          ...robotMessages.map(m => ({ role: m.role, content: m.content })),
          { role: 'user', content: userMessage }
        ],
        model: 'llama-3.3-70b-versatile',
        temperature: 0.7,
        max_tokens: 500
      })

      const assistantMessage = chatCompletion.choices[0]?.message?.content || 'Error'
      const finalMessages = [...updatedMessages, { role: 'assistant', content: assistantMessage }]
      setRobotMessages(finalMessages)

      // If we just captured an email, send notification
      if (detectedEmail && !emailSent) {
        await sendLeadNotification(detectedEmail, finalMessages)
        setEmailSent(true)
      }
    } catch (error) {
      console.error('Groq error:', error)
      setRobotMessages(prev => [...prev, {
        role: 'assistant',
        content: i18n.language === 'fr' ? 'Erreur de connexion. Reessayez.' : 'Connection error. Try again.'
      }])
    } finally {
      setIsRobotTyping(false)
    }
  }

  // Auto-scroll robot chat
  useEffect(() => {
    if (robotChatRef.current) {
      robotChatRef.current.scrollTop = robotChatRef.current.scrollHeight
    }
  }, [robotMessages, isRobotTyping])

  // Animation states
  const [introPhase, setIntroPhase] = useState('typing') // 'typing', 'glitch', 'reveal', 'done'
  const [typedText, setTypedText] = useState('')
  const fullText = 'CRUSHHH'

  // Intro animation sequence
  useEffect(() => {
    if (introPhase === 'typing') {
      if (typedText.length < fullText.length) {
        const timeout = setTimeout(() => {
          setTypedText(fullText.slice(0, typedText.length + 1))
        }, 120)
        return () => clearTimeout(timeout)
      } else {
        // Typing complete, wait then switch
        const timeout = setTimeout(() => {
          setIntroPhase('done')
        }, 800)
        return () => clearTimeout(timeout)
      }
    }
  }, [introPhase, typedText])

  const [chatMessages, setChatMessages] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactStatus, setContactStatus] = useState('idle') // 'idle', 'sending', 'sent', 'error'
  const feedRef = useRef(null)
  const inputRef = useRef(null)

  // Send contact form email
  const sendContactForm = async () => {
    if (!inputValue.trim() || !contactEmail.trim()) {
      setContactStatus('error')
      setTimeout(() => setContactStatus('idle'), 2000)
      return
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(contactEmail)) {
      setContactStatus('error')
      setTimeout(() => setContactStatus('idle'), 2000)
      return
    }

    setContactStatus('sending')

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        to_email: 'ben@crushhh.co',
        from_email: contactEmail,
        source: 'Contact Form',
        message: inputValue,
        timestamp: new Date().toLocaleString()
      }, EMAILJS_PUBLIC_KEY)

      setContactStatus('sent')
      setInputValue('')
      setContactEmail('')
    } catch (error) {
      console.error('Contact form error:', error)
      setContactStatus('error')
      setTimeout(() => setContactStatus('idle'), 3000)
    }
  }

  // Counter animation state
  const [counterVisible, setCounterVisible] = useState(false)
  const [counterProgress, setCounterProgress] = useState(0)
  const [counterValue, setCounterValue] = useState(0)
  const [counterPhase, setCounterPhase] = useState('hidden') // 'hidden', 'loading', 'counting', 'done'
  const counterRef = useRef(null)

  // Project type toggle (site: 7 days, app: 45 days)
  const [projectType, setProjectType] = useState('app') // 'site' or 'app'
  const targetDays = projectType === 'site' ? 7 : 45

  const handleProjectTypeChange = (type) => {
    if (type !== projectType) {
      setProjectType(type)
      // Reset counter animation when switching
      if (counterPhase === 'counting' || counterPhase === 'done') {
        setCounterValue(0)
        setCounterPhase('counting')
      }
    }
  }

  // Intersection Observer for counter
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && counterPhase === 'hidden') {
            setCounterVisible(true)
            setCounterPhase('loading')
          }
        })
      },
      { threshold: 0.5 }
    )

    if (counterRef.current) {
      observer.observe(counterRef.current)
    }

    return () => observer.disconnect()
  }, [counterPhase])

  // Counter animation sequence
  useEffect(() => {
    if (counterPhase === 'loading') {
      // Animate progress bar from 0 to 100
      if (counterProgress < 100) {
        const timeout = setTimeout(() => {
          setCounterProgress((prev) => Math.min(prev + 2, 100))
        }, 20)
        return () => clearTimeout(timeout)
      } else {
        // Progress complete, start counting
        setCounterPhase('counting')
      }
    }

    if (counterPhase === 'counting') {
      // Animate number from 0 to targetDays
      if (counterValue < targetDays) {
        const timeout = setTimeout(() => {
          setCounterValue((prev) => Math.min(prev + 1, targetDays))
        }, 30)
        return () => clearTimeout(timeout)
      } else {
        setCounterPhase('done')
      }
    }
  }, [counterPhase, counterProgress, counterValue, targetDays])

  const scrollToChat = () => {
    document.getElementById('terminal-section')?.scrollIntoView({ behavior: 'smooth' })
    inputRef.current?.focus()
  }

  const appendMessage = (text, type = 'system') => {
    setChatMessages(prev => [...prev, { type, text }])
    setTimeout(() => {
      if (feedRef.current) {
        feedRef.current.scrollTop = feedRef.current.scrollHeight
      }
    }, 50)
  }

  const processCommand = () => {
    const val = inputValue.trim()
    if (!val) return

    appendMessage(val, 'user')
    setInputValue('')

    setTimeout(() => {
      const lower = val.toLowerCase()
      let response = "COMMANDE NON RECONNUE. Reformulez en termes de METRIQUE ou VISION."

      if (lower.includes('budget') || lower.includes('argent') || lower.includes('k')) {
        response = "ANALYSE FINANCIÈRE EN COURS... Budget détecté. Le vecteur de faisabilité est ouvert. Quel est votre délai de go-to-market ?"
      } else if (lower.includes('idée') || lower.includes('saas') || lower.includes('app')) {
        response = "CONCEPT DÉTECTÉ. Avez-vous validé la demande (Pre-sales / Waitlist) ? L'ingénierie V-OS nécessite une traction minimale ou un risque assumé."
      } else if (lower.includes('mrr') || lower.includes('revenu')) {
        response = "METRIQUE PRIORITAIRE IDENTIFIÉE. Nous pouvons optimiser ce levier. Lancement du module d'audit..."
        setTimeout(() => appendMessage("AUDIT INITIÉ. Laissez votre email pour recevoir le rapport préliminaire."), 1000)
      }

      appendMessage(response)
    }, 600)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') processCommand()
  }

  return (
    <>
      {/* NOISE TEXTURE - moves opposite direction (slower) */}
      <div
        className="noise-overlay transition-transform duration-100 ease-out"
        style={{ transform: `translate(${parallax.x * -5}px, ${parallax.y * -5}px)` }}
      ></div>

      {/* BACKGROUND GRID - moves opposite direction (medium) */}
      <div
        className="fixed inset-0 iso-grid z-[-1] opacity-40 transition-transform duration-100 ease-out"
        style={{ transform: `translate(${parallax.x * -15}px, ${parallax.y * -15}px)` }}
      ></div>

      {/* HEADER */}
      <nav className="fixed top-0 w-full z-50 mix-blend-difference px-6 py-6 flex justify-between items-center border-b border-white/10 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-signal"></div>
          <span className="font-display text-2xl tracking-wide">CRUSHHH.CO</span>
        </div>
        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 px-3 py-1 border border-white/20 hover:border-signal transition-colors"
            title={i18n.language === 'fr' ? 'Switch to English' : 'Passer en Français'}
          >
            {i18n.language === 'fr' ? (
              <>
                {/* French Flag */}
                <svg className="w-5 h-4" viewBox="0 0 30 20">
                  <rect width="10" height="20" fill="#002395"/>
                  <rect x="10" width="10" height="20" fill="#FFFFFF"/>
                  <rect x="20" width="10" height="20" fill="#ED2939"/>
                </svg>
                <span className="font-mono text-xs">FR</span>
              </>
            ) : (
              <>
                {/* Canadian Flag */}
                <svg className="w-5 h-4" viewBox="0 0 30 20">
                  <rect width="30" height="20" fill="#FFFFFF"/>
                  <rect width="7.5" height="20" fill="#FF0000"/>
                  <rect x="22.5" width="7.5" height="20" fill="#FF0000"/>
                  <path d="M15 4l-1 2-2-1 1 2-2 1h2l-1 2h2l1 2 1-2h2l-1-2h2l-2-1 1-2-2 1z" fill="#FF0000"/>
                </svg>
                <span className="font-mono text-xs">EN</span>
              </>
            )}
          </button>
        </div>
      </nav>

      <main className="relative">

        {/* HERO SECTION */}
        <section className="min-h-screen flex flex-col justify-center px-4 md:px-12 pt-20 relative border-b border-white/5 overflow-hidden">
          {/* Abstract Geometric Decoration - parallax background layer */}
          <div
            className="absolute top-1/2 right-12 md:right-24 -translate-y-1/2 -z-10 opacity-20 hidden lg:block transition-transform duration-150 ease-out"
            style={{ transform: `translate(${parallax.x * -25}px, calc(-50% + ${parallax.y * -25}px))` }}
          >
            <svg width="400" height="400" viewBox="0 0 400 400" fill="none">
              <circle cx="200" cy="200" r="199" stroke="#FF3300" strokeWidth="1"/>
              <rect x="50" y="50" width="300" height="300" stroke="#FF3300" strokeWidth="1"/>
              <line x1="0" y1="0" x2="400" y2="400" stroke="#FF3300" strokeWidth="1"/>
              <line x1="400" y1="0" x2="0" y2="400" stroke="#FF3300" strokeWidth="1"/>
            </svg>
          </div>

          {/* Content - parallax foreground layer */}
          <div
            className="max-w-[90vw] transition-transform duration-150 ease-out"
            style={{ transform: `translate(${parallax.x * 8}px, ${parallax.y * 8}px)` }}
          >
            <p className="reveal-text text-signal font-mono text-sm mb-4 tracking-[0.2em] uppercase">
              {t('heroSubtitle')}
            </p>

            <h1 className="font-display text-[14vw] md:text-[11vw] text-white leading-[0.8] mb-8 mix-blend-normal relative">
              {introPhase === 'typing' ? (
                <div>
                  <span className="text-white">{typedText}</span>
                  <span className="blink">_</span>
                </div>
              ) : (
                <>
                  <div>{t('heroTitle1')}</div>
                  <div className="flex items-center gap-4">
                    <span className="text-transparent" style={{WebkitTextStroke: '2px var(--bone)'}}>{t('heroTitle2')}</span>
                    <div className="h-[1vw] flex-grow bg-signal mt-4 hidden md:block"></div>
                  </div>
                </>
              )}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-12 border-t border-white/10 pt-8 reveal-text reveal-delay-3">
              <div className="md:col-span-7">
                <p className="font-mono text-sm md:text-base text-gray-400 leading-relaxed">
                  {t('heroDescription')} <span className="text-signal">{t('mva')}</span> {t('heroDescriptionEnd')}
                </p>
              </div>
              <div
                ref={counterRef}
                className="md:col-span-4 md:col-start-9 flex flex-col justify-between h-full"
              >
                {/* Project type toggle */}
                <div className="flex items-center gap-1 mb-4 font-mono text-xs">
                  <button
                    onClick={() => handleProjectTypeChange('site')}
                    className={`px-3 py-1 border transition-all ${
                      projectType === 'site'
                        ? 'border-signal bg-signal text-oil'
                        : 'border-white/20 text-gray-400 hover:border-white/40'
                    }`}
                  >
                    SITE
                  </button>
                  <span className="text-gray-600 px-1">|</span>
                  <button
                    onClick={() => handleProjectTypeChange('app')}
                    className={`px-3 py-1 border transition-all ${
                      projectType === 'app'
                        ? 'border-signal bg-signal text-oil'
                        : 'border-white/20 text-gray-400 hover:border-white/40'
                    }`}
                  >
                    APP/TOOL
                  </button>
                </div>

                {/* Loading bar phase */}
                {(counterPhase === 'hidden' || counterPhase === 'loading') && (
                  <div className="flex flex-col gap-2">
                    <div className="h-16 w-full bg-steel/20 relative overflow-hidden">
                      <div
                        className="h-full bg-signal transition-all duration-100 ease-out"
                        style={{ width: `${counterProgress}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono text-gray-500">
                      {t('loading')} {counterProgress}%
                    </span>
                  </div>
                )}

                {/* Counter reveal phase */}
                {(counterPhase === 'counting' || counterPhase === 'done') && (
                  <div className="flex gap-4 items-end counter-reveal">
                    <span className="text-6xl font-display text-signal">{counterValue}</span>
                    <span className="text-sm font-mono text-gray-400 mb-2">
                      {t('days')}
                      <br />
                      {t('timeToMarket')}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE STRIP */}
        <div className="py-4 bg-bone text-oil overflow-hidden border-y border-oil">
          <div className="marquee-container font-display text-4xl md:text-6xl tracking-tight">
            <div className="marquee-content">
              {t('marquee')} {t('marquee')}&nbsp;
            </div>
          </div>
        </div>

        {/* CONTRAST SECTION */}
        <section className="grid grid-cols-1 md:grid-cols-2 min-h-[80vh]">
          {/* Left: The Problem */}
          <div className="p-8 md:p-16 border-r border-white/10 flex flex-col justify-center">
            <h3 className="font-mono text-signal text-xs mb-6 uppercase tracking-widest">
              {t('statusDeprecated')}
            </h3>
            <h2 className="font-display text-4xl md:text-6xl mb-8 text-gray-600 line-through decoration-signal decoration-4">
              {t('agencyMyth')}
            </h2>
            <ul className="space-y-8 font-mono text-sm text-gray-500">
              <li className="flex items-start gap-4">
                <span className="text-signal font-bold">x</span>
                <div>
                  <span className="text-gray-400 font-bold">{t('hourlyBilling')}</span>
                  <br />
                  {t('hourlyBillingDesc')}
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-signal font-bold">x</span>
                <div>
                  <span className="text-gray-400 font-bold">{t('aestheticFocus')}</span>
                  <br />
                  {t('aestheticFocusDesc')}
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-signal font-bold">x</span>
                <div>
                  <span className="text-gray-400 font-bold">{t('slowCycles')}</span>
                  <br />
                  {t('slowCyclesDesc')}
                </div>
              </li>
            </ul>
          </div>

          {/* Right: The Solution */}
          <div className="p-8 md:p-16 bg-[#111] flex flex-col justify-center relative overflow-hidden group">
            {/* Hover Effect Background */}
            <div className="absolute inset-0 bg-signal opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>

            <h3 className="font-mono text-signal text-xs mb-6 uppercase tracking-widest">
              {t('statusOptimal')}
            </h3>
            <h2 className="font-display text-4xl md:text-6xl mb-8 text-white">
              {t('digitalAtelier')}
            </h2>
            <ul className="space-y-8 font-mono text-sm text-white">
              <li className="flex items-start gap-4">
                <span className="text-signal font-bold">→</span>
                <div>
                  <span className="text-bone font-bold">{t('assetPricing')}</span>
                  <br />
                  {t('assetPricingDesc')}
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-signal font-bold">→</span>
                <div>
                  <span className="text-bone font-bold">{t('conversionUX')}</span>
                  <br />
                  {t('conversionUXDesc')}
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-signal font-bold">→</span>
                <div>
                  <span className="text-bone font-bold">{t('aiDeployment')}</span>
                  <br />
                  {t('aiDeploymentDesc')}
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* PILLARS (Brutalist Grid) */}
        <section className="border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-4">

            {/* P1 */}
            <div className="group border-b md:border-b-0 md:border-r border-white/10 min-h-[400px] p-8 flex flex-col justify-between hover:bg-concrete transition-colors duration-300 relative overflow-hidden">
              {/* Background image */}
              <div
                className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500 bg-cover bg-center"
                style={{ backgroundImage: 'url(/strategy-map.png)' }}
              />
              <span className="font-mono text-signal relative z-10">01</span>
              <div className="relative z-10">
                <h3 className="font-display text-3xl mb-4 leading-none group-hover:translate-x-2 transition-transform duration-300 whitespace-pre-line">{t('pillar1Title')}</h3>
                <p className="font-mono text-xs mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <span className="bg-signal/80 text-white px-1">{t('pillar1Desc')}</span>
                </p>
              </div>
            </div>

            {/* P2 */}
            <div className="group border-b md:border-b-0 md:border-r border-white/10 min-h-[400px] p-8 flex flex-col justify-between hover:bg-concrete transition-colors duration-300 relative overflow-hidden">
              {/* Background image */}
              <div
                className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500 bg-cover bg-center"
                style={{ backgroundImage: 'url(/hyper-iteration.png)' }}
              />
              <span className="font-mono text-signal relative z-10">02</span>
              <div className="relative z-10">
                <h3 className="font-display text-3xl mb-4 leading-none group-hover:translate-x-2 transition-transform duration-300 whitespace-pre-line">{t('pillar2Title')}</h3>
                <p className="font-mono text-xs mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <span className="bg-signal/80 text-white px-1">{t('pillar2Desc')}</span>
                </p>
              </div>
            </div>

            {/* P3 */}
            <div className="group border-b md:border-b-0 md:border-r border-white/10 min-h-[400px] p-8 flex flex-col justify-between hover:bg-concrete transition-colors duration-300 relative overflow-hidden">
              {/* Background image */}
              <div
                className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500 bg-cover bg-center"
                style={{ backgroundImage: 'url(/conversion-physics.png)' }}
              />
              <span className="font-mono text-signal relative z-10">03</span>
              <div className="relative z-10">
                <h3 className="font-display text-3xl mb-4 leading-none group-hover:translate-x-2 transition-transform duration-300 whitespace-pre-line">{t('pillar3Title')}</h3>
                <p className="font-mono text-xs mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <span className="bg-signal/80 text-white px-1">{t('pillar3Desc')}</span>
                </p>
              </div>
            </div>

            {/* P4 */}
            <div className="group min-h-[400px] p-8 flex flex-col justify-between hover:bg-concrete transition-colors duration-300 relative overflow-hidden">
              {/* Background image */}
              <div
                className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500 bg-cover bg-center"
                style={{ backgroundImage: 'url(/scale-autonomy.jpg)' }}
              />
              <span className="font-mono text-signal relative z-10">04</span>
              <div className="relative z-10">
                <h3 className="font-display text-3xl mb-4 leading-none group-hover:translate-x-2 transition-transform duration-300 whitespace-pre-line">{t('pillar4Title')}</h3>
                <p className="font-mono text-xs mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <span className="bg-signal/80 text-white px-1">{t('pillar4Desc')}</span>
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* SHOWROOM - VINYL STORE */}
        <section className="py-24 border-t border-white/10 overflow-hidden">
          <div className="px-4 md:px-12 mb-8">
            <span className="font-mono text-signal text-xs tracking-[0.3em] uppercase">[ Showroom ]</span>
            <h2 className="font-display text-4xl md:text-6xl mt-2">NOS REALISATIONS</h2>
            <p className="font-mono text-sm text-gray-500 mt-4 max-w-xl">
              Survolez pour sortir le site de son étui. Scrollez pour explorer.
            </p>
          </div>

          <div className="showroom-carousel px-4 md:px-12">
            {/* Placeholder mockups - à remplacer par vos vrais sites */}
            {[
              { name: 'FINTECH APP', url: 'https://stripe.com', type: 'SaaS', year: '2024' },
              { name: 'E-COMMERCE', url: 'https://vercel.com', type: 'Site', year: '2024' },
              { name: 'DASHBOARD', url: 'https://linear.app', type: 'App', year: '2024' },
              { name: 'MARKETPLACE', url: 'https://notion.so', type: 'SaaS', year: '2023' },
              { name: 'LANDING PAGE', url: 'https://framer.com', type: 'Site', year: '2024' },
              { name: 'ANALYTICS', url: 'https://posthog.com', type: 'Tool', year: '2024' },
              { name: 'CRM TOOL', url: 'https://attio.com', type: 'SaaS', year: '2023' },
              { name: 'API PLATFORM', url: 'https://resend.com', type: 'Tool', year: '2024' },
            ].map((project, index) => (
              <div key={index} className="vinyl-case">
                {/* Spine (tranche du vinyle) */}
                <div className="vinyl-spine">
                  <span className="transform rotate-180">{project.name}</span>
                </div>

                {/* Content (le site qui sort) */}
                <div className="vinyl-content">
                  <div className="vinyl-iframe-wrapper">
                    <iframe
                      src={project.url}
                      className="vinyl-iframe"
                      title={project.name}
                      loading="lazy"
                      sandbox="allow-scripts allow-same-origin"
                    />
                  </div>
                  <div className="vinyl-label">
                    <span>{project.name}</span>
                    <span className="status">{project.type} /// {project.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="terminal-section" className="py-24 px-4 md:px-12 flex flex-col items-center">

          <div className="max-w-3xl w-full">
            <h2 className="font-display text-2xl md:text-4xl text-center mb-6 whitespace-nowrap">
              {t('contactTitle')}
            </h2>

            <p className="font-mono text-base text-gray-400 text-center mb-12 max-w-2xl mx-auto leading-relaxed">
              {t('contactDescription1')}
              <br /><br />
              {t('contactDescription2')}
              <span className="text-signal">{t('contactHighlight')}</span>
            </p>

            {/* Message Zone */}
            <div className="w-full bg-[#050505] border border-white/20 p-6 md:p-10 relative shadow-2xl">
              {/* Scanline effect */}
              <div className="absolute inset-0 scanline z-10 pointer-events-none"></div>

              {contactStatus === 'sent' ? (
                <div className="h-48 flex flex-col items-center justify-center text-center z-20 relative">
                  <div className="text-signal text-4xl mb-4">///</div>
                  <p className="font-mono text-lg text-white mb-2">
                    {i18n.language === 'fr' ? 'MESSAGE TRANSMIS' : 'MESSAGE TRANSMITTED'}
                  </p>
                  <p className="font-mono text-sm text-gray-400">
                    {i18n.language === 'fr' ? 'On vous contacte sous 24h.' : "We'll reach out within 24h."}
                  </p>
                </div>
              ) : (
                <>
                  <textarea
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="bg-transparent w-full h-48 focus:outline-none text-white font-mono text-sm resize-none z-20 relative"
                    placeholder={t('contactPlaceholder')}
                    disabled={contactStatus === 'sending'}
                  />

                  <div className="flex flex-col sm:flex-row justify-end gap-3 mt-4 z-20 relative">
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder={t('emailPlaceholder')}
                      className={`bg-transparent border px-4 py-3 font-mono text-sm text-white focus:outline-none transition-colors w-full sm:w-64 ${
                        contactStatus === 'error' ? 'border-red-500' : 'border-white/20 focus:border-signal'
                      }`}
                      disabled={contactStatus === 'sending'}
                    />
                    <button
                      onClick={sendContactForm}
                      disabled={contactStatus === 'sending'}
                      className={`btn-brutal px-8 py-3 text-sm font-bold uppercase tracking-wider ${
                        contactStatus === 'sending' ? 'opacity-50 cursor-wait' : ''
                      }`}
                    >
                      {contactStatus === 'sending'
                        ? (i18n.language === 'fr' ? 'ENVOI...' : 'SENDING...')
                        : contactStatus === 'error'
                        ? (i18n.language === 'fr' ? 'ERREUR' : 'ERROR')
                        : t('sendVision')}
                    </button>
                  </div>
                </>
              )}
            </div>

          </div>

        </section>

      </main>

      {/* Robot Chat Widget - Sticky to footer */}
      <div className="sticky bottom-0 z-40 flex justify-end px-6">
        <div className="relative">
          {/* Chat Panel */}
          <div className={`absolute bottom-full right-0 mb-2 w-80 md:w-96 bg-oil border border-white/20 shadow-2xl transition-all duration-300 origin-bottom-right ${
            isChatOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'
          }`}>
            {/* Header */}
            <div className="bg-signal text-oil px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7v1a2 2 0 01-2 2h-1v3a2 2 0 01-2 2H8a2 2 0 01-2-2v-3H5a2 2 0 01-2-2v-1a7 7 0 017-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 012-2zM9 14a1 1 0 100 2 1 1 0 000-2zm6 0a1 1 0 100 2 1 1 0 000-2z"/>
                </svg>
                <span className="font-mono text-xs uppercase tracking-wider font-bold">CRUSH BOT</span>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="hover:bg-black/10 p-1 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div ref={robotChatRef} className="h-72 overflow-y-auto p-4 space-y-3 terminal-feed">
              {robotMessages.length === 0 && (
                <p className="text-gray-500 font-mono text-xs text-center py-8">
                  {i18n.language === 'fr' ? '👋 Posez-moi une question sur CRUSHHH !' : '👋 Ask me anything about CRUSHHH!'}
                </p>
              )}
              {robotMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] px-3 py-2 font-mono text-xs ${
                    msg.role === 'user'
                      ? 'bg-signal text-oil'
                      : 'bg-concrete text-bone'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isRobotTyping && (
                <div className="flex justify-start">
                  <div className="bg-concrete text-bone px-3 py-2 font-mono text-xs">
                    <span className="inline-flex gap-1">
                      <span className="animate-bounce">.</span>
                      <span className="animate-bounce" style={{animationDelay: '0.1s'}}>.</span>
                      <span className="animate-bounce" style={{animationDelay: '0.2s'}}>.</span>
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="border-t border-white/10 p-3 flex gap-2">
              <input
                type="text"
                value={robotInput}
                onChange={(e) => setRobotInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendRobotMessage()}
                placeholder={i18n.language === 'fr' ? 'Votre message...' : 'Your message...'}
                className="flex-1 bg-transparent border border-white/20 px-3 py-2 font-mono text-xs text-white focus:outline-none focus:border-signal transition-colors"
              />
              <button
                onClick={sendRobotMessage}
                disabled={isRobotTyping}
                className="bg-signal text-oil px-3 py-2 font-mono text-xs uppercase tracking-wider hover:bg-white transition-colors disabled:opacity-50"
              >
                →
              </button>
            </div>
          </div>

          {/* Toggle Button */}
          <button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className={`bg-signal text-oil px-4 py-3 font-mono text-xs uppercase tracking-wider flex items-center gap-3 transition-colors group ${
              isChatOpen ? 'bg-white' : 'hover:bg-white'
            }`}
          >
            <svg
              className="w-5 h-5 group-hover:animate-pulse"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7v1a2 2 0 01-2 2h-1v3a2 2 0 01-2 2H8a2 2 0 01-2-2v-3H5a2 2 0 01-2-2v-1a7 7 0 017-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 012-2zM9 14a1 1 0 100 2 1 1 0 000-2zm6 0a1 1 0 100 2 1 1 0 000-2z"/>
            </svg>
            {t('talkToRobots')}
          </button>
        </div>
      </div>

      <footer className="border-t border-white/10 py-12 px-6 flex flex-col md:flex-row justify-between items-end gap-8">
        <div>
          <h4 className="font-display text-4xl mb-2">CRUSHHH.CO</h4>
          <p className="font-mono text-xs text-gray-500 w-64">
            CRUSH DIGITAL ATELIER LLC<br/>
            30 N GOULD ST STE N<br/>
            SHERIDAN, WY 82801
          </p>
        </div>
        <div className="flex gap-6 font-mono text-xs uppercase tracking-wider">
          <Link to="/manifesto" className="hover:text-signal transition-colors">{t('manifesto')}</Link>
          <Link to="/legal" className="hover:text-signal transition-colors">{t('legal')}</Link>
          <a href="#terminal-section" className="hover:text-signal transition-colors">{t('contact')}</a>
        </div>
      </footer>
    </>
  )
}

export default App

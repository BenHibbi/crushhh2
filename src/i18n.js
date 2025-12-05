import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

const resources = {
  fr: {
    translation: {
      // Header
      initiateAudit: 'Initiate Audit',

      // Hero
      heroSubtitle: '///DIGITAL ATELIER & SaaS FOUNDRY',
      heroTitle1: 'ITS TIME TO',
      heroTitle2: 'CRUSH !',
      heroDescription:
        "CRUSH élimine les risques et vous donne une avance décisive. Notre approche n'est pas une méthodologie, c'est une formule pour le succès : nous CRUSHONS le temps, la complexité et les coûts. Grâce à notre vitesse éclair, notre hyper-agilité et notre créativité débridée,",
      mva: ' nous livrons, pendant que les autres hésitent.',
      heroDescriptionEnd: "",
      loading: 'LOADING...',
      days: 'JOURS',
      timeToMarket: 'TIME-TO-MARKET',

      // Marquee
      marquee:
        'NO PROTOTYPES /// ASSETS ONLY /// AI LEVERAGE /// SCALABLE ARCHITECTURE /// CREATIVE ENGINEERING ///',

      // Contrast Section
      statusDeprecated: '[ Status: Deprecated ]',
      statusOptimal: '[ Status: Optimal ]',
      agencyMyth: "Le Mythe de l'Agence",
      digitalAtelier: 'NOTRE ATELIER DIGITAL',

      // Agency problems
      hourlyBilling: 'FACTURATION HORAIRE.',
      hourlyBillingDesc: 'Leur intérêt est de ralentir. Votre MRR est leur problème.',
      aestheticFocus: 'FOCUS ESTHÉTIQUE.',
      aestheticFocusDesc: 'Un beau produit qui ne vend pas est un design raté.',
      slowCycles: 'CYCLES MANUELS ET LENTS.',
      slowCyclesDesc: "Le temps est le seul actif que vous ne pouvez pas scaler.",

      // Atelier solutions
      assetPricing: 'ASSET-BASED PRICING.',
      assetPricingDesc:
        "Nous partageons l'intérêt de la vitesse. Vous payez pour un actif, pas pour des heures.",
      conversionUX: 'UX RÉGIE PAR LA CONVERSION.',
      conversionUXDesc: 'Chaque pixel est une physique du paiement.',
      aiDeployment: 'AI-ACCELERATED DEPLOYMENT.',
      aiDeploymentDesc: "L'IA réduit le Time-to-Ship de 60%. La vitesse est votre levier.",

      // Pillars
      pillar1Title: 'Strategy\nMapping',
      pillar1Desc:
        "Modélisation du Minimum Viable Asset via IA. On ne code pas avant d'avoir prouvé le modèle.",
      pillar2Title: 'Hyper\nIteration',
      pillar2Desc:
        'Boucles de feedback courtes. 45 jours max. Chaque jour est un commit vers la rentabilité.',
      pillar3Title: 'Conversion\nPhysics',
      pillar3Desc: 'Design chirurgical. Pas de gras. Uniquement des chemins qui mènent au paiement.',
      pillar4Title: 'Scale\nAutonomy',
      pillar4Desc:
        "Documentation LLM-ready. On vous donne les clés d'un système qui tourne sans nous.",

      // Contact Section
      contactTitle: '[ PARLONS DE VOTRE FUTUR ]',
      contactDescription1: "Votre ambition mérite mieux qu'un formulaire standard.",
      contactDescription2:
        'Ici, pas de robot. Juste des stratèges produits prêts à écouter. Dites-nous ce que vous construisez, où vous bloquez, et où vous voulez aller.',
      contactHighlight: ' On lit tout.',
      contactPlaceholder:
        "Ex: J'ai un prototype qui tourne mais ça ne convertit pas... ou Je veux lancer un SaaS B2B pour les dentistes...",
      emailPlaceholder: 'votre@email.com',
      sendVision: 'ENVOYER MA VISION',

      // Sticky
      talkToRobots: 'TALK TO OUR ROBOTS',

      // Footer
      manifesto: 'Manifesto',
      legal: 'Legal',
      contact: 'Contact',
    },
  },
  en: {
    translation: {
      // Header
      initiateAudit: 'Initiate Audit',

      // Hero
      heroSubtitle: '///DIGITAL ATELIER & SaaS FOUNDRY',
      heroTitle1: 'ITS TIME TO',
      heroTitle2: 'CRUSH !',
      heroDescription:
        "CRUSH eliminates risks and gives you a decisive edge. Our approach isn't a methodology, it's a formula for success: we CRUSH time, complexity, and costs. With our lightning speed, hyper-agility, and unleashed creativity,",
      mva: ' we deliver, while others hesitate.',
      heroDescriptionEnd: "",
      loading: 'LOADING...',
      days: 'DAYS',
      timeToMarket: 'TIME-TO-MARKET',

      // Marquee
      marquee:
        'NO PROTOTYPES /// ASSETS ONLY /// AI LEVERAGE /// SCALABLE ARCHITECTURE /// CREATIVE ENGINEERING ///',

      // Contrast Section
      statusDeprecated: '[ Status: Deprecated ]',
      statusOptimal: '[ Status: Optimal ]',
      agencyMyth: 'The Agency Myth',
      digitalAtelier: 'OUR DIGITAL ATELIER',

      // Agency problems
      hourlyBilling: 'HOURLY BILLING.',
      hourlyBillingDesc: "Their interest is to slow down. Your MRR is their problem.",
      aestheticFocus: 'AESTHETIC FOCUS.',
      aestheticFocusDesc: "A beautiful product that doesn't sell is a failed design.",
      slowCycles: 'SLOW MANUAL CYCLES.',
      slowCyclesDesc: "Time is the only asset you can't scale.",

      // Atelier solutions
      assetPricing: 'ASSET-BASED PRICING.',
      assetPricingDesc:
        'We share the interest of speed. You pay for an asset, not for hours.',
      conversionUX: 'CONVERSION-DRIVEN UX.',
      conversionUXDesc: 'Every pixel is a physics of payment.',
      aiDeployment: 'AI-ACCELERATED DEPLOYMENT.',
      aiDeploymentDesc: 'AI reduces Time-to-Ship by 60%. Speed is your leverage.',

      // Pillars
      pillar1Title: 'Strategy\nMapping',
      pillar1Desc:
        "AI-powered Minimum Viable Asset modeling. We don't code before proving the model.",
      pillar2Title: 'Hyper\nIteration',
      pillar2Desc:
        'Short feedback loops. 45 days max. Every day is a commit towards profitability.',
      pillar3Title: 'Conversion\nPhysics',
      pillar3Desc: 'Surgical design. No fluff. Only paths that lead to payment.',
      pillar4Title: 'Scale\nAutonomy',
      pillar4Desc:
        'LLM-ready documentation. We give you the keys to a system that runs without us.',

      // Contact Section
      contactTitle: "[ LET'S TALK ABOUT YOUR FUTURE ]",
      contactDescription1: 'Your ambition deserves better than a standard form.',
      contactDescription2:
        "No bots here. Just product strategists ready to listen. Tell us what you're building, where you're stuck, and where you want to go.",
      contactHighlight: ' We read everything.',
      contactPlaceholder:
        "Ex: I have a prototype running but it's not converting... or I want to launch a B2B SaaS for dentists...",
      emailPlaceholder: 'your@email.com',
      sendVision: 'SEND MY VISION',

      // Sticky
      talkToRobots: 'TALK TO OUR ROBOTS',

      // Footer
      manifesto: 'Manifesto',
      legal: 'Legal',
      contact: 'Contact',
    },
  },
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    detection: {
      order: ['navigator', 'htmlTag', 'path', 'subdomain'],
      caches: ['localStorage'],
      lookupFromPathIndex: 0,
      checkWhitelist: true,
    },
    interpolation: {
      escapeValue: false,
    },
  })

// Custom logic: if in France, use French; otherwise, use English
const userLang = navigator.language || navigator.userLanguage
if (userLang && userLang.toLowerCase().startsWith('fr')) {
  // Check if likely in France (fr-FR) vs Canada (fr-CA)
  if (userLang.toLowerCase() === 'fr-fr' || userLang.toLowerCase() === 'fr') {
    i18n.changeLanguage('fr')
  } else {
    i18n.changeLanguage('en')
  }
}

export default i18n

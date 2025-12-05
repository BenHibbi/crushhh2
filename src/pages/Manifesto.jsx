import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function Manifesto() {
  const { t, i18n } = useTranslation()

  const toggleLanguage = () => {
    const newLang = i18n.language === 'fr' ? 'en' : 'fr'
    i18n.changeLanguage(newLang)
  }

  return (
    <>
      {/* NOISE TEXTURE */}
      <div className="noise-overlay"></div>

      {/* Background Image */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/manifesto-bg.png)' }}
      />
      <div className="fixed inset-0 z-0 bg-black/60" />

      {/* HEADER */}
      <nav className="fixed top-0 w-full z-50 px-6 py-6 flex justify-between items-center border-b border-white/10 backdrop-blur-sm bg-black/30">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-3 h-3 bg-signal"></div>
          <span className="font-display text-2xl tracking-wide">CRUSHHH.CO</span>
        </Link>
        <div className="flex items-center gap-4">
          <button
            onClick={toggleLanguage}
            className="font-mono text-xs tracking-wider text-gray-400 hover:text-white transition-colors px-3 py-2 border border-white/10 hover:border-white/30"
          >
            {i18n.language === 'fr' ? 'EN' : 'FR'}
          </button>
        </div>
      </nav>

      {/* MANIFESTO CONTENT */}
      <main className="relative z-10 min-h-screen pt-32 pb-24 px-6 md:px-12">
        <article className="max-w-3xl mx-auto">

          {/* Title */}
          <header className="mb-16 text-center">
            <span className="font-mono text-signal text-xs tracking-[0.3em] uppercase block mb-4">
              [ {t('manifesto')} ]
            </span>
            <h1 className="font-display text-5xl md:text-7xl mb-6">CRUSHHH.CO</h1>
            <div className="w-24 h-1 bg-signal mx-auto"></div>
          </header>

          {/* Section 1 */}
          <section className="mb-16">
            <h2 className="font-display text-2xl md:text-3xl mb-6 text-signal">
              {i18n.language === 'fr'
                ? "L'Art n'est pas une Option. C'est la Rarete."
                : "Art is not an Option. It's Scarcity."}
            </h2>
            <p className="font-mono text-sm md:text-base text-gray-300 leading-relaxed mb-6">
              {i18n.language === 'fr'
                ? "Le marche digital est submerge par le deja-vu. Des agences sans ame qui vendent de la lenteur. Du design passable. Des strategies qui ne percent pas le bruit."
                : "The digital market is drowning in the already-seen. Soulless agencies selling slowness. Passable design. Strategies that don't cut through the noise."}
            </p>
            <p className="font-display text-xl md:text-2xl text-white">
              {i18n.language === 'fr'
                ? "L'Ambition merite l'incroyable."
                : "Ambition deserves the incredible."}
            </p>
          </section>

          {/* Section 2 */}
          <section className="mb-16 border-l-2 border-signal pl-6 md:pl-8">
            <p className="font-mono text-sm md:text-base text-gray-300 leading-relaxed mb-6">
              {i18n.language === 'fr'
                ? "Nous sommes deux : un Designer et un Stratege. Notre serment est de ne produire que des Objets Rares Numeriques — des projets originaux, jamais vus ailleurs."
                : "We are two: a Designer and a Strategist. Our oath is to produce only Rare Digital Objects — original projects, never seen elsewhere."}
            </p>
            <p className="font-display text-xl md:text-2xl text-signal">
              {i18n.language === 'fr'
                ? "Nous n'acceptons pas l'ordinaire."
                : "We don't accept ordinary."}
            </p>
          </section>

          {/* Section 3 */}
          <section className="mb-16">
            <h2 className="font-display text-2xl md:text-3xl mb-6 text-signal">
              {i18n.language === 'fr'
                ? "La Vitesse au Service du Genie."
                : "Speed in Service of Genius."}
            </h2>
            <p className="font-mono text-sm md:text-base text-gray-300 leading-relaxed mb-8">
              {i18n.language === 'fr'
                ? "La lenteur tue l'art et le MRR. Notre formule CRUSH est la reponse. L'IA elimine la friction. L'agilite reduit le delai a 45 jours. Ce temps gagne n'est pas une economie ; c'est la liberte d'injecter le genie."
                : "Slowness kills art and MRR. Our CRUSH formula is the answer. AI eliminates friction. Agility reduces the timeline to 45 days. This saved time isn't savings; it's the freedom to inject genius."}
            </p>

            {/* CRUSH Points */}
            <div className="space-y-4 mb-8">
              <div className="bg-white/5 border border-white/10 p-4 md:p-6">
                <p className="font-mono text-sm md:text-base">
                  <span className="text-signal font-bold">CRUSH</span>{' '}
                  {i18n.language === 'fr'
                    ? "la complexite, pour liberer l'espace du coup de maitre."
                    : "complexity, to free up space for the masterstroke."}
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 p-4 md:p-6">
                <p className="font-mono text-sm md:text-base">
                  <span className="text-signal font-bold">CRUSH</span>{' '}
                  {i18n.language === 'fr'
                    ? "les couts, pour concentrer le budget sur l'impact maximal."
                    : "costs, to focus the budget on maximum impact."}
                </p>
              </div>
            </div>

            <p className="font-mono text-sm md:text-base text-gray-300 leading-relaxed">
              {i18n.language === 'fr'
                ? "Nous transformons votre idee en Minimum Viable Asset (MVA) : un produit entier, operationnel, qui est a la fois une oeuvre creative et une machine de conversion chirurgicale."
                : "We transform your idea into a Minimum Viable Asset (MVA): a complete, operational product that is both a creative work and a surgical conversion machine."}
            </p>
          </section>

          {/* Final CTA */}
          <section className="text-center py-12 border-t border-b border-white/10">
            <h2 className="font-display text-2xl md:text-4xl mb-6">
              {i18n.language === 'fr'
                ? "Cessez de Prototyper. Commencez a Marquer."
                : "Stop Prototyping. Start Making Your Mark."}
            </h2>
            <p className="font-mono text-sm md:text-base text-gray-400 mb-8 max-w-xl mx-auto">
              {i18n.language === 'fr'
                ? "Si vous cherchez le standard, allez ailleurs. Si vous cherchez l'incroyable livre avec la vitesse d'une frappe chirurgicale :"
                : "If you're looking for standard, go elsewhere. If you're looking for incredible delivered with surgical strike speed:"}
            </p>
            <Link
              to="/"
              className="inline-block font-display text-4xl md:text-6xl text-signal hover:text-white transition-colors"
            >
              CRUSHHH.CO
            </Link>
          </section>

        </article>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-12 px-6 flex flex-col md:flex-row justify-between items-end gap-8 bg-black/50 backdrop-blur-sm">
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
          <Link to="/#terminal-section" className="hover:text-signal transition-colors">{t('contact')}</Link>
        </div>
      </footer>
    </>
  )
}

export default Manifesto

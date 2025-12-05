import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function Legal() {
  const { t, i18n } = useTranslation()
  const [activeTab, setActiveTab] = useState('terms') // 'terms' or 'privacy'

  const toggleLanguage = () => {
    const newLang = i18n.language === 'fr' ? 'en' : 'fr'
    i18n.changeLanguage(newLang)
  }

  return (
    <>
      {/* NOISE TEXTURE */}
      <div className="noise-overlay"></div>

      {/* BACKGROUND GRID */}
      <div className="fixed inset-0 iso-grid z-[-1] opacity-20"></div>

      {/* HEADER */}
      <nav className="fixed top-0 w-full z-50 px-6 py-6 flex justify-between items-center border-b border-white/10 backdrop-blur-sm bg-oil/80">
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

      {/* LEGAL CONTENT */}
      <main className="relative z-10 min-h-screen pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">

          {/* Title */}
          <header className="mb-12">
            <span className="font-mono text-signal text-xs tracking-[0.3em] uppercase block mb-4">
              [ {t('legal')} ]
            </span>
            <h1 className="font-display text-4xl md:text-6xl mb-6">LEGAL</h1>
            <div className="w-24 h-1 bg-signal"></div>
          </header>

          {/* Tab Navigation */}
          <div className="flex gap-2 mb-12 border-b border-white/10 pb-4">
            <button
              onClick={() => setActiveTab('terms')}
              className={`font-mono text-sm px-4 py-2 transition-all ${
                activeTab === 'terms'
                  ? 'bg-signal text-oil'
                  : 'text-gray-400 hover:text-white border border-white/20 hover:border-white/40'
              }`}
            >
              TERMS OF SERVICE
            </button>
            <button
              onClick={() => setActiveTab('privacy')}
              className={`font-mono text-sm px-4 py-2 transition-all ${
                activeTab === 'privacy'
                  ? 'bg-signal text-oil'
                  : 'text-gray-400 hover:text-white border border-white/20 hover:border-white/40'
              }`}
            >
              PRIVACY POLICY
            </button>
          </div>

          {/* Terms of Service */}
          {activeTab === 'terms' && (
            <article className="space-y-8">
              <div className="font-mono text-xs text-gray-500 mb-8">
                Last Updated: December 1, 2025
              </div>

              <section>
                <h2 className="font-display text-xl md:text-2xl mb-4 text-signal">1. AGREEMENT TO TERMS</h2>
                <p className="font-mono text-sm text-gray-300 leading-relaxed">
                  These Terms of Service ("Terms") constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and CRUSH DIGITAL ATELIER LLC ("Company", "we", "us", or "our"), located at 30 N Gould St Ste N, Sheridan, WY 82801, United States, concerning your access to and use of the https://crushhh.co website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto (collectively, the "Site").
                </p>
                <p className="font-mono text-sm text-gray-300 leading-relaxed mt-4">
                  By accessing the Site, you confirm that you have read, understood, and agreed to be bound by all of these Terms. IF YOU DO NOT AGREE WITH ALL OF THESE TERMS, THEN YOU ARE EXPRESSLY PROHIBITED FROM USING THE SITE AND YOU MUST DISCONTINUE USE IMMEDIATELY.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl md:text-2xl mb-4 text-signal">2. INTELLECTUAL PROPERTY RIGHTS</h2>
                <p className="font-mono text-sm text-gray-300 leading-relaxed">
                  Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") and the trademarks, service marks, and logos contained therein (the "Marks") are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws and various other intellectual property rights and unfair competition laws of the United States, foreign jurisdictions, and international conventions.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl md:text-2xl mb-4 text-signal">3. USER SUBMISSIONS & FEEDBACK</h2>
                <p className="font-mono text-sm text-gray-300 leading-relaxed">
                  You acknowledge and agree that any questions, comments, suggestions, ideas, feedback, or other information regarding the Site or our future ventures ("Submissions") provided by you to us are non-confidential and shall become our sole property. We shall own exclusive rights, including all intellectual property rights, and shall be entitled to the unrestricted use and dissemination of these Submissions for any lawful purpose, commercial or otherwise, without acknowledgment or compensation to you. You hereby waive all moral rights to any such Submissions.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl md:text-2xl mb-4 text-signal">4. DISCLAIMER</h2>
                <p className="font-mono text-sm text-gray-300 leading-relaxed">
                  THE SITE IS PROVIDED ON AN "AS-IS" AND "AS-AVAILABLE" BASIS. TO THE FULLEST EXTENT PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, IN CONNECTION WITH THE SITE AND YOUR USE THEREOF, INCLUDING, WITHOUT LIMITATION, THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl md:text-2xl mb-4 text-signal">5. LIMITATION OF LIABILITY</h2>
                <p className="font-mono text-sm text-gray-300 leading-relaxed">
                  IN NO EVENT WILL WE OR OUR DIRECTORS, EMPLOYEES, OR AGENTS BE LIABLE TO YOU OR ANY THIRD PARTY FOR ANY DIRECT, INDIRECT, CONSEQUENTIAL, EXEMPLARY, INCIDENTAL, SPECIAL, OR PUNITIVE DAMAGES, INCLUDING LOST PROFIT, LOST REVENUE, LOSS OF DATA, OR OTHER DAMAGES ARISING FROM YOUR USE OF THE SITE, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl md:text-2xl mb-4 text-signal">6. GOVERNING LAW</h2>
                <p className="font-mono text-sm text-gray-300 leading-relaxed">
                  These Terms and your use of the Site are governed by and construed in accordance with the laws of the State of Wyoming applicable to agreements made and to be entirely performed within the State of Wyoming, without regard to its conflict of law principles.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl md:text-2xl mb-4 text-signal">7. DISPUTE RESOLUTION (BINDING ARBITRATION)</h2>
                <p className="font-mono text-sm text-gray-300 leading-relaxed">
                  Any dispute arising out of or in connection with this contract, including any question regarding its existence, validity, or termination, shall be referred to and finally resolved by binding arbitration. The arbitration shall be conducted in Sheridan, Wyoming, in accordance with the Commercial Arbitration Rules of the American Arbitration Association (AAA). You hereby waive your right to participate in a class action lawsuit or class-wide arbitration.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl md:text-2xl mb-4 text-signal">8. CONTACT US</h2>
                <p className="font-mono text-sm text-gray-300 leading-relaxed">
                  In order to resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at:
                </p>
                <div className="font-mono text-sm text-gray-400 mt-4 p-4 border border-white/10 bg-white/5">
                  CRUSH DIGITAL ATELIER LLC<br />
                  30 N Gould St Ste N<br />
                  Sheridan, WY 82801<br />
                  United States<br />
                  Email: <a href="mailto:legal@crushhh.co" className="text-signal hover:underline">legal@crushhh.co</a>
                </div>
              </section>
            </article>
          )}

          {/* Privacy Policy */}
          {activeTab === 'privacy' && (
            <article className="space-y-8">
              <div className="font-mono text-xs text-gray-500 mb-8">
                Last Updated: December 1, 2025
              </div>

              <section>
                <h2 className="font-display text-xl md:text-2xl mb-4 text-signal">1. WHO WE ARE</h2>
                <p className="font-mono text-sm text-gray-300 leading-relaxed">
                  CRUSH DIGITAL ATELIER LLC ("we", "us", or "our") is a company registered in Wyoming, United States. We operate the website https://crushhh.co (the "Site"). We act as the Data Controller for your personal data.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl md:text-2xl mb-4 text-signal">2. INFORMATION WE COLLECT</h2>
                <ul className="font-mono text-sm text-gray-300 leading-relaxed space-y-2">
                  <li className="flex gap-2">
                    <span className="text-signal">→</span>
                    <span><strong className="text-white">Personal Data you provide:</strong> Name, email address, company name, and message content when you use our contact forms.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-signal">→</span>
                    <span><strong className="text-white">Automated Data:</strong> IP address, browser type, device information, and usage data via cookies and analytics tools (Google Analytics, Hotjar, Plausible).</span>
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-xl md:text-2xl mb-4 text-signal">3. HOW WE USE YOUR DATA & LEGAL BASES (GDPR)</h2>
                <p className="font-mono text-sm text-gray-300 leading-relaxed mb-4">
                  If you are from the European Economic Area (EEA), our legal basis for collecting and using your personal information is as follows:
                </p>
                <ul className="font-mono text-sm text-gray-300 leading-relaxed space-y-2">
                  <li className="flex gap-2">
                    <span className="text-signal">→</span>
                    <span><strong className="text-white">To communicate with you:</strong> Legitimate Interest (Art. 6(1)(f) GDPR) or Pre-contractual measures (Art. 6(1)(b) GDPR).</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-signal">→</span>
                    <span><strong className="text-white">Analytics & Performance (Cookies):</strong> Your explicit Consent (Art. 6(1)(a) GDPR). You may withdraw this consent at any time via our Cookie Settings.</span>
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-xl md:text-2xl mb-4 text-signal">4. INTERNATIONAL DATA TRANSFERS (EU to US)</h2>
                <p className="font-mono text-sm text-gray-300 leading-relaxed">
                  As a US-based company, your information will be transferred to and processed in the United States. The US data protection laws may differ from those in your country.
                </p>
                <p className="font-mono text-sm text-gray-300 leading-relaxed mt-4">
                  <strong className="text-white">For EU/EEA Users:</strong> We protect your data through strict security measures. By using our Site, you acknowledge that your data is being processed in the United States. We rely on derogations for specific situations (Article 49 GDPR) where applicable, or standard contractual clauses with our service providers to ensure security.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl md:text-2xl mb-4 text-signal">5. COOKIES & TRACKING</h2>
                <p className="font-mono text-sm text-gray-300 leading-relaxed mb-4">We use:</p>
                <ul className="font-mono text-sm text-gray-300 leading-relaxed space-y-2">
                  <li className="flex gap-2">
                    <span className="text-signal">→</span>
                    <span><strong className="text-white">Essential Cookies:</strong> For site functionality.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-signal">→</span>
                    <span><strong className="text-white">Google Analytics & Hotjar:</strong> To analyze user behavior. These are optional and disabled by default until you click "Accept" in our Cookie Banner (as required by ePrivacy Directive/GDPR).</span>
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-xl md:text-2xl mb-4 text-signal">6. YOUR PRIVACY RIGHTS</h2>
                <p className="font-mono text-sm text-gray-300 leading-relaxed mb-4">
                  Depending on your location, you have rights under GDPR (Europe) and CCPA/CPRA (California):
                </p>
                <ul className="font-mono text-sm text-gray-300 leading-relaxed space-y-2">
                  <li className="flex gap-2">
                    <span className="text-signal">→</span>
                    <span><strong className="text-white">Access / Know:</strong> Request a copy of the personal data we hold about you.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-signal">→</span>
                    <span><strong className="text-white">Delete / Erasure:</strong> Request deletion of your data ("Right to be forgotten").</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-signal">→</span>
                    <span><strong className="text-white">Opt-Out:</strong> Opt-out of the "sale" or "sharing" of personal data (we do not sell data, but we use analytics tools).</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-signal">→</span>
                    <span><strong className="text-white">Correction:</strong> Update inaccurate data.</span>
                  </li>
                </ul>
                <p className="font-mono text-sm text-gray-300 leading-relaxed mt-4">
                  To exercise these rights, contact us at: <a href="mailto:privacy@crushhh.co" className="text-signal hover:underline">privacy@crushhh.co</a>
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl md:text-2xl mb-4 text-signal">7. CALIFORNIA RESIDENTS NOTICE (CCPA/CPRA)</h2>
                <p className="font-mono text-sm text-gray-300 leading-relaxed">
                  We do not sell your personal information for monetary value. However, our use of tracking technologies may be considered a "sale" or "share" under California law. You may opt-out of tracking technologies by using the Cookie Settings link on our website or by enabling Global Privacy Control (GPC) on your browser.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl md:text-2xl mb-4 text-signal">8. CONTACT INFORMATION</h2>
                <div className="font-mono text-sm text-gray-400 p-4 border border-white/10 bg-white/5">
                  CRUSH DIGITAL ATELIER LLC<br />
                  30 N Gould St Ste N<br />
                  Sheridan, WY 82801<br />
                  United States<br />
                  Email: <a href="mailto:contact@crushhh.co" className="text-signal hover:underline">contact@crushhh.co</a>
                </div>
              </section>
            </article>
          )}

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-12 px-6 flex flex-col md:flex-row justify-between items-end gap-8">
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

export default Legal

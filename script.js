/* ========================================
   DISNEY+ — script.js
   ======================================== */

// ---- TRADUCTIONS ----
const translations = {
  fr: {
    "page-title": "Disney+ France - Productions originales, films et séries",
    "nav-signin": "S'IDENTIFIER",
    "hero-title": "Nouvelles productions originales, grands films, séries cultes et encore + en streaming",
    "hero-tagline": "Sans coût additionnel. Sans engagement.*",
    "hero-email-label": "Entrez votre adresse e-mail pour recevoir ou réactiver votre abonnement.",
    "hero-placeholder": "Adresse e-mail",
    "hero-cta": "S'INSCRIRE",
    "hero-note": "Profitez de 12 mois au prix de 10 avec un abonnement Premium ou Standard annuel. Économies par rapport à un abonnement mensuel.",
    "hero-note-small": "*La résiliation prend effet à la fin de la période d'abonnement en cours. Abonnement requis. Becoming Karl Lagerfeld en streaming dès le 7 juin.",
    "only-title": "Seulement sur Disney+",
    "only-desc": "Des séries et productions originales exclusives que vous ne trouverez sur aucun autre service de streaming.",
    "only-copy": "© 2024 FX Productions. Tous droits réservés.",
    "plans-title": "Sélectionnez votre abonnement",
    "plans-promo": "Profitez de 12 mois au prix de 10",
    "plans-year": "An",
    "plans-quality": "Qualité vidéo jusqu'à",
    "plans-streams": "Lectures simultanées",
    "plans-downloads": "Téléchargements",
    "plans-dolby": "Prise en charge du Dolby Atmos",
    "plans-ads": "Streaming sans publicité**",
    "plans-note": "* Consulter les termes et conditions applicables.<br>** Les offres publicitaires utilisent des technologies de ciblage pour vous proposer des publicités pertinentes.",
    "watch-title": "Regardez selon vos envies",
    "watch-sub": "Profitez des plus belles histoires au monde, partout et à tout moment.",
    "feat1-title": "Un divertissement sans fin",
    "feat1-desc": "Découvrez des milliers d'heures de séries, films et productions originales.",
    "feat2-title": "Disponible sur vos appareils préférés",
    "feat2-desc": "Utilisez jusqu'à 4 appareils compatibles en streaming.",
    "feat3-title": "Un contrôle parental intuitif",
    "feat3-desc": "Protégez votre famille avec un contrôle parental simple d'utilisation.",
    "faq-title": "Questions fréquentes",
    "faq1-q": "Qu'est-ce que Disney+ ?",
    "faq1-a": "Disney+ est la destination idéale pour regarder les grands films, les nouvelles productions originales et les séries exclusives des univers Disney, Pixar, Star Wars, Marvel, Hulu, National Geographic et FX.",
    "faq2-q": "Que puis-je regarder sur Disney+ ?",
    "faq2-a": "Disney+ propose une vaste bibliothèque incluant des classiques Disney, des films Marvel, Star Wars, les productions Pixar, les documentaires National Geographic et des contenus Star pour adultes.",
    "faq3-q": "Quel est le prix de l'abonnement Disney+ ?",
    "faq3-a": "Disney+ propose trois formules : Standard avec pub à 5,99 €/mois, Standard à 8,99 €/mois, et Premium à 13,99 €/mois avec la 4K Ultra HD et le Dolby Atmos.",
    "faq4-q": "Quels appareils et plateformes puis-je utiliser avec Disney+ ?",
    "faq4-a": "Disney+ est accessible sur mobiles, navigateurs Web, consoles de jeux, décodeurs TV et TV connectées. Cliquez ici pour retrouver la liste complète des appareils compatibles.",
    "faq5-q": "L'abonnement Disney+ comprend-il une durée d'engagement ?",
    "faq5-a": "Non, l'abonnement mensuel Disney+ est sans engagement. Vous pouvez annuler à tout moment. L'abonnement annuel vous engage pour 12 mois avec un tarif réduit.",
    "devices-title": "Accessible sur vos appareils préférés",
    "dev1-title": "Télévisions",
    "dev1-list": "Amazon Fire TV<br>Apple TV<br>Appareils Android TV<br>Chromecast<br>Fire TV<br>Roku<br>Samsung",
    "dev2-title": "Ordinateurs",
    "dev2-list": "Chrome OS<br>MacOS<br>PC Windows",
    "dev3-title": "Mobiles et tablettes",
    "dev3-list": "Tablettes Amazon Fire<br>Mobiles & Tablettes Android<br>iPhone & iPad",
    "dev4-title": "Consoles de jeux",
    "dev4-list": "PS4<br>PS5<br>Xbox One<br>Xbox Series X<br>Xbox Series S",
    "foot1": "Accueil",
    "foot2": "Conditions générales d'utilisation",
    "foot3": "Règle de confidentialité",
    "foot4": "Politique en matière de cookies",
    "foot5": "Textes de mise en conformité",
    "foot6": "Aide en ligne",
    "foot7": "Gestion de compte",
    "foot8": "Langue",
    "foot-copy": "© 2024 Disney. Tous droits réservés.<br>Disney+ est un service de streaming proposé par The Walt Disney Company.",
  },
  en: {
    "page-title": "Disney+ – Original productions, blockbuster films and series",
    "nav-signin": "LOG IN",
    "hero-title": "New original productions, blockbuster films, iconic series and so much more in streaming",
    "hero-tagline": "No additional cost. No commitment.*",
    "hero-email-label": "Enter your email address to start or reactivate your subscription.",
    "hero-placeholder": "Email address",
    "hero-cta": "REGISTER",
    "hero-note": "Get 12 months for the price of 10 with a Premium or Standard annual plan. Savings compared to monthly subscription.",
    "hero-note-small": "*Cancellation takes effect at the end of the current billing period. Subscription required. Becoming Karl Lagerfeld streaming from June 7.",
    "only-title": "Only on Disney+",
    "only-desc": "Exclusive series and original productions you won't find on any other streaming service.",
    "only-copy": "© 2024 FX Productions. All rights reserved.",
    "plans-title": "Choose your subscription",
    "plans-promo": "Get 12 months for the price of 10",
    "plans-year": "Year",
    "plans-quality": "Video quality up to",
    "plans-streams": "Simultaneous streams",
    "plans-downloads": "Downloads",
    "plans-dolby": "Dolby Atmos support",
    "plans-ads": "Ad-free streaming**",
    "plans-note": "* See applicable terms and conditions.<br>** Ad-supported plans use targeting technologies to show you relevant ads.",
    "watch-title": "Watch your way",
    "watch-sub": "Enjoy the world's greatest stories, anywhere and anytime.",
    "feat1-title": "Endless entertainment",
    "feat1-desc": "Discover thousands of hours of series, films and original productions.",
    "feat2-title": "Available on your favourite devices",
    "feat2-desc": "Stream on up to 4 compatible devices at the same time.",
    "feat3-title": "Intuitive parental controls",
    "feat3-desc": "Keep your family safe with easy-to-use parental controls.",
    "faq-title": "Frequently asked questions",
    "faq1-q": "What is Disney+?",
    "faq1-a": "Disney+ is the ideal destination to watch great movies, new original productions and exclusive series from the Disney, Pixar, Star Wars, Marvel, Hulu, National Geographic and FX universes.",
    "faq2-q": "What can I watch on Disney+?",
    "faq2-a": "Disney+ offers a vast library including Disney classics, Marvel films, Star Wars, Pixar productions, National Geographic documentaries and Star content for adults.",
    "faq3-q": "How much does a Disney+ subscription cost?",
    "faq3-a": "Disney+ offers three plans: Standard with ads at €5.99/month, Standard at €8.99/month, and Premium at €13.99/month with 4K Ultra HD and Dolby Atmos.",
    "faq4-q": "Which devices and platforms can I use with Disney+?",
    "faq4-a": "Disney+ is available on smart TVs, game consoles, smartphones, tablets, computers and many other connected devices.",
    "faq5-q": "Is there a commitment period for Disney+?",
    "faq5-a": "No, the monthly Disney+ subscription has no commitment. You can cancel at any time. The annual subscription locks you in for 12 months at a reduced rate.",
    "devices-title": "Available on your favourite devices",
    "dev1-title": "Televisions",
    "dev1-list": "Amazon Fire TV<br>Apple TV<br>Android TV devices<br>Chromecast<br>Fire TV<br>Roku<br>Samsung",
    "dev2-title": "Computers",
    "dev2-list": "Chrome OS<br>MacOS<br>PC Windows",
    "dev3-title": "Mobiles & tablets",
    "dev3-list": "Amazon Fire Tablets<br>Android Mobiles & Tablets<br>iPhone & iPad",
    "dev4-title": "Game consoles",
    "dev4-list": "PS4<br>PS5<br>Xbox One<br>Xbox Series X<br>Xbox Series S",
    "foot1": "Home",
    "foot2": "Terms of use",
    "foot3": "Privacy policy",
    "foot4": "Cookie policy",
    "foot5": "Compliance texts",
    "foot6": "Help centre",
    "foot7": "Account management",
    "foot8": "Language",
    "foot-copy": "© 2024 Disney. All rights reserved.<br>Disney+ is a streaming service provided by The Walt Disney Company.",
  }
};

// ---- LANGUE ACTUELLE ----
let currentLang = 'fr';

function applyTranslations(lang) {
  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key] !== undefined) el.placeholder = t[key];
  });
  document.title = t['page-title'] || document.title;
  document.documentElement.lang = lang;
}

function toggleLang() {
  currentLang = currentLang === 'fr' ? 'en' : 'fr';
  document.getElementById('langBtn').textContent = currentLang.toUpperCase();
  applyTranslations(currentLang);
}

// ---- NAVBAR scroll ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ---- TOUT LE RESTE au chargement ----
document.addEventListener('DOMContentLoaded', () => {

  // -- Hamburger menu --
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const overlay = document.getElementById('mobileMenuOverlay');

  if (hamburger && mobileMenu && overlay) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      overlay.classList.toggle('open');
    });
    overlay.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      overlay.classList.remove('open');
    });
  }

  // -- Plans tabs mobile --
  const planTabs = document.querySelectorAll('.plan-tab');
  const planPanels = document.querySelectorAll('.plan-mobile-panel');

  planTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.plan;
      planTabs.forEach(t => t.classList.remove('active'));
      planPanels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.querySelector(`.plan-mobile-panel[data-plan="${target}"]`);
      if (panel) panel.classList.add('active');
    });
  });

  // -- FAQ accordion --
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    item.querySelector('.faq-question').addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        item.querySelector('.faq-question').setAttribute('aria-expanded', 'true');
      }
    });
  });

  // -- Scroll reveal --
  const revealEls = document.querySelectorAll('.feature-card, .device-item, .poster, .faq-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, (i % 4) * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    observer.observe(el);
  });

  // -- Hero form validation --
  const heroInput = document.querySelector('.hero-input');
  const ctaBtn = document.querySelector('.btn-cta');
  if (ctaBtn && heroInput) {
    ctaBtn.addEventListener('click', () => {
      const email = heroInput.value.trim();
      if (!email || !email.includes('@')) {
        heroInput.style.borderColor = '#e05c5c';
        setTimeout(() => heroInput.style.borderColor = '', 2500);
      } else {
        heroInput.style.borderColor = '#1ce4d5';
        ctaBtn.style.background = '#136878';
      }
    });
  }

  // -- Applique FR par défaut --
  applyTranslations('fr');
});

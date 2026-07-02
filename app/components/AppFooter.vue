<template>
  <footer class="footer">
    <div class="footer-wave">
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
        <path d="M0,60 C360,100 720,0 1080,60 C1260,90 1380,40 1440,60 L1440,100 L0,100Z" fill="var(--green-dark)"/>
      </svg>
    </div>
    <div class="footer-content">
      <div class="footer-grid">
        <div class="footer-col">
          <p>Une aventure écologique et citoyenne imaginée par des jeunes pour des jeunes.</p>
        </div>
        <div class="footer-col">
          <h4>Navigation</h4>
          <NuxtLink to="/">Accueil</NuxtLink>
          <NuxtLink to="/a-propos">À propos</NuxtLink>
          <NuxtLink to="/billetterie">Billetterie</NuxtLink>
          <NuxtLink to="/contact">Contact</NuxtLink>
        </div>
        <div class="footer-col">
          <h4>Partenaires</h4>
          <a href="https://www.instagram.com/smf.bondy/" target="_blank" rel="noopener noreferrer">Scouts Musulmans de France - Bondy</a>
          <a href="https://www.instagram.com/soeursdescoeurs/" target="_blank" rel="noopener noreferrer">Association Sœurs des Cœurs</a>
        </div>
        <div class="footer-col">
          <h4>Événement</h4>
          <p>30 Juin 2026</p>
          <p>20h00 - 23h00</p>
          <a href="https://www.ville-bondy.fr/mon-quotidien/culture/auditorium/" target="_blank" rel="noopener noreferrer">
            <p>L'Auditorium, Bondy</p>
          </a>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="social-links">
          <a href="https://www.instagram.com/ecolanta_/" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
        <p>&copy; 2026 ÉcoLanta - Tous droits réservés</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
}
.footer-wave {
  margin-bottom: -2px;
}
.footer-wave svg {
  display: block;
  width: 100%;
  height: 80px;
}
.footer-content {
  background: var(--green-dark);
  padding: 3rem 2rem 1.5rem;
}
.footer-grid {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 2rem;
}
.footer-col {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.footer-logo {
  height: 60px;
  width: fit-content;
  margin-bottom: 0.5rem;
}
.footer-col p,
.footer-col a {
  color: rgba(255,255,255,0.7);
  font-size: 0.9rem;
  line-height: 1.6;
  transition: color 0.3s;
}
.footer-col a:hover {
  color: var(--gold);
}
.footer-col h4 {
  color: var(--gold);
  font-family: 'Open Sans', 'Roboto', sans-serif;
  font-weight: 600;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 0.5rem;
}
.footer-bottom {
  max-width: 1200px;
  margin: 2rem auto 0;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255,255,255,0.1);
  text-align: center;
}
.footer-bottom p {
  color: rgba(255,255,255,0.4);
  font-size: 0.85rem;
}
.social-links {
  margin-bottom: 0.6rem;
}
.social-links a {
  color: rgba(255,255,255,0.8);
  margin-right: 1rem;
  text-decoration: underline;
}
@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 480px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }
}
</style>

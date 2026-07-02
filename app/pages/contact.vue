<template>
  <div class="contact">
    <section class="contact-hero">
      <div class="contact-hero-bg"></div>
      <div class="contact-hero-content" ref="contactHero">
        <h1>Parlons <span class="text-gold">ensemble</span></h1>
        <p>Une question sur l'événement, un partenariat, ou simplement envie d'en savoir plus ? Contactez-nous.</p>
      </div>
    </section>

    <section class="contact-section">
      <div class="contact-inner">
        <div class="contact-grid">
          <div class="contact-info">
            <div class="info-card">
              <h3>Direction du projet</h3>
              <p><strong>Boye Maryam Camara</strong></p>
              <p>Responsable générale du projet ÉcoLanta</p>
            </div>
            <div class="info-card">
              <h3>Organisateurs</h3>
              <p><strong>Scouts Musulmans de France</strong></p>
              <p>Mouvement d'éducation populaire, citoyen et éco-responsable</p>
              <br />
              <p><strong>Association Sœurs des Cœurs</strong></p>
              <p>Partenaire associatif engagé</p>
            </div>
            <div class="info-card">
              <h3>Événement</h3>
              <p>📅 30 Juin 2026</p>
              <p>🕕 20h00 | 23h00</p>
              <p>📍 75 Av. Henri Barbusse, 93140 Bondy</p>
            </div>
          </div>

          <div class="contact-form-wrap">
            <form @submit.prevent="submitContact" class="contact-form">
              <h3>Envoyez-nous un message</h3>
              <div class="form-group">
                <label>Nom complet</label>
                <input v-model="form.name" type="text" required placeholder="Votre nom" />
              </div>
              <div class="form-group">
                <label>Email</label>
                <input v-model="form.email" type="email" required placeholder="votre@email.com" />
              </div>
              <div class="form-group">
                <label>Sujet</label>
                <select v-model="form.subject">
                  <option value="info">Information générale</option>
                  <option value="partenariat">Partenariat</option>
                  <option value="billetterie">Billetterie</option>
                  <option value="presse">Presse / Média</option>
                  <option value="autre">Autre</option>
                </select>
              </div>
              <div class="form-group">
                <label>Message</label>
                <textarea v-model="form.message" rows="5" required placeholder="Votre message..."></textarea>
              </div>
              <p v-if="error" class="form-error">{{ error }}</p>
              <button type="submit" class="btn btn-primary" :disabled="sending || sent">
                {{ sent ? '✓ Message envoyé !' : sending ? 'Envoi en cours...' : 'Envoyer' }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Contact - ÉcoLanta 2026',
  meta: [
    { name: 'description', content: 'Contactez l’équipe ÉcoLanta pour toute question concernant la soirée du 30 juin 2026.' },
  ],
  link: [{ rel: 'canonical', href: 'https://www.ecolanta.fr/contact' }]
})
const FORMSPREE_ID = 'mqevalve' 

const sent = ref(false)
const sending = ref(false)
const error = ref('')
const contactHero = ref(null)
const form = reactive({
  name: '',
  email: '',
  subject: 'info',
  message: '',
})

async function submitContact() {
  sending.value = true
  error.value = ''
  try {
    const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      }),
    })
    if (!res.ok) throw new Error()
    sent.value = true
  } catch {
    error.value = 'Une erreur est survenue. Veuillez réessayer.'
  } finally {
    sending.value = false
  }
}

onMounted(async () => {
  const { gsap } = await import('gsap')
  gsap.from(contactHero.value, { y: 40, opacity: 0, duration: 0.8, delay: 0.2 })
})
</script>

<style scoped>
.contact-hero {
  position: relative;
  min-height: 40vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.contact-hero-bg {
  position: absolute;
  inset: 0;
  background: var(--green-dark);
}
.contact-hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 8rem 2rem 4rem;
}
.contact-hero-content h1 {
  font-size: clamp(2.5rem, 5vw, 4rem);
  color: var(--white);
  margin-bottom: 0.8rem;
}
.contact-hero-content p {
  color: rgba(255,255,255,0.7);
  font-size: 1.1rem;
  max-width: 500px;
  margin: 0 auto;
}
.section-tag {
  display: inline-block;
  color: var(--gold);
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin-bottom: 1rem;
}
.text-gold { color: var(--gold); }

.contact-section {
  padding: 5rem 2rem;
}
.contact-inner {
  max-width: 1000px;
  margin: 0 auto;
}
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 3rem;
}
.contact-info {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.info-card {
  background: var(--gray-light);
  padding: 1.8rem;
  border-radius: 12px;
  border-left: 4px solid var(--gold);
}
.info-card h3 {
  color: var(--green-dark);
  font-size: 1.1rem;
  margin-bottom: 0.8rem;
}
.info-card p {
  color: #555;
  font-size: 0.9rem;
  line-height: 1.6;
}
.contact-form-wrap {
  background: var(--green-dark);
  padding: 2.5rem;
  border-radius: 16px;
}
.contact-form h3 {
  color: var(--gold);
  font-size: 1.3rem;
  margin-bottom: 1.5rem;
}
.form-group {
  margin-bottom: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.form-group label {
  color: rgba(255,255,255,0.7);
  font-size: 0.85rem;
  font-weight: 500;
}
.form-group input,
.form-group select,
.form-group textarea {
  padding: 0.8rem 1rem;
  border: 2px solid rgba(255,255,255,0.1);
  border-radius: 10px;
  background: rgba(255,255,255,0.05);
  color: var(--white);
  font-size: 1rem;
  font-family: 'Open Sans', 'Roboto', sans-serif;
  transition: border-color 0.3s;
}
.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--gold);
}
.form-group input::placeholder,
.form-group textarea::placeholder {
  color: rgba(255,255,255,0.3);
}
.form-group select option {
  background: var(--green-dark);
  color: var(--white);
}
.form-group textarea {
  resize: vertical;
}
.btn {
  display: inline-block;
  padding: 0.9rem 2.5rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  border: none;
  transition: all 0.3s;
  width: 100%;
}
.btn-primary {
  background: var(--pink);
  color: var(--white);
}
.btn-primary:hover:not(:disabled) {
  background: var(--pink-light);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(196, 30, 122, 0.3);
}
.btn:disabled {
  background: var(--green-mid);
  cursor: default;
}
.form-error {
  color: #ff6b6b;
  font-size: 0.85rem;
  margin-bottom: 0.5rem;
}

@media (max-width: 768px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}
</style>

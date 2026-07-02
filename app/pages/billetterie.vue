<template>
  <div class="billetterie">
    <section class="bill-hero">
      <div class="bill-hero-bg"></div>
      <div class="bill-hero-content" ref="billHero">
        <h1>Réservez votre <span class="text-gold">place</span></h1>
        <p>Soirée du 30 juin 2026 : Projection du film & Remise des prix</p>
        <span class="free-badge">Entrée gratuite</span>
      </div>
    </section>

    <section class="tickets-section">
      <div class="tickets-inner">
        <div class="ticket-info-bar">
          <div class="info-item">
            <span class="info-icon">📅</span>
            <div>
              <strong>30 Juin 2026</strong>
              <span>Date de l'événement</span>
            </div>
          </div>
          <div class="info-item">
            <span class="info-icon">🕕</span>
            <div>
              <strong>20h00 | 23h00</strong>
              <span>Horaires</span>
            </div>
          </div>

          <div class="info-item">
            <span class="info-icon">📌</span>
            <div>
              <strong>L'Auditorium, Bondy</strong>
              <span>Lieu de l'événement</span>
            </div>
          </div>
          <div class="info-item">
            <span class="info-icon">👗</span>
            <div>
              <strong>Chic & Élégant</strong>
              <span>Dress code</span>
            </div>
          </div>
        </div>

        <div class="includes-section" ref="includesSection">
          <h2>Ce qui vous attend</h2>
          <div class="includes-grid">
            <div v-for="item in includes" :key="item.title" class="include-card">
              <span class="include-icon">{{ item.icon }}</span>
              <h3>{{ item.title }}</h3>
              <p>{{ item.desc }}</p>
            </div>
          </div>
        </div>

        <div class="booking-area">
          <div v-if="!registrationOpen" class="booking-closed">
            <h2>Inscriptions fermées</h2>
            <p>Les inscriptions sont actuellement fermées. Aucune action n'est possible pour le moment.</p>
          </div>

          <div v-else class="booking-forms">
            <!-- ÉTAPE 1 : NOMBRE DE PERSONNES -->
            <div v-if="step === 'qty'" class="booking-form" ref="formSection">
              <h2>Inscription <span class="text-gold">gratuite</span></h2>
              <p class="form-desc">Les places sont limitées à 250 personnes. Inscrivez-vous pour garantir votre présence.</p>
              <form @submit.prevent="startRegistration">
                <div class="form-grid">
                  <div class="form-group">
                    <label>Nombre de personnes à inscrire *</label>
                    <select v-model="totalPersons">
                      <option v-for="n in 10" :key="n" :value="n">{{ n }} {{ n === 1 ? 'personne' : 'personnes' }}</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label>Comment avez-vous connu ÉcoLanta ?</label>
                    <select v-model="source">
                      <option value="">Sélectionner</option>
                      <option value="reseaux">Réseaux sociaux</option>
                      <option value="rue">Dans la rue</option>
                      <option value="amis">Des amis</option>
                      <option value="bouche">Bouche à oreille</option>
                      <option value="scouts">Scouts Musulmans de France</option>
                      <option value="soeurs">Association Sœurs des Cœurs</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>
                </div>
                <button type="submit" class="btn btn-primary btn-lg">
                  Continuer
                </button>
              </form>
            </div>

            <!-- ÉTAPE 2 : FORMULAIRE PAR PERSONNE -->
            <div v-if="step === 'person'" class="booking-form" ref="formSection">
              <h2>Inscription <span class="text-gold">gratuite</span></h2>
              <div class="progress-bar-container">
                <div class="progress-bar-fill" :style="{ width: ((currentPerson) / totalPersons * 100) + '%' }"></div>
              </div>
              <p class="form-desc">
                Personne {{ currentPerson + 1 }} sur {{ totalPersons }}
                <span v-if="totalPersons > 1"> — Remplissez les informations de chaque participant</span>
              </p>
              <form @submit.prevent="submitPerson">
                <div class="form-grid">
                  <div class="form-group">
                    <label>Prénom *</label>
                    <input v-model="personForm.firstName" type="text" required placeholder="Prénom" />
                  </div>
                  <div class="form-group">
                    <label>Nom *</label>
                    <input v-model="personForm.lastName" type="text" required placeholder="Nom" />
                  </div>
                  <div class="form-group">
                    <label>Email *</label>
                    <input v-model="personForm.email" type="email" required placeholder="email@exemple.com" />
                  </div>
                  <div class="form-group">
                    <label>Téléphone</label>
                    <input v-model="personForm.phone" type="tel" placeholder="06 XX XX XX XX" />
                  </div>
                </div>
                <p v-if="error" class="form-error">{{ error }}</p>
                <div class="form-actions">
                  <button type="button" class="btn btn-back" @click="goBack">Retour</button>
                  <button type="submit" class="btn btn-primary btn-lg" :disabled="sending">
                    {{ sending ? 'Envoi en cours...' : (currentPerson + 1 < totalPersons ? 'Suivant' : 'Confirmer l\'inscription') }}
                  </button>
                </div>
              </form>
            </div>

            <!-- ÉTAPE 3 : SUCCÈS -->
            <div v-if="step === 'done'" class="booking-success" ref="successRef">
              <div class="success-icon">✓</div>
              <h2>Inscription confirmée !</h2>
              <p>
                <strong>{{ totalPersons }} {{ totalPersons === 1 ? 'personne a' : 'personnes ont' }}</strong> bien été {{ totalPersons === 1 ? 'inscrite' : 'inscrites' }}.
              </p>
              <div v-if="registeredNames.length" class="registered-list">
                <p v-for="(name, i) in registeredNames" :key="i">{{ i + 1 }}. {{ name }}</p>
              </div>
              <p class="success-note">Rendez-vous le 30 juin 2026 !</p>
              <button class="btn btn-outline-light" @click="resetForm">Inscrire d'autres personnes</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Billetterie - ÉcoLanta 2026',
  meta: [
    { name: 'description', content: 'Réservez votre place pour la projection du film ÉcoLanta le 30 juin 2026. Places limitées.' },
  ],
  link: [{ rel: 'canonical', href: 'https://www.ecolanta.fr/billetterie' }]
})
const includes = [
  { icon: '🎬', title: 'Projection exclusive', desc: 'Film documentaire retraçant la finale immersive de 4 jours.' },
  { icon: '🏆', title: 'Remise des prix', desc: 'Annonce du grand vainqueur qui repartira avec 1 000 €.' },
  { icon: '📸', title: 'Photocall', desc: 'Session photos et interviews des lauréats.' },
]

const FORMSPREE_ID = 'mykqzpqw'

const registrationOpen = ref(false)

const step = ref('qty')
const sending = ref(false)
const error = ref('')
const formSection = ref(null)
const successRef = ref(null)
const billHero = ref(null)
const includesSection = ref(null)

const totalPersons = ref(1)
const source = ref('')
const currentPerson = ref(0)
const registeredNames = ref([])

const personForm = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
})

function startRegistration() {
  currentPerson.value = 0
  registeredNames.value = []
  step.value = 'person'
  nextTick(() => {
    formSection.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  })
}

function goBack() {
  if (currentPerson.value === 0) {
    step.value = 'qty'
  } else {
    currentPerson.value--
    personForm.firstName = ''
    personForm.lastName = ''
    personForm.email = ''
    personForm.phone = ''
  }
  nextTick(() => {
    formSection.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  })
}

async function submitPerson() {
  sending.value = true
  error.value = ''
  try {
    const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prénom: personForm.firstName,
        nom: personForm.lastName,
        email: personForm.email,
        téléphone: personForm.phone,
        personne: `${currentPerson.value + 1} sur ${totalPersons.value}`,
        source: source.value,
      }),
    })
    if (!res.ok) throw new Error()

    registeredNames.value.push(`${personForm.firstName} ${personForm.lastName}`)

    if (currentPerson.value + 1 < totalPersons.value) {
      currentPerson.value++
      personForm.firstName = ''
      personForm.lastName = ''
      personForm.email = ''
      personForm.phone = ''
      nextTick(() => {
        formSection.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      })
    } else {
      step.value = 'done'
      nextTick(() => {
        successRef.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      })
    }
  } catch {
    error.value = 'Une erreur est survenue. Veuillez réessayer.'
  } finally {
    sending.value = false
  }
}

function resetForm() {
  totalPersons.value = 1
  source.value = ''
  currentPerson.value = 0
  registeredNames.value = []
  personForm.firstName = ''
  personForm.lastName = ''
  personForm.email = ''
  personForm.phone = ''
  step.value = 'qty'
  nextTick(() => {
    formSection.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  })
}

onMounted(async () => {
  const { gsap } = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')
  gsap.registerPlugin(ScrollTrigger)

  gsap.from(billHero.value, { y: 40, opacity: 0, duration: 0.8, delay: 0.2 })

  gsap.utils.toArray('.include-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: { trigger: card, start: 'top 85%' },
      y: 40, opacity: 0, duration: 0.6, delay: i * 0.12,
    })
  })

  gsap.from(formSection.value, {
    scrollTrigger: { trigger: formSection.value, start: 'top 80%' },
    y: 40, opacity: 0, duration: 0.8,
  })
})
</script>

<style scoped>
.bill-hero {
  position: relative;
  min-height: 45vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.bill-hero-bg {
  position: absolute;
  inset: 0;
  background: var(--green-dark);
}
.bill-hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 8rem 2rem 4rem;
}
.bill-hero-content h1 {
  font-size: clamp(2.5rem, 5vw, 4rem);
  color: var(--white);
  margin-bottom: 0.8rem;
  font-weight: 700;
}
.bill-hero-content p {
  color: rgba(255,255,255,0.7);
  font-size: 1.1rem;
  margin-bottom: 1.5rem;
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
.free-badge {
  display: inline-block;
  background: var(--green-mid);
  color: var(--white);
  padding: 0.5rem 1.8rem;
  border-radius: 50px;
  font-weight: 700;
  font-size: 1rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.tickets-section {
  padding: 4rem 2rem 6rem;
}
.tickets-inner {
  max-width: 900px;
  margin: 0 auto;
}

.ticket-info-bar {
  display: flex;
  justify-content: center;
  gap: 2.5rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}
.info-item {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}
.info-icon {
  font-size: 1.5rem;
}
.info-item div {
  display: flex;
  flex-direction: column;
}
.info-item strong {
  color: var(--green-dark);
  font-weight: 700;
}
.info-item span {
  font-size: 0.8rem;
  color: #999;
}

.includes-section {
  margin-bottom: 3rem;
}
.includes-section h2 {
  font-size: 1.8rem;
  color: var(--green-dark);
  margin-bottom: 1.5rem;
  font-weight: 700;
}
.includes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.2rem;
}
.include-card {
  background: var(--gray-light);
  padding: 1.5rem;
  border-radius: 12px;
  border-left: 3px solid var(--gold);
  transition: transform 0.3s;
}
.include-card:hover {
  transform: translateY(-3px);
}
.include-icon {
  font-size: 1.8rem;
  display: block;
  margin-bottom: 0.6rem;
}
.include-card h3 {
  font-size: 1rem;
  color: var(--green-dark);
  margin-bottom: 0.3rem;
  font-weight: 700;
}
.include-card p {
  color: #666;
  font-size: 0.85rem;
  line-height: 1.5;
}

.booking-form {
  background: var(--gray-light);
  padding: 3rem;
  border-radius: 16px;
}

.booking-closed {
  background: #f5f5f6;
  padding: 3rem;
  border-radius: 12px;
  text-align: center;
  color: #444;
}
.booking-form h2 {
  font-size: 1.8rem;
  color: var(--green-dark);
  margin-bottom: 0.5rem;
  font-weight: 700;
}
.form-desc {
  color: #666;
  margin-bottom: 2rem;
  font-size: 0.95rem;
}
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.form-group label {
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--green-dark);
}
.form-group input,
.form-group select {
  padding: 0.8rem 1rem;
  border: 2px solid #ddd;
  border-radius: 10px;
  font-size: 1rem;
  font-family: 'Open Sans', 'Roboto', sans-serif;
  transition: border-color 0.3s;
}
.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: var(--gold);
}

.btn {
  display: inline-block;
  padding: 0.9rem 2rem;
  border-radius: 50px;
  font-weight: 700;
  font-size: 1rem;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  cursor: pointer;
  border: none;
}
.btn-primary {
  background: var(--pink);
  color: var(--white);
}
.btn-primary:hover {
  background: var(--pink-light);
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(196, 30, 122, 0.3);
}
.btn-lg {
  padding: 1.1rem 3rem;
  font-size: 1.1rem;
}
.btn-outline-light {
  background: transparent;
  border: 2px solid rgba(255,255,255,0.3);
  color: var(--white);
  margin-top: 1.5rem;
}
.btn-outline-light:hover {
  border-color: var(--gold);
  color: var(--gold);
}

.booking-success {
  text-align: center;
  padding: 4rem 2rem;
  background: var(--green-dark);
  border-radius: 16px;
  color: var(--white);
}
.success-icon {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: var(--green-mid);
  color: var(--white);
  font-size: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
}
.booking-success h2 {
  color: var(--gold);
  margin-bottom: 1rem;
  font-weight: 700;
}
.booking-success p {
  color: rgba(255,255,255,0.8);
  line-height: 1.7;
  max-width: 500px;
  margin: 0 auto;
}
.success-note {
  margin-top: 1rem !important;
  color: var(--gold) !important;
  font-weight: 700;
}

.form-error {
  color: #ff6b6b;
  font-size: 0.85rem;
  margin-bottom: 0.5rem;
}
.btn:disabled {
  opacity: 0.6;
  cursor: default;
}

.progress-bar-container {
  width: 100%;
  height: 6px;
  background: #ddd;
  border-radius: 3px;
  margin-bottom: 1.5rem;
  overflow: hidden;
}
.progress-bar-fill {
  height: 100%;
  background: var(--gold);
  border-radius: 3px;
  transition: width 0.4s ease;
}

.form-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
.btn-back {
  background: transparent;
  border: 2px solid #ccc;
  color: #666;
}
.btn-back:hover {
  border-color: var(--green-dark);
  color: var(--green-dark);
}

.registered-list {
  background: rgba(255,255,255,0.1);
  border-radius: 10px;
  padding: 1rem 1.5rem;
  margin: 1rem auto;
  max-width: 350px;
  text-align: left;
}
.registered-list p {
  margin: 0.3rem 0;
  color: rgba(255,255,255,0.9) !important;
  font-size: 0.95rem;
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  .booking-form {
    padding: 2rem 1.5rem;
  }
}
</style>

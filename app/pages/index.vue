<template>
  <div class="home">
    <!-- HERO -->
    <section class="hero">
      <div class="hero-bg">
        <video ref="heroVideo" :class="{ 'is-loaded': videoLoaded }" class="hero-video" @canplay="onVideoCanPlay" autoplay muted loop playsinline>
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div :class="['hero-overlay', { 'is-loaded': videoLoaded }]" ></div>
        <div v-if="!videoLoaded" class="hero-video-loader" aria-hidden="true">
          <div class="spinner" role="img" aria-label="Chargement de la vidéo"></div>
        </div>
        <ClientOnly>
          <div class="hero-particles">
            <span v-for="i in 20" :key="i" class="particle" :style="particleStyle(i)"></span>
          </div>
        </ClientOnly>
        <div class="hero-gradient"></div>
      </div>
      <div class="hero-content" ref="heroContent">
        <h2>
          <span class="line" ref="line1">L'aventure</span>
          <span class="line accent" ref="line2">ÉcoLanta vous attend</span>
          <span class="line" ref="line3">ce Mardi 30 Juin.</span>
        </h2>
        <p class="hero-sub" ref="heroSub">Projection exclusive du film documentaire & cérémonie de remise des prix. Vivez l'aboutissement de 6 mois d'engagement écologique.</p>
        <div class="hero-actions" ref="heroActions">
          <button class="btn btn-primary" aria-disabled="true" disabled>Réserver ma place</button>
          <NuxtLink to="/a-propos" class="btn btn-outline">Découvrir le projet</NuxtLink>
        </div>
      </div>
    </section>

    <!-- CHIFFRES -->
    <section class="stats" ref="statsSection">
      <div class="stats-grid">
        <div v-for="stat in stats" :key="stat.label" class="stat-card">
          <span class="stat-number">{{ stat.number }}</span>
          <span class="stat-label">{{ stat.label }}</span>
        </div>
      </div>
    </section>

    <!-- CONCEPT -->
    <section class="concept" ref="conceptSection">
      <div class="concept-inner">
        <div class="concept-text">
          <h2>Bien plus qu'un<br /><span class="text-gold">simple projet écologique</span></h2>
          <p>ÉcoLanta est une véritable aventure humaine qui permet à des jeunes de 18 à 25 ans de devenir acteurs du changement. Pendant 6 mois, ils ont relevé des défis écologiques et solidaires avant une finale immersive de 4 jours.</p>
          <p>Le tout capturé par un vidéaste professionnel dans un film documentaire exclusif que vous pourrez découvrir lors de la soirée du 30 juin.</p>
        </div>
      </div>
    </section>

    <!-- PROGRAMME TIMELINE -->
    <section class="timeline-section" ref="timelineSection">
      <div class="timeline-inner">
        <h2>Programme<br /><span class="text-gold">de la soirée</span></h2>
        <div class="timeline">
          <div v-for="(event, i) in events" :key="i" class="timeline-item" :class="{ right: i % 2 !== 0 }">
            <div class="timeline-time">{{ event.time }}</div>
            <div class="timeline-dot"></div>
            <div class="timeline-card">
              <h3>{{ event.title }}</h3>
              <p>{{ event.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section" ref="ctaSection">
      <div class="cta-inner">
        <h2>Prêt à visionner<br /><span class="text-pink">l'aventure</span> ?</h2>
        <p>250 places disponibles, attention ça part vite ...</p>
        <button class="btn btn-primary btn-lg" aria-disabled="true" disabled>Réserver maintenant</button>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Accueil - ÉcoLanta 2026',
  meta: [
    { name: 'description', content: 'ÉcoLanta 2026 — Projection du film documentaire et soirée de remise des prix. Réservez votre place.' },
  ],
  link: [{ rel: 'canonical', href: 'https://www.ecolanta.fr/' }]
})
const stats = [
  { number: '6', label: 'mois de projet' },
  { number: '4', label: 'jours de finale' },
  { number: '+200', label: 'invités attendus' },
  { number: '1', label: 'film inoubliable' },
]

const events = [
  { time: '19h00', title: 'Accueil des invités et Ouverture officielle', desc: 'Prises de parole institutionnelles et présentation du projet ÉcoLanta.' },
  { time: '20h00', title: 'Projection du film', desc: 'Diffusion exclusive du documentaire retraçant la finale immersive de 4 jours.' },
  { time: '21h00', title: 'Remise des prix', desc: 'Annonce du grand vainqueur et remise du trophée éco-conçu.' },
  { time: '22h00', title: 'Temps convivial', desc: 'Photocall, interviews des lauréats et collation dinatoire.' },
  { time: '23h00', title: 'Clôture', desc: 'Fin de la soirée et départ des invités.' },
]

function particleStyle(i) {
  const size = 2 + Math.random() * 4
  return {
    width: size + 'px',
    height: size + 'px',
    left: Math.random() * 100 + '%',
    top: Math.random() * 100 + '%',
    animationDelay: Math.random() * 6 + 's',
    animationDuration: 4 + Math.random() * 6 + 's',
  }
}

const heroContent = ref(null)
const line1 = ref(null)
const line2 = ref(null)
const line3 = ref(null)
const heroSub = ref(null)
const heroActions = ref(null)
const heroScroll = ref(null)
const statsSection = ref(null)
const conceptSection = ref(null)
const timelineSection = ref(null)
const ctaSection = ref(null)
const heroVideo = ref(null)
const videoLoaded = ref(false)

function onVideoCanPlay() {
  videoLoaded.value = true
}

onMounted(async () => {
  const { gsap } = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')
  gsap.registerPlugin(ScrollTrigger)

  const tl = gsap.timeline({ delay: 0.3 })
  tl.from(line1.value, { y: 60, opacity: 0, duration: 0.8, ease: 'power3.out' })
    .from(line2.value, { y: 60, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
    .from(line3.value, { y: 60, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
    .from(heroSub.value, { y: 30, opacity: 0, duration: 0.6 }, '-=0.3')
    .from(heroActions.value, { y: 30, opacity: 0, duration: 0.6 }, '-=0.3')
    .from(heroScroll.value, { opacity: 0, duration: 0.6 }, '-=0.2')

  gsap.utils.toArray('.stat-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: { trigger: card, start: 'top 85%' },
      y: 40, opacity: 0, duration: 0.6, delay: i * 0.1,
    })
  })

  gsap.from('.concept-text', {
    scrollTrigger: { trigger: conceptSection.value, start: 'top 70%' },
    x: -60, opacity: 0, duration: 0.8,
  })

  gsap.utils.toArray('.pillar-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: { trigger: card, start: 'top 85%' },
      y: 50, opacity: 0, duration: 0.6, delay: i * 0.12,
    })
  })

  gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    gsap.from(item, {
      scrollTrigger: { trigger: item, start: 'top 85%' },
      x: i % 2 === 0 ? -50 : 50, opacity: 0, duration: 0.7,
    })
  })

  gsap.from('.cta-inner', {
    scrollTrigger: { trigger: ctaSection.value, start: 'top 75%' },
    scale: 0.9, opacity: 0, duration: 0.8,
  })
})
</script>

<style scoped>
/* HERO */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.hero-bg {
  position: absolute;
  inset: 0;
  background: var(--green-dark);
}
.hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
  opacity: 0;
  transition: opacity 0.9s cubic-bezier(0.2,0.9,0.2,1);
}
.hero-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.6);
  z-index: 1;
  opacity: 0;
  transition: opacity 0.9s cubic-bezier(0.2,0.9,0.2,1);
}
.hero-video.is-loaded,
.hero-overlay.is-loaded {
  opacity: 1;
}

.hero-video-loader {
  position: absolute;
  inset: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.spinner {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: 5px solid rgba(255,255,255,0.12);
  border-top-color: var(--gold);
  animation: spin 1s linear infinite;
  box-shadow: 0 6px 18px rgba(0,0,0,0.35);
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
.hero-gradient {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 20% 50%, rgba(45, 140, 60, 0.15) 0%, transparent 60%),
    radial-gradient(ellipse at 80% 30%, rgba(196, 30, 122, 0.08) 0%, transparent 50%),
    radial-gradient(ellipse at 50% 100%, rgba(212, 168, 67, 0.1) 0%, transparent 40%);
}
.hero-particles {
  position: absolute;
  inset: 0;
}
.particle {
  position: absolute;
  background: var(--gold);
  border-radius: 50%;
  opacity: 0;
  animation: float-particle linear infinite;
}
@keyframes float-particle {
  0% { opacity: 0; transform: translateY(0) scale(0); }
  20% { opacity: 0.6; }
  80% { opacity: 0.3; }
  100% { opacity: 0; transform: translateY(-200px) scale(1); }
}
.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 2rem;
  max-width: 800px;
}
.hero-badge {
  display: inline-block;
  background: rgba(212, 168, 67, 0.15);
  border: 1px solid var(--gold);
  color: var(--gold);
  padding: 0.4rem 1.2rem;
  border-radius: 30px;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.15em;
  margin-bottom: 2rem;
}
.hero h2 {
  font-size: clamp(2.5rem, 6vw, 5rem);
  color: var(--white);
  line-height: 1.1;
  margin-bottom: 1.5rem;
}
.hero h2 .line {
  display: block;
}
.hero h2 .accent {
  color: var(--gold);
  font-size: clamp(3rem, 8vw, 6.5rem);
  font-weight: 900;
}
.hero-sub {
  color: rgba(255,255,255,0.7);
  font-size: 1.1rem;
  line-height: 1.7;
  max-width: 600px;
  margin: 0 auto 2.5rem;
}
.hero-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}
.hero-scroll {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
}
.hero-scroll span {
  display: block;
  width: 24px;
  height: 40px;
  border: 2px solid rgba(255,255,255,0.3);
  border-radius: 14px;
  position: relative;
}
.hero-scroll span::after {
  content: '';
  position: absolute;
  top: 6px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 8px;
  background: var(--gold);
  border-radius: 2px;
  animation: scroll-dot 1.5s ease-in-out infinite;
}
@keyframes scroll-dot {
  0%, 100% { transform: translateX(-50%) translateY(0); opacity: 1; }
  50% { transform: translateX(-50%) translateY(12px); opacity: 0.3; }
}

/* BUTTONS */
.btn {
  display: inline-block;
  padding: 0.9rem 2rem;
  border-radius: 50px;
  font-weight: 600;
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
.btn-outline {
  border: 2px solid rgba(255,255,255,0.3);
  color: var(--white);
  background: transparent;
}
.btn-outline:hover {
  border-color: var(--gold);
  color: var(--gold);
}
.btn-lg {
  padding: 1.1rem 3rem;
  font-size: 1.15rem;
}

/* STATS */
.stats {
  background: var(--white);
  padding: 5rem 2rem;
}
.stats-grid {
  max-width: 1000px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}
.stat-card {
  text-align: center;
  padding: 2rem 1rem;
  border-radius: 16px;
  background: var(--green-dark);
  color: var(--white);
}
.stat-number {
  display: block;
  font-family: 'Google Sans', 'Open Sans', sans-serif; font-weight: 700;
  font-size: 3.5rem;
  color: var(--gold);
  line-height: 1;
  margin-bottom: 0.3rem;
}
.stat-label {
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  opacity: 0.7;
}

/* SECTIONS COMMON */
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
.text-pink { color: var(--pink); }

/* CONCEPT */
.concept {
  padding: 6rem 2rem;
  background: var(--gray-light);
}
.concept-inner {
  max-width: 1200px;
  margin: 0 auto;
}
.concept-text {
  max-width: 700px;
  margin-bottom: 3rem;
}
.concept-text h2 {
  font-size: clamp(2rem, 4vw, 3rem);
  color: var(--green-dark);
  margin-bottom: 1.5rem;
  line-height: 1.2;
}
.concept-text p {
  color: #555;
  line-height: 1.8;
  margin-bottom: 1rem;
  font-size: 1.05rem;
}
.concept-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}
.pillar-card {
  background: var(--white);
  padding: 2rem;
  border-radius: 16px;
  border-left: 4px solid var(--gold);
  transition: transform 0.3s, box-shadow 0.3s;
}
.pillar-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0,0,0,0.08);
}
.pillar-icon {
  font-size: 2rem;
  margin-bottom: 0.8rem;
  display: block;
}
.pillar-card h3 {
  color: var(--green-dark);
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
}
.pillar-card p {
  color: #666;
  font-size: 0.9rem;
  line-height: 1.6;
}

/* TIMELINE */
.timeline-section {
  padding: 6rem 2rem;
  background: var(--green-dark);
  color: var(--white);
}
.timeline-inner {
  max-width: 900px;
  margin: 0 auto;
}
.timeline-inner h2 {
  font-size: clamp(2rem, 4vw, 3rem);
  margin-bottom: 3rem;
  line-height: 1.2;
}
.timeline {
  position: relative;
  padding-left: 60px;
}
.timeline::before {
  content: '';
  position: absolute;
  left: 20px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(to bottom, var(--gold), var(--pink));
}
.timeline-item {
  position: relative;
  margin-bottom: 2.5rem;
}
.timeline-dot {
  position: absolute;
  left: -48px;
  top: 8px;
  width: 14px;
  height: 14px;
  background: var(--gold);
  border-radius: 50%;
  border: 3px solid var(--green-dark);
}
.timeline-time {
  font-family: 'Google Sans', 'Open Sans', sans-serif; font-weight: 700;
  font-size: 1.6rem;
  color: var(--gold);
  margin-bottom: 0.3rem;
}
.timeline-card {
  background: rgba(255,255,255,0.05);
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.08);
}
.timeline-card h3 {
  font-size: 1.15rem;
  margin-bottom: 0.4rem;
  color: var(--white);
}
.timeline-card p {
  color: rgba(255,255,255,0.6);
  font-size: 0.9rem;
  line-height: 1.6;
}

/* CTA */
.cta-section {
  padding: 6rem 2rem;
  background: var(--gray-light);
  text-align: center;
}
.cta-inner {
  max-width: 600px;
  margin: 0 auto;
}
.cta-inner h2 {
  font-size: clamp(2rem, 5vw, 3.5rem);
  color: var(--green-dark);
  line-height: 1.2;
  margin-bottom: 1rem;
}
.cta-inner p {
  color: #666;
  font-size: 1.1rem;
  margin-bottom: 2rem;
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 480px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>

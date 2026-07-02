<template>
  <div class="about">
    <section class="about-hero">
      <div class="about-hero-bg"></div>
      <div class="about-hero-content" ref="aboutHeroContent">
        <h1>L'histoire d'<span class="text-gold">ÉcoLanta</span></h1>
        <p>Un projet éducatif, écologique et citoyen porté par les Scouts Musulmans de France et l'association Sœurs des Cœurs.</p>
      </div>
    </section>

    <section class="about-story">
      <div class="about-inner">
        <div class="story-block" ref="storyBlock">
          <h2>Le projet</h2>
          <p>ÉcoLanta est bien plus qu'un simple projet écologique. C'est une véritable aventure humaine destinée aux jeunes de <strong>18 à 25 ans</strong>, conçue pour éveiller et sensibiliser aux grands enjeux environnementaux, à la solidarité active, au vivre-ensemble et à l'engagement citoyen.</p>
          <p>Pendant <strong>6 mois</strong>, les participants ont mené des actions concrètes sur le terrain : podcasts thématiques, micro-trottoirs, ramassages de déchets, actions solidaires, ateliers de sensibilisation et temps de réflexion collective.</p>
        </div>

        <div class="actions-grid" ref="actionsGrid">
          <div v-for="action in actions" :key="action.title" class="action-card">
            <span class="action-icon">{{ action.icon }}</span>
            <h3>{{ action.title }}</h3>
            <p>{{ action.desc }}</p>
          </div>
        </div>

        <div class="story-block finale-block" ref="finaleBlock">
          <div class="finale-accent"></div>
          <h2>La finale</h2>
          <p>Le projet s'est conclu par une <strong>finale immersive de 4 jours</strong>, profondément inspirée de l'esprit de dépassement et de cohésion de Koh-Lanta. Des épreuves physiques, des moments forts, une aventure humaine extraordinaire entièrement capturée par un vidéaste professionnel.</p>
          <p>Le résultat : un <strong>film documentaire captivant</strong> qui sera projeté en exclusivité lors de la soirée du 30 juin 2026, où le grand vainqueur sera révélé et repartira avec <strong>1 000 €</strong>.</p>
        </div>

        <div class="partners" ref="partnersBlock">
          <h2>Nos partenaires</h2>
          <div class="partners-grid">
            <div class="partner-card">
              <h3>Scouts Musulmans de France</h3>
              <p>Mouvement d'éducation populaire, citoyen et éco-responsable.</p>
            </div>
            <div class="partner-card">
              <h3>Association Sœurs des Cœurs</h3>
              <p>Association partenaire engagée dans l'action solidaire et citoyenne.</p>
            </div>
          </div>
        </div>

        <div class="team-block">
          <h2>Direction du projet</h2>
          <div class="team-card">
            <div class="team-info">
              <h3>Boye Maryam Camara</h3>
              <p>Responsable générale du projet ÉcoLanta</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'À propos - ÉcoLanta 2026',
  meta: [
    { name: 'description', content: "Découvrez l'histoire d'ÉcoLanta, son équipe et ses partenaires." },
  ],
  link: [{ rel: 'canonical', href: 'https://www.ecolanta.fr/a-propos' }]
})
const actions = [
  { icon: '🎙️', title: 'Podcasts', desc: 'Création et enregistrement de podcasts thématiques sur l\'écologie.' },
  { icon: '📹', title: 'Micro-trottoirs', desc: 'Interroger le grand public sur les enjeux environnementaux.' },
  { icon: '🗑️', title: 'Ramassage de déchets', desc: 'Opérations citoyennes de nettoyage sur le terrain.' },
  { icon: '💛', title: 'Actions solidaires', desc: 'Déploiement d\'actions solidaires de proximité.' },
  { icon: '🌱', title: 'Ateliers éco', desc: 'Animation d\'ateliers de sensibilisation éco-responsables.' },
  { icon: '💬', title: 'Échanges & débats', desc: 'Temps forts dédiés à l\'échange et la réflexion collective.' },
]

const aboutHeroContent = ref(null)
const storyBlock = ref(null)
const actionsGrid = ref(null)
const finaleBlock = ref(null)
const partnersBlock = ref(null)

onMounted(async () => {
  const { gsap } = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')
  gsap.registerPlugin(ScrollTrigger)

  gsap.from(aboutHeroContent.value, { y: 50, opacity: 0, duration: 1, delay: 0.2 })

  gsap.from(storyBlock.value, {
    scrollTrigger: { trigger: storyBlock.value, start: 'top 80%' },
    y: 40, opacity: 0, duration: 0.8,
  })

  gsap.utils.toArray('.action-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: { trigger: card, start: 'top 85%' },
      y: 30, opacity: 0, duration: 0.5, delay: i * 0.08,
    })
  })

  gsap.from(finaleBlock.value, {
    scrollTrigger: { trigger: finaleBlock.value, start: 'top 75%' },
    x: -40, opacity: 0, duration: 0.8,
  })

  gsap.from(partnersBlock.value, {
    scrollTrigger: { trigger: partnersBlock.value, start: 'top 80%' },
    y: 40, opacity: 0, duration: 0.8,
  })
})
</script>

<style scoped>
.about-hero {
  position: relative;
  min-height: 50vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.about-hero-bg {
  position: absolute;
  inset: 0;
  background: var(--green-dark);
}
.about-hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 8rem 2rem 4rem;
  max-width: 700px;
}
.about-hero-content h1 {
  font-size: clamp(2.5rem, 5vw, 4rem);
  color: var(--white);
  margin-bottom: 1rem;
}
.about-hero-content p {
  color: rgba(255,255,255,0.7);
  font-size: 1.1rem;
  line-height: 1.7;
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

.about-story {
  padding: 5rem 2rem;
}
.about-inner {
  max-width: 900px;
  margin: 0 auto;
}
.story-block {
  margin-bottom: 4rem;
}
.story-block h2 {
  font-size: 2rem;
  color: var(--green-dark);
  margin-bottom: 1.5rem;
}
.story-block p {
  color: #555;
  line-height: 1.8;
  font-size: 1.05rem;
  margin-bottom: 1rem;
}
.finale-block {
  position: relative;
  padding-left: 2rem;
}
.finale-accent {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: linear-gradient(to bottom, var(--gold), var(--pink));
  border-radius: 2px;
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 4rem;
}
.action-card {
  background: var(--gray-light);
  padding: 1.8rem;
  border-radius: 12px;
  transition: transform 0.3s;
}
.action-card:hover {
  transform: translateY(-3px);
}
.action-icon {
  font-size: 2rem;
  display: block;
  margin-bottom: 0.8rem;
}
.action-card h3 {
  font-size: 1.1rem;
  color: var(--green-dark);
  margin-bottom: 0.4rem;
}
.action-card p {
  color: #666;
  font-size: 0.9rem;
  line-height: 1.6;
}

.partners {
  margin: 4rem 0;
}
.partners h2 {
  font-size: 2rem;
  color: var(--green-dark);
  margin-bottom: 1.5rem;
}
.partners-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}
.partner-card {
  background: var(--green-dark);
  color: var(--white);
  padding: 2rem;
  border-radius: 12px;
}
.partner-card h3 {
  color: var(--gold);
  margin-bottom: 0.5rem;
}
.partner-card p {
  color: rgba(255,255,255,0.7);
  font-size: 0.9rem;
}

.team-block {
  margin-top: 4rem;
}
.team-block h2 {
  font-size: 2rem;
  color: var(--green-dark);
  margin-bottom: 1.5rem;
}
.team-card {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  background: var(--gray-light);
  padding: 2rem;
  border-radius: 12px;
  border-left: 4px solid var(--gold);
}
.team-info h3 {
  font-size: 1.3rem;
  color: var(--green-dark);
}
.team-info p {
  color: #666;
}

@media (max-width: 600px) {
  .partners-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<template>
  <nav :class="['navbar', { scrolled, 'menu-open': menuOpen }]">
    <div class="navbar-inner">
      <NuxtLink to="/" class="logo">
        <img src="/logo.png" alt="ÉcoLanta" loading="lazy" />
      </NuxtLink>
      <div :class="['nav-links', { open: menuOpen }]">
        <NuxtLink to="/" @click="menuOpen = false">Accueil</NuxtLink>
        <NuxtLink to="/a-propos" @click="menuOpen = false">À propos</NuxtLink>
        <NuxtLink to="/billetterie" @click="menuOpen = false" class="cta-link">Billetterie</NuxtLink>
        <NuxtLink to="/contact" @click="menuOpen = false">Contact</NuxtLink>
      </div>
      <button class="burger" @click="menuOpen = !menuOpen" :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'">
        <span :class="{ open: menuOpen }"></span>
      </button>
    </div>
  </nav>
</template>

<script setup>
const menuOpen = ref(false)
const scrolled = ref(false)

const updateScrolled = () => {
  scrolled.value = window.scrollY > 50
}

if (import.meta.client) {
  window.addEventListener('scroll', updateScrolled)

  watch(menuOpen, (isOpen) => {
    document.body.classList.toggle('menu-open', isOpen)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', updateScrolled)
    document.body.classList.remove('menu-open')
  })
}
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 1rem 2rem;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.navbar.scrolled {
  background: rgba(26, 58, 42, 0.95);
  backdrop-filter: blur(20px);
  padding: 0.6rem 2rem;
  box-shadow: 0 4px 30px rgba(0,0,0,0.3);
}
.navbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.logo img {
  height: 50px;
  transition: height 0.3s;
}
.scrolled .logo img {
  height: 40px;
}
.nav-links {
  display: flex;
  gap: 2rem;
  align-items: center;
}
.nav-links a {
  color: var(--white);
  font-weight: 500;
  font-size: 0.95rem;
  letter-spacing: 0.02em;
  position: relative;
  padding: 0.3rem 0;
  transition: color 0.3s;
}
.nav-links a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--gold);
  transition: width 0.3s;
}
.nav-links a:hover::after,
.nav-links a.router-link-active::after {
  width: 100%;
}
.cta-link {
  background: var(--pink);
  padding: 0.5rem 1.4rem !important;
  border-radius: 30px;
  font-weight: 600 !important;
  transition: transform 0.3s, background 0.3s !important;
}
.cta-link::after {
  display: none !important;
}
.cta-link:hover {
  background: var(--pink-light);
  transform: scale(1.05);
}
.burger {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  width: 30px;
  height: 24px;
  position: relative;
  z-index: 1002;
}
.burger span,
.burger span::before,
.burger span::after {
  display: block;
  width: 100%;
  height: 2px;
  background: var(--white);
  position: absolute;
  transition: all 0.3s;
}
.burger span { top: 50%; }
.burger span::before { content: ''; top: -8px; }
.burger span::after { content: ''; top: 8px; }
.burger span.open { background: transparent; }
.burger span.open::before { transform: rotate(45deg); top: 0; }
.burger span.open::after { transform: rotate(-45deg); top: 0; }

@media (max-width: 768px) {
  .burger { display: block; }
  :global(body.menu-open) {
    overflow: hidden;
  }
  .nav-links {
    position: fixed;
    inset: 0;
    z-index: 1001;
    height: 100vh;
    height: 100dvh;
    padding: 6rem 2rem 2rem;
    background: rgba(26, 58, 42, 0.98);
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 2.5rem;
    overflow-y: auto;
    overscroll-behavior: contain;
    transform: translateX(100%);
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .nav-links.open {
    transform: translateX(0);
  }
  .nav-links a {
    font-size: 1.5rem;
  }
}
</style>

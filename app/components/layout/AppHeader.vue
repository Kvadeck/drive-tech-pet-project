<script setup lang="ts">
interface NavLink {
  label: string
  to: string
}

const navLinks: NavLink[] = [
  { label: 'Home', to: '/' },
  { label: 'News', to: '/news' },
  { label: 'Podcasts', to: '/podcasts' },
  { label: 'Resources', to: '/resources' },
]
</script>

<template>
  <header>
    <div>LOGO COMPONENT</div>
    <nav>
      <ul>
        <li>Home</li>
        <li>News</li>
        <li>Podcasts</li>
        <li>Resources</li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>

</style>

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
  <header class="page gutter flex items-center justify-between py-(--space-m) bg-dark-10">

    <LayoutAppLogo />

    <nav class="hidden laptop:block">
      <ul class="flex items-center laptop:gap-(--space-m) desktop:gap-(--space-xl)">
        <li
          v-for="link in navLinks"
          :key="link.to"
        >
          <UiNavLink
            :to="link.to"
            :label="link.label"
          />
        </li>
      </ul>
    </nav>
  </header>
</template>

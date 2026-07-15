<!--TODO: Размеры прыгают по изменению окна, а должно быть плавно с учётом Utopia -->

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
  <header class="bg-dark-10">
    <div class="u-container u-grid py-(--space-s-m)">
      <div class="flex items-center justify-between">
        <LayoutAppLogo />

        <nav class="hidden laptop:block">
          <ul class="flex items-center laptop:gap-(--space-m) desktop:gap-(--space-l)">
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

        <div class="hidden laptop:block">
          <UiBaseButton to="/contacts">
            Contact Us
          </UiBaseButton>
        </div>
      </div>
    </div>
  </header>
</template>

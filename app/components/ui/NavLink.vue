<script setup lang="ts">
interface Props {
  label: string
  to: string
}

defineProps<Props>()
</script>

<template>
  <NuxtLink
    :to="to"
    exact-active-class="bg-dark-08 border border-dark-20 text-white! font-medium!"
    class="rounded-md px-4.5 py-2.5 text-sm/[1.5] font-normal text-grey-50 transition-colors hover:text-white"
  >
    {{ label }}
  </NuxtLink>
</template>

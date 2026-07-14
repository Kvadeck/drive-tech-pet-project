<script lang="ts" setup>
interface IProps {
  disabled?: boolean
  to?: string
}

const {
  disabled = false,
  to = '',
} = defineProps<IProps>()

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const buttonClasses = [
  'inline-flex items-center justify-center',
  'rounded-md text-sm/normal desktop:text-lg/normal font-medium',
  'px-3.5 py-2.5 desktop:px-5 desktop:py-3.5',
  'bg-yellow-55 text-black',
  'transition-colors',
  'hover:bg-yellow-60',
  'focus-ring',
  'disabled:cursor-not-allowed disabled:opacity-50',
].join(' ')

const handleClick = (event: MouseEvent) => {
  if (disabled)
    return

  emit('click', event)
}
</script>

<template>
  <NuxtLink
    v-if="to"
    :class="buttonClasses"
    :to="to"
  >
    <slot />
  </NuxtLink>

  <button
    v-else
    :class="buttonClasses"
    type="button"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

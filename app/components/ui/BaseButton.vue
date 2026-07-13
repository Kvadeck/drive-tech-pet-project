<script lang="ts" setup>
interface IProps {
  disabled?: boolean
}

const {
  disabled = false,
} = defineProps<IProps>()

const emit = defineEmits(['click'])

function handleClick() {
  if (disabled)
    return
  emit('click', event)
}
</script>

<template>
  <button
    type="button"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot />
  </button>
</template>
<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'primary' | 'outline'
    type?: 'button' | 'submit'
    href?: string
    target?: string
  }>(),
  {
    variant: 'primary',
    type: 'button',
  }
)
</script>

<template>
  <a
    v-if="href"
    :href="href"
    :target="target"
    :rel="target === '_blank' ? 'noopener noreferrer' : undefined"
    :class="[
      'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-300',
      variant === 'primary'
        ? 'bg-[#5F6F52] text-[#FAF6EF] hover:bg-[#3D3028] shadow-sm'
        : 'bg-transparent border border-[#7C9070] text-[#3D3028] hover:bg-[#7C9070]/15',
    ]"
  >
    <slot />
  </a>

  <button
    v-else
    :type="type"
    :class="[
      'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer',
      variant === 'primary'
        ? 'bg-[#5F6F52] text-[#FAF6EF] hover:bg-[#3D3028] shadow-sm'
        : 'bg-transparent border border-[#7C9070] text-[#3D3028] hover:bg-[#7C9070]/15',
    ]"
  >
    <slot />
  </button>
</template>

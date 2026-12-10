<script setup lang="ts">
interface Props {
  eyebrow: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  accentColor?: string
}

withDefaults(defineProps<Props>(), {
  align: 'center',
  accentColor: '#F48FB1',
})
</script>

<template>
  <div
    :class="[
      'max-w-3xl',
      align === 'center' ? 'mx-auto text-center' : 'text-left',
    ]"
  >
    <div
      :class="[
        'inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 border',
        align === 'center' ? 'mx-auto' : '',
      ]"
      :style="{
        backgroundColor: `${accentColor}22`,
        borderColor: `${accentColor}55`,
        color: '#392B38',
      }"
    >
      <span
        class="w-2 h-2 rounded-full"
        :style="{ backgroundColor: accentColor }"
      />
      {{ eyebrow }}
    </div>

    <h2
      class="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#392B38] leading-[1.15] tracking-tight"
    >
      {{ title }}
    </h2>

    <p
      v-if="subtitle"
      class="mt-4 text-base sm:text-lg text-[#806B77] leading-relaxed"
    >
      {{ subtitle }}
    </p>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'pressed-stem' | 'corner-line'
  }>(),
  {
    variant: 'pressed-stem',
  }
)
</script>

<template>
  <!-- Pressed-flower inspired minimal botanical line art -->
  <svg
    v-if="variant === 'pressed-stem'"
    viewBox="0 0 120 180"
    class="news-botanical-sway pointer-events-none select-none"
    aria-hidden="true"
  >
    <path
      d="M60 170 C58 125, 62 75, 58 25 M60 120 C82 108, 95 95, 102 78 M59 88 C38 78, 28 65, 22 48"
      fill="none"
      stroke="#7F8E7B"
      stroke-width="1.4"
      stroke-linecap="round"
    />
    <ellipse cx="96" cy="82" rx="14" ry="5" transform="rotate(-30 96 82)" fill="#7F8E7B" opacity="0.35" />
    <ellipse cx="28" cy="54" rx="14" ry="5" transform="rotate(30 28 54)" fill="#7F8E7B" opacity="0.35" />
    <!-- Dusty Rose Pressed Blossom -->
    <circle cx="58" cy="28" r="13" fill="#C78D94" opacity="0.7" />
    <circle cx="58" cy="28" r="5" fill="#FAF8F5" />
    <circle cx="102" cy="78" r="7" fill="#6E353B" opacity="0.45" />
  </svg>

  <!-- Minimal corner botanical line -->
  <svg
    v-else
    viewBox="0 0 160 160"
    class="news-botanical-sway pointer-events-none select-none"
    aria-hidden="true"
  >
    <path
      d="M12 12 C52 28, 86 58, 128 118 M45 36 C70 25, 92 22, 114 26 M36 56 C24 80, 22 102, 26 126"
      fill="none"
      stroke="#7F8E7B"
      stroke-width="1.2"
      opacity="0.7"
    />
    <circle cx="128" cy="118" r="6" fill="#C78D94" opacity="0.75" />
    <circle cx="114" cy="26" r="5" fill="#6E353B" opacity="0.5" />
  </svg>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'corner-tl' | 'corner-br' | 'divider' | 'wreath'
  }>(),
  {
    variant: 'divider',
  }
)
</script>

<template>
  <!-- Corner Floral Sprig (Top-Left or Bottom-Right) -->
  <svg
    v-if="variant === 'corner-tl' || variant === 'corner-br'"
    viewBox="0 0 180 180"
    :class="[
      'pointer-events-none select-none opacity-80',
      variant === 'corner-br' ? 'rotate-180' : '',
    ]"
    aria-hidden="true"
  >
    <!-- Soft sage leaves -->
    <path
      d="M15 15 C45 25, 75 50, 95 95 C60 80, 30 55, 15 15Z"
      fill="#7C9070"
      opacity="0.28"
    />
    <path
      d="M20 65 C55 55, 95 70, 120 105 C85 100, 50 90, 20 65Z"
      fill="#5F6F52"
      opacity="0.22"
    />
    <path
      d="M65 18 C65 55, 80 85, 115 110 C105 75, 90 45, 65 18Z"
      fill="#7C9070"
      opacity="0.24"
    />
    <!-- Dusty pink petals -->
    <circle cx="48" cy="48" r="10" fill="#D8A7B1" opacity="0.65" />
    <circle cx="34" cy="56" r="7" fill="#D8A7B1" opacity="0.45" />
    <circle cx="58" cy="34" r="7" fill="#D8A7B1" opacity="0.45" />
    <circle cx="48" cy="48" r="3.5" fill="#FAF6EF" />
    <!-- Delicate botanical stem -->
    <path
      d="M10 10 Q 70 50 135 135"
      fill="none"
      stroke="#7C9070"
      stroke-width="1.2"
      opacity="0.45"
    />
  </svg>

  <!-- Centered Floral Divider -->
  <svg
    v-else-if="variant === 'divider'"
    viewBox="0 0 240 44"
    class="w-48 sm:w-56 h-auto mx-auto pointer-events-none select-none"
    aria-hidden="true"
  >
    <line x1="12" y1="22" x2="92" y2="22" stroke="#7C9070" stroke-width="1" opacity="0.45" />
    <line x1="148" y1="22" x2="228" y2="22" stroke="#7C9070" stroke-width="1" opacity="0.45" />
    <path d="M120 8 C126 15, 126 20, 120 22 C114 20, 114 15, 120 8Z" fill="#D8A7B1" opacity="0.85" />
    <path d="M120 36 C126 29, 126 24, 120 22 C114 24, 114 29, 120 36Z" fill="#D8A7B1" opacity="0.85" />
    <path d="M106 22 C113 16, 118 16, 120 22 C118 28, 113 28, 106 22Z" fill="#7C9070" opacity="0.7" />
    <path d="M134 22 C127 16, 122 16, 120 22 C122 28, 127 28, 134 22Z" fill="#7C9070" opacity="0.7" />
    <circle cx="120" cy="22" r="3" fill="#FAF6EF" />
  </svg>

  <!-- Subtle Wreath Accent -->
  <svg
    v-else
    viewBox="0 0 220 220"
    class="w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <circle
      cx="110"
      cy="110"
      r="96"
      fill="none"
      stroke="#7C9070"
      stroke-width="1"
      stroke-dasharray="4 6"
      opacity="0.45"
    />
    <circle
      cx="110"
      cy="110"
      r="88"
      fill="none"
      stroke="#D8A7B1"
      stroke-width="1"
      opacity="0.45"
    />
  </svg>
</template>

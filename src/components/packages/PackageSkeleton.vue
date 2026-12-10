<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
    <div
      v-for="n in 3"
      :key="n"
      class="rounded-[28px] bg-white border border-[#392B38]/8 p-7 shadow-xs animate-pulse space-y-5"
    >
      <div class="flex items-center justify-between">
        <div class="h-6 w-24 rounded-full bg-[#F48FB1]/20" />
        <div class="h-6 w-20 rounded-full bg-[#FFE082]/40" />
      </div>
      <div class="space-y-2">
        <div class="h-8 w-44 rounded-xl bg-[#392B38]/10" />
        <div class="h-4 w-full rounded-lg bg-[#806B77]/15" />
        <div class="h-4 w-4/5 rounded-lg bg-[#806B77]/15" />
      </div>
      <div class="h-12 w-40 rounded-xl bg-[#392B38]/10" />
      <div class="space-y-2.5 pt-2">
        <div v-for="i in 5" :key="i" class="h-4 w-full rounded-lg bg-[#392B38]/8" />
      </div>
      <div class="h-12 w-full rounded-full bg-[#392B38]/15" />
    </div>
  </div>
</template>

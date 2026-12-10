<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import PackageCard from '@/components/packages/PackageCard.vue'
import PackageComparison from '@/components/packages/PackageComparison.vue'
import PackageSkeleton from '@/components/packages/PackageSkeleton.vue'
import PackageEmptyState from '@/components/packages/PackageEmptyState.vue'
import { packageService } from '@/services/package.service'
import { getEffectivePrice } from '@/utils/formatters'
import type { InvitationPackage } from '@/types/commerce'
import { SlidersHorizontal, ArrowUpDown, Scale } from 'lucide-vue-next'

const router = useRouter()

const packages = ref<InvitationPackage[]>([])
const loading = ref(true)
const error = ref<string | null>(null)
const selectedCategory = ref<string>('Semua')
const sortBy = ref<'recommended' | 'price_asc' | 'price_desc'>('recommended')
const showComparison = ref(false)
const selectedSlug = ref<string | null>(null)

const loadPackages = async () => {
  loading.value = true
  error.value = null
  try {
    packages.value = await packageService.fetchActivePackages()
  } catch (err) {
    error.value =
      err instanceof Error ? err.message : 'Gagal memuat daftar paket undangan.'
  } finally {
    loading.value = false
  }
}

const categories = computed(() => {
  const unique = Array.from(new Set(packages.value.map((p) => p.category).filter(Boolean)))
  return ['Semua', ...unique]
})

const visiblePackages = computed(() => {
  let list = packages.value.filter((p) => p.is_active)
  if (selectedCategory.value !== 'Semua') {
    list = list.filter((p) => p.category === selectedCategory.value)
  }

  return [...list].sort((a, b) => {
    if (sortBy.value === 'price_asc') {
      return (
        getEffectivePrice(a.price, a.discounted_price) -
        getEffectivePrice(b.price, b.discounted_price)
      )
    }
    if (sortBy.value === 'price_desc') {
      return (
        getEffectivePrice(b.price, b.discounted_price) -
        getEffectivePrice(a.price, a.discounted_price)
      )
    }
    return a.sort_order - b.sort_order
  })
})

const handleSelectPackage = (pkg: InvitationPackage) => {
  selectedSlug.value = pkg.slug
  router.push(`/checkout/${pkg.slug}`)
}

onMounted(loadPackages)
</script>

<template>
  <section id="packages" class="relative py-20 sm:py-28 bg-white/55">
    <div class="mx-auto max-w-7xl px-5 sm:px-8">
      <div class="mb-12">
        <SectionHeader
          eyebrow="Paket &amp; Harga"
          title="Pilih Paket Undanganmu"
          subtitle="Temukan paket yang paling sesuai dengan kebutuhan dan momen spesialmu."
          accent-color="#F48FB1"
        />
      </div>

      <!-- Filter, Sort & Comparison Controls -->
      <div
        v-if="!loading && !error && packages.length > 0"
        class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10"
      >
        <!-- Category Pills -->
        <div class="flex flex-wrap items-center gap-2">
          <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#806B77] mr-1">
            <SlidersHorizontal class="w-3.5 h-3.5" />
            Kategori:
          </span>
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            :class="[
              'px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer border',
              selectedCategory === cat
                ? 'bg-[#392B38] text-[#FFF8F0] border-[#392B38]'
                : 'bg-white text-[#392B38] border-[#392B38]/12 hover:border-[#F48FB1]',
            ]"
            @click="selectedCategory = cat"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Sort + Compare Toggle -->
        <div class="flex flex-wrap items-center gap-3">
          <div class="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#392B38]/12 text-xs">
            <ArrowUpDown class="w-3.5 h-3.5 text-[#806B77]" />
            <select
              v-model="sortBy"
              aria-label="Urutkan paket"
              class="bg-transparent font-semibold text-[#392B38] focus:outline-none cursor-pointer"
            >
              <option value="recommended">Urutan Rekomendasi</option>
              <option value="price_asc">Harga Terendah</option>
              <option value="price_desc">Harga Tertinggi</option>
            </select>
          </div>

          <button
            type="button"
            :class="[
              'inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer',
              showComparison
                ? 'bg-[#F48FB1]/25 border-[#F48FB1] text-[#392B38]'
                : 'bg-white border-[#392B38]/12 text-[#392B38] hover:border-[#F48FB1]',
            ]"
            @click="showComparison = !showComparison"
          >
            <Scale class="w-3.5 h-3.5" />
            {{ showComparison ? 'Sembunyikan Perbandingan' : 'Bandingkan Paket' }}
          </button>
        </div>
      </div>

      <!-- Loading Skeleton -->
      <PackageSkeleton v-if="loading" />

      <!-- Error State -->
      <PackageEmptyState
        v-else-if="error"
        is-error
        :message="error"
        @retry="loadPackages"
      />

      <!-- Empty State -->
      <PackageEmptyState
        v-else-if="visiblePackages.length === 0"
        @retry="
          selectedCategory = 'Semua';
          loadPackages()
        "
      />

      <!-- Dynamic Package Cards Grid -->
      <div v-else class="space-y-12">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          <PackageCard
            v-for="pkg in visiblePackages"
            :key="pkg.id"
            :pkg="pkg"
            :selected="selectedSlug === pkg.slug"
            @select="handleSelectPackage"
          />
        </div>

        <!-- Package Comparison Matrix -->
        <Transition
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="opacity-0 translate-y-3"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-200 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 translate-y-3"
        >
          <PackageComparison
            v-if="showComparison"
            :packages="visiblePackages"
            @select="handleSelectPackage"
          />
        </Transition>
      </div>
    </div>
  </section>
</template>

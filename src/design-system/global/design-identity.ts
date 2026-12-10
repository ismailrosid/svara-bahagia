export interface GlobalDesignIdentity {
  brandName: string
  tagline: string
  principles: {
    immersiveExperience: string
    layeredComposition: string
    livingEnvironment: string
    cinematicMotion: string
    visualStorytelling: string
    responsiveExperience: string
  }
  layerHierarchy: readonly string[]
}

export const SVARA_GLOBAL_IDENTITY: GlobalDesignIdentity = {
  brandName: 'SVARA BAHAGIA',
  tagline: 'Every Celebration Deserves to Be Special.',
  principles: {
    immersiveExperience:
      'Setiap undangan menghadirkan atmosfer dunia visual yang utuh, bukan sekadar kumpulan section terpisah.',
    layeredComposition:
      'Menggunakan lapisan latar belakang, tengah, dan depan untuk menciptakan kedalaman visual.',
    livingEnvironment:
      'Elemen dekoratif bergerak lembut dan organik agar suasana terasa hidup.',
    cinematicMotion:
      'Transisi pembuka, animasi masuk, dan interaksi scroll yang terkoordinasi dan halus.',
    visualStorytelling:
      'Setiap elemen mendukung cerita dan emosi perayaan pasangan.',
    responsiveExperience:
      'Adaptasi layout khusus untuk mobile, tablet, dan desktop tanpa mengurangi kualitas visual.',
  },
  layerHierarchy: [
    'background-landscape',
    'distant-trees',
    'foreground-trees',
    'flowers-and-leaves',
    'couple-photography',
    'decorative-ornaments',
    'text-and-interface',
  ] as const,
}

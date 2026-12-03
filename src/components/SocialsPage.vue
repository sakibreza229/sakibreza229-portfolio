<script setup lang="ts">
const socials = [
  {
    label: 'GitHub',
    handle: '@sakibreza229',
    href: 'https://github.com/sakibreza229',
    icon: 'i-ri-github-line',
  },
  {
    label: 'Bluesky',
    handle: '@sakibreza229.bsky.social',
    href: 'https://bsky.app/profile/sakibreza229.bsky.social',
    icon: 'i-ri-bluesky-line',
  },
  {
    label: 'Discord',
    handle: 'sakibreza229',
    href: 'https://discord.com/users/1179018513382375447',
    icon: 'i-ri-discord-line',
  },
]
</script>

<template>
  <div class="max-w-[82ch] mx-auto flex flex-col items-center font-sans">
    <!-- ── Profile Picture ─────────────────────────────────── -->
    <div class="relative my-6 mb-2">
      <div class="relative inline-block">
        <svg class="block" width="148" height="148" viewBox="0 0 148 148" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="74" cy="74" r="73.5" class="stroke-[#2a2240]/30 dark:stroke-[#e6e0f8]/30" />
          <g filter="url(#filter0_i_lp)">
            <rect x="16" y="16" width="116" height="116" rx="58" class="fill-[#ebe3ff] dark:fill-[#e6e0f8]" />
            <rect x="16.75" y="16.75" width="114.5" height="114.5" rx="57.25" class="stroke-[#2a2240]/30 dark:stroke-[#e6e0f8]/30" stroke-width="1.5" />
          </g>
          <defs>
            <filter id="filter0_i_lp" x="16" y="14" width="116" height="118" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
              <feOffset dy="-2" />
              <feGaussianBlur stdDeviation="1" />
              <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.647059 0 0 0 0 0.682353 0 0 0 0 0.721569 0 0 0 0.5 0" />
              <feBlend mode="normal" in2="shape" result="effect1_innerShadow_0_1" />
            </filter>
          </defs>
        </svg>
        <div class="absolute inset-0 flex items-center justify-center">
          <img src="/avatar.png" alt="Sakib Reza" class="w-[100px] h-[100px] rounded-full object-cover">
        </div>
      </div>
    </div>

    <!-- ── Heading ─────────────────────────────────────────── -->
    <div class="w-full flex justify-center">
      <h1 class="max-w-[42rem] text-center text-[clamp(1.75rem,5vw,3rem)] font-medium tracking-[-0.03em] leading-[1.15] text-inherit mt-3">
        Hey, I'm Sakib Reza!
      </h1>
    </div>

    <!-- ── Subtitle ───────────────────────────────────────── -->
    <div class="w-full flex justify-center">
      <div class="max-w-[38rem] text-center pt-2 pb-3">
        <p class="op-60 leading-relaxed tracking-[0.0125rem] m-0">
  An open-source developer, blogger and system designer. Come find me, tinkering with something new, and always happy to hear from you.
</p>
      </div>
    </div>

    <!-- ── CTA Buttons ────────────────────────────────────── -->
    <div class="w-full flex justify-center pt-3 pb-5">
      <div class="flex justify-center gap-4 flex-wrap">
        <RouterLink
          to="/"
          class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium no-underline transition-all duration-200 bg-[#2a2240] text-[#f2ecff] hover:bg-[#171126] dark:bg-[#e6e0f8] dark:text-[#0c0814] dark:hover:bg-[#d4cae8]"
        >
          View my website
        </RouterLink>
        <RouterLink
          to="/chat"
          class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium no-underline transition-all duration-200 border border-[#8b5cf6]/30 bg-transparent text-[#2a2240] dark:text-[#e6e0f8] hover:border-[#7c3aed]/60 dark:hover:border-[#a78bfa]/60 hover:bg-[#7c3aed]/8 dark:hover:bg-[#a78bfa]/10 shadow-sm"
        >
          Let's chat
        </RouterLink>
      </div>
    </div>

    <!-- horizontal separator -->
    <div p2 py4>
      <hr w-28>
    </div>

    <!-- ── Social Cards Grid ──────────────────────────────── -->
    <div class="w-full flex justify-center">
      <ul class="grid grid-cols-3 place-items-center gap-2 w-full list-none my-4 max-w-[26rem]">
        <li v-for="s in socials" :key="s.label">
          <a
            :href="s.href"
            target="_blank"
            rel="noopener noreferrer"
            class="group no-underline transition-all duration-500 group-hover:-translate-y-2"
          >
            <div class="group inline-block text-center">
              <div class="border-[#c4b5fd]/50 dark:border-[#3b2d5e] bg-[#f7f4ff] dark:bg-[#1a132c] h-22 w-22 rounded-2xl border p-1.5 transition-all duration-300 group-hover:-translate-y-2 group-hover:border-[#7c3aed]/60 dark:group-hover:border-[#a78bfa]/60">
                <div
                  class="grid h-full place-items-center rounded-xl border-2 border-[#8b5cf6]/10 bg-[#efe8ff] dark:bg-[#221938]"
                  style="box-shadow: 0px 2px 2px 0px rgba(109, 40, 217, 0.14) inset;"
                >
                  <div class="h-9 w-9 text-[#4c3a75] dark:text-[#c4b5fd] opacity-85 group-hover:opacity-100 transition-opacity" :class="[s.icon]" />
                </div>
                <p class="mt-2.5 text-xs text-[#4b4363] dark:text-[#c9c0e0]">{{ s.label }}</p>
              </div>
            </div>
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

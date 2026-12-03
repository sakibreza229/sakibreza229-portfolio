<script setup lang="ts">
import { onKeyStroke } from '@vueuse/core'
import { ref } from 'vue'

const props = withDefaults(defineProps<{
  link?: string
  title: string
  lang?: 'en' | 'bn'
}>(), {
  lang: 'en',
})

const open = ref(false)

onKeyStroke('Escape', () => {
  if (open.value)
    open.value = false
})
</script>

<template>
  <button btn-gray text-sm @click="open = true">
    <div i-ri-calendar-event-fill />
    {{ title }}
  </button>

  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="open"
        class="fixed inset-0 z-500 flex items-center justify-center p-4 bg-[#0c0814]/60 backdrop-blur-sm"
        @click.self="open = false"
      >
        <div class="relative w-full max-w-md rounded-xl border border-base bg-base p-6 shadow-xl">
          <button
            aria-label="Close"
            class="absolute right-4 top-4 op50 hover:op100 transition-opacity"
            @click="open = false"
          >
            <div i-ri-close-line text-xl />
          </button>

          <div class="flex items-center gap-2.5 mb-3">
            <div i-ri-calendar-close-line class="text-2xl text-amber-500 shrink-0" />
            <h3 class="text-lg font-semibold m-0">
              {{ props.lang === 'bn' ? 'এই মুহূর্তে চ্যাটের জন্য উপলব্ধ নই' : 'Not Available Right Now' }}
            </h3>
          </div>

          <p class="text-sm op75 leading-relaxed mb-5">
            {{
              props.lang === 'bn'
                ? 'দুঃখিত, এই মুহূর্তে আমি চ্যাট বা কলের জন্য উপলব্ধ নই। চাইলে আমার সোশ্যাল লিংকগুলোর মাধ্যমে যোগাযোগ করতে পারেন।'
                : 'Sorry, I am not available for chat or scheduled calls at this moment. Feel free to reach out or connect with me via my socials instead.'
            }}
          </p>

          <div class="flex justify-end gap-2">
            <RouterLink
              to="/socials"
              class="btn-teal text-sm no-underline!"
              @click="open = false"
            >
              {{ props.lang === 'bn' ? 'সোশ্যাল লিংক দেখুন' : 'Visit Socials' }}
            </RouterLink>
            <button class="btn-gray text-sm" @click="open = false">
              {{ props.lang === 'bn' ? 'বন্ধ করুন' : 'Close' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

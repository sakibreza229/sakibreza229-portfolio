<script setup lang="ts">
import { talks } from '../../data/talks'

function getSlug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+/g, '-')
}

function isFuture(date: string) {
  return +new Date(date) > Date.now()
}

function daysLeft(date: string) {
  const diff = +new Date(date) - Date.now()
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}
</script>

<template>
  <template v-for="(talk, idx) of talks" :key="idx">
    <div>
      <div v-if="idx !== 0" pt4>
        <hr>
      </div>
      <h2 :id="getSlug(talk.title)" tabindex="-1" important-mb-0 :lang="talk.lang">
        <span v-if="talk.series" text-lg font-400 op45 italic mb1>
          {{ talk.series }}
          <br>
        </span>
        {{ talk.title }}
        <a class="header-anchor" :href="`#${getSlug(talk.title)}`" aria-hidden="true">#</a>
      </h2>
      <div v-if="talk.description" op75 pt2 :lang="talk.lang">
        {{ talk.description }}
      </div>
      <div grid="~ cols-1 md:cols-[1fr_max-content] gap-4" pt6>
        <template v-for="(p, idx2) in talk.presentations" :key="idx2">
          <div :lang="p.lang">
            <a :href="p.conferenceUrl" target="_blank" rel="noopener noreferrer">
              {{ p.conference }}
            </a>
            <div text-sm op50>
              {{ p.location }} · <TalkDate :date="p.date" />
              <span v-if="isFuture(p.date)" text-xs bg-amber:15 text-amber rounded px-1.5 py-0.5 ml-1>
                in {{ daysLeft(p.date) }} days
              </span>
            </div>
          </div>
          <div flex="~ gap-3 items-center justify-end" text-sm>
            <a v-if="p.recording" :href="p.recording" target="_blank" rel="noopener noreferrer" op60 hover:op100 flex="~ gap-1 items-center">
              <div i-ri-play-large-line />
              Recording
            </a>
            <a v-if="p.slides" :href="p.slides" target="_blank" rel="noopener noreferrer" op60 hover:op100 flex="~ gap-1 items-center">
              <div i-ri-slideshow-2-line />
              Slides
            </a>
            <a v-if="p.transcript" :href="p.transcript" target="_blank" rel="noopener noreferrer" op60 hover:op100 flex="~ gap-1 items-center">
              <div i-ri-file-text-line />
              Transcript
            </a>
            <a v-if="p.spa" :href="p.spa" target="_blank" rel="noopener noreferrer" op60 hover:op100 flex="~ gap-1 items-center">
              <div i-ri-presentation-line />
              Slides
            </a>
          </div>
        </template>
      </div>
    </div>
  </template>
</template>

<template>
    <div class="small-card">
        <div class="small-card-header">
            <h2 >{{ book.title }}</h2>
            <p class="small-card-info" :style="dynamicFontStyle">Author: {{ book.author }}</p>
            <img :src="book.coverUrl" />
        </div>

    </div>
</template>

<script setup>
import { useUserPrefsStore } from '~/stores/userPrefs'

const prefs = useUserPrefsStore
const props = defineProps({
    book: Object
})

const fontMap = {
  'sans-serif1': 'var(--font-sans-1)',
  'sans-serif2': 'var(--font-sans-2)',
  'serif1': 'var(--font-serif-1)',
  'serif2': 'var(--font-serif-2)',
  'cursive': 'var(--font-cursive)',
  'monospace': 'var(--font-mono)'
}
const sizeMap = {
  'small': 'var(--font-size-s)',
  'medium': 'var(--font-size-m)',
  'large': 'var(--font-size-l)',
  'very-large': 'var(--font-size-vl)'
}
const dynamicFontStyle = computed(() => ({
  fontFamily: fontMap[prefs.typeface] || 'inherit',
  fontSize: sizeMap[prefs.fontSize] || 'inherit'
}))


</script>

<style scope>
.small-card {
  background: var(--color-card);
  border-radius: var(--radius-card);
  box-shadow:
    0 2px 8px var(--color-bg),
    0 0 8px var(--color-accent) inset,
    0 2px 24px #0002;
  padding: var(--padding-s);
  margin: var(--margin-top-light) var(--padding-s) var(--margin-bottom-heavy);
  min-width: 160px;
  max-width: 180px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  border: 1.5px solid var(--color-accent);
}

.small-card-header h2 {
  font-family: var(--font-serif-1);
  font-size: var(--font-size-m);
  color: transparent;
  background: linear-gradient(90deg, #bfa14a, #ffe791, #a88624 60%);
  -webkit-background-clip: text;
  background-clip: text;
  text-shadow: 0 1px 2.5px #2224, 0 -1px 1px #fff6;
  letter-spacing: 0.01em;
  text-align: center;
  margin: 0.2em 0;
}

.small-card-header img {
  display: block;
  border-radius: var(--radius-card);
  width: 55px;
  height: 85px;
  margin: 0.5em auto 0.2em;
  box-shadow: 0 1px 3px #1118, 0 0 0 2px var(--color-accent) inset;
}

.small-card-info {
  font-family: var(--font-sans-2);
  font-size: var(--font-size-s);
  color: var(--color-text);
  text-align: center;
  margin: 0.5em 0;
  padding-top: 0.1em;
}

</style>

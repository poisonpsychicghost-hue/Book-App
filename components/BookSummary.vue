<template>
    <div v-if="book" class="book-summary">
        <h3 :style="dynamicFontStyle">Summary for {{ book.title }}</h3>
        <p :style="dynamicFontStyle">{{ summary || 'No summary available' }}</p>
    </div>
    <div v-else>
        <p :style="dynamicFontStyle">Select a book to view its summary...</p>
    </div>


</template>


<script setup>
import { computed } from 'vue'
import { useUserPrefsStore } from '~/stores/userPrefs'

const prefs = useUserPrefsStore()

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

defineProps({
    book: Object,
    summary: String
})
async function fetchSummary(book) {
     const prompt = `You are an Expert Book Review Guide. Give an outline and descriptive summary of "${book.title}" by ${book.author}.`
     const res = await fetch('https://api-inference.huggingface.co/models/facebook/bart-large-cnn', {
       method: 'POST',
       headers: {
         'Content-Type': 'application/json',
         // Optionally add Authorization if you have a HF token
         // 'Authorization': 'Bearer YOUR_HF_TOKEN'
       },
       body: JSON.stringify({ inputs: prompt })
     })
     const data = await res.json()
     // The summary text may be in data[0].summary_text, check the structure!
     return data[0]?.summary_text || 'No summary available yet.'
   }

</script>


<style scoped>
.book-summary {
  background: var(--color-surface);
  border-radius: var(--radius-main);
  box-shadow:
    0 8px 32px #2d2b2622,               /* soft outer shadow */
    0 4px 24px #0004 inset,              /* deep inset “shelf” shadow */
    0 -1.5px 8px #bbb4 inset;            /* faint top edge highlight */
  padding: var(--padding-m) var(--padding-l);
  margin: var(--padding-s) 0 var(--margin-bottom-heavy);
  font-family: var(--font-serif-1);
  max-width: 32em;
  margin-left: auto;
  margin-right: auto;
}

</style>

<template>
    <div v-if="book" class="book-summary">
        <h3>Summary for {{ book.title }}</h3>
        <p>{{ summary || 'No summary available' }}</p>
    </div>
    <div v-else>
        <p>Select a book to view its summary...</p>
    </div>


</template>


<script setup>
defineProps({
    book: Object,
    summary: String
})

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

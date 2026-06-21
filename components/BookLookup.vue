<template>
    <div class="book-lookup">
        <SearchBar @search="handleSearch" />
        <BookList @select="handleSelect" :books="results" />
        <BookSummary :book="selectedBook" />
    </div>
</template>

<script setup>
import { ref } from 'vue';
import SearchBar from './SearchBar.vue';
import BookList from './BookList.vue';
import BookSummary from './BookSummary.vue';
import { useBookLookup } from '~/composables/useBookLookup.js';

const selectedBook = ref(null)
const results = ref([]) 
const { lookupBooks } = useBookLookup()

async function handleSearch(term) {
    results.value = await lookupBooks(term)

}   
function handleSelect(book) {
    selectedBook.value = book
}
</script>

<style scoped>
.book-lookup {
  background: var(--color-surface);
  border-radius: var(--radius-main);
  box-shadow:
    0 8px 28px #0002,      /* outer shadow for “depth” */
    0 6px 20px #23262955 inset; /* deep inner shadow from “shelf” */
  padding: var(--padding-l);
  margin-bottom: var(--margin-bottom-heavy);
  min-height: 10vh;
}

</style>

<template>
    <div class="book-list">
        <BookCard
        v-for="book in books"
        :key="book.id"
        :book="book"
        @select="handleBookSelect"
        />
    </div>

</template>

<script setup>
import BookCard from './BookCard.vue';

const emit = defineEmits(['select'])

function handleBookSelect(book) {
  emit('select', book)
}

defineProps({
    books: {
        type: Array,
        required: true
    }
})

</script>

<style scoped>
.book-list {
  background: var(--color-surface);
  border-radius: var(--radius-main);
  box-shadow:
    var(--box-shadow-main),
    var(--box-shadow-inset); /* gives both outer and inner soft shadow for shelf effect */
  padding: var(--padding-l);
  margin-bottom: var(--margin-bottom-heavy);
  display: flex;
  flex-wrap: wrap;
  gap: var(--padding-m);
  min-height: 15vh; /* makes it feel like a shelf, even with few books */
}
</style>

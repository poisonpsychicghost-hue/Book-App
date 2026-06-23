<template>
    <transition name="fade" class="wishlist">

      <div v-if="bookStore.wishlist.length === 0">
        <p>No Books in Wishlist.</p>
        <p>Feel Free To Add Some!</p>
      </div>
      <div v-else>
        <SmallCard v-for="book in filteredWishlist" :key="book.bookID" :book="{
          title: book.bookTitle, author: book.bookAuthor, coverUrl: book.bookImage
        }" >
        <button @click="handleRemove(book.bookID)">REMOVE</button>
      </SmallCard>

      </div>
    </transition>
</template>

<script setup>
import { computed } from 'vue';
import { useUserPrefsStore } from '~/stores/userPrefs';
import { useBookStore } from '~/stores/userBookStore';



const wishlistUnwrapped = computed(() =>
  Array.isArray(bookStore.wishlist)
    ? bookStore.wishlist
    : bookStore.wishlist.value || []
)
const bookStore = useBookStore()

const filteredWishlist = wishlistUnwrapped.value.filter(
  book => book.bookID && book.bookTitle
)
console.log('BookStore in WISHLIST:', bookStore)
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
const prefs = useUserPrefsStore()



function handleRemove(bookID) {
  bookStore.removeFromWishlist(bookID)
}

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

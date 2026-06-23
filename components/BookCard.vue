<template>

    <div class="book-card-main" >
        <div class="book-card-header">
            <h2 >{{ book.title }}</h2>
            <button class="summary-button" @click="selectBook">Summary</button>
            <button v-if="prefs.isLoggedIn" @click="bookStore.addToFavorites(book)">Add to Favorites</button>
            <button v-if="prefs.isLoggedIn" @click="bookStore.addToWishlist(book)">Add to Wishlist</button>
            <p class="book-card-info" :style="dynamicFontStyle">Author: {{ book.author }}</p>
            <img :src="book.coverUrl" />
        </div>
        <div class="book-card-info">
            <h2 :style="dynamicFontStyle">About:</h2>
            <p :style="dynamicFontStyle">{{ book.description }}</p>
        </div>
    </div>

</template>

<script setup>
import { useUserPrefsStore } from '~/stores/userPrefs';
import { useBookStore } from '~/stores/userBookStore';


const prefs = useUserPrefsStore()
const bookStore = useBookStore()
const props = defineProps({
    book: Object
});
console.log('BookStore in BOOK CARD:', bookStore)
const emit = defineEmits(['select'])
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

function selectBook() {
    emit('select', props.book)
    console.log(`Selected ${props.book.title}`)
}



</script>

<style scoped>
.book-card-main {
  background: var(--color-card);
  border-radius: var(--radius-card);
  /* Leather texture using a subtle SVG or filter */
  background-image: repeating-linear-gradient(
    135deg, 
    rgba(60,50,40,0.08) 0, 
    rgba(40,32,24,0.05) 8px, 
    transparent 10px, 
    transparent 20px
  );
  box-shadow: 
    0 2px 8px var(--color-bg),
    0 0 8px var(--color-accent) inset,
    0 2px 24px #0002;
  padding: var(--padding-m);
  margin: var(--margin-top-light) var(--padding-s) var(--margin-bottom-heavy);
  min-width: 220px;
  max-width: 260px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  border: 2px solid var(--color-accent);
}

/* Simulated bands on top/bottom for "leather" effect */
.book-card-main::before,
.book-card-main::after {
  content: "";
  display: block;
  position: absolute;
  left: 0; right: 0;
  height: 14px;
  background: linear-gradient(
    90deg, #bfa14a 0, #ffe791 45%, #a88624 100%
  );
  box-shadow: 0 1.5px 6px #2226;
}
.book-card-main::before {
  top: -8px;
  border-top-left-radius: 0.7em;
  border-top-right-radius: 0.7em;
}
.book-card-main::after {
  bottom: -8px;
  border-bottom-left-radius: 0.7em;
  border-bottom-right-radius: 0.7em;
}
.book-card-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.book-card-header h2 {
  font-family: var(--font-serif-1);
  font-size: var(--font-size-l);
  color: transparent;
  background: linear-gradient(90deg, #bfa14a 30%, #ffe791 70%, #a88624 100%);
  -webkit-background-clip: text;
  background-clip: text;
  /* Softer, cleaner shadow */
  text-shadow:
    0 2px 4px #2224,
    0 -1px 1px #fff7;
  letter-spacing: 0.02em;
  text-align: center;
}

.book-card-header img {
  display: block;
  border-radius: var(--radius-card);
  width: 90px;
  height: 135px;
  margin: 0.8em auto 0.3em;
  box-shadow: 0 2px 8px #1118, 0 0 0 4px var(--color-accent) inset;
}

.book-card-info {
  font-family: var(--font-sans-2);
  font-size: var(--font-size-m);
  padding-top: 0.6em;
  text-align: center;
  color: var(--color-text);
}

/* Optional: small light box shadow to follow nav/header’s “light source” */

</style>

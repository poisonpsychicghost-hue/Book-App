<template>
    <div class="favorites">
        <h2 :style="dynamicFontStyle">{{prefs.userName}}'s Favorites</h2>
        <p :style="dynamicFontStyle">Feature Coming Soon</p>
        <!--BookList Hooked Into UserStore-->
    </div>
</template>

<script setup>
import { computed } from 'vue';
import { useUserPrefsStore } from '~/stores/userPrefs';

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

<template>
    <header>
        <HeaderBar 
            @showPrefs="() => switchView('prefs')"
            @showLookup="() => switchView('lookup')"
            @showFavorites="() => switchView('favorites')"
            @showWishlist="() => switchView('wishlist')"
            @login="() => switchView('login')"
            @toggleTheme="toggleTheme"
        />        
    </header>
    <main>
        <transition name="fade"> 
            <UserPrefs v-if="currentView === 'prefs'" />
        </transition>
        <transition name="fade"> 
            <BookLookup v-if="currentView === 'lookup'"  :books="mockBooks"/>
        </transition>
        <transition name="fade"> 
            <Favorites v-if="currentView === 'favorites'" />
        </transition>
        <transition name="fade"> 
            <WishList v-if="currentView === 'wishlist'" />
        </transition>
        <transition name="fade"> 
            <LoginPage v-if="currentView === 'login'" />
        </transition>
    </main>
    <footer>
        <p>Built By Sirius | 2026</p>
    </footer>
</template>

<script setup>
import { ref, watch, onMounted  } from 'vue';
import { mockBooks } from '../data/mockBooks.js';
import BookLookup from '~/components/BookLookup.vue';
import UserPrefs from '~/components/UserPrefs.vue';
import HeaderBar from '~/components/HeaderBar.vue';
import Favorites from '~/components/Favorites.vue';
import WishList from '~/components/WishList.vue';
import LoginPage from '~/components/LoginPage.vue';
import { useUserPrefsStore } from '~/stores/userPrefs.js';
import { useBookStore } from '~/stores/userBookStore.js';

const bookStore = useBookStore()
onMounted(() => {
  if (!document.getElementById('google-gsi-script')) {
    const script = document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.defer = true
    script.id = 'google-gsi-script'
    document.body.appendChild(script)
    watch(() => prefs.theme, (val) => {
    document.documentElement.dataset.theme = val
}, { immediate: true })
  }
    prefs.loadPrefs()
    if (prefs.isLoggedIn){
      bookStore.load()
    }
})
const currentView = ref('lookup') //Change to 'login' after OAUTH + Store built.

const prefs = useUserPrefsStore()


function switchView(view) {
    currentView.value = view
}

function toggleTheme() {
  prefs.theme = prefs.theme === 'light' ? 'dark' : 'light'
}
watch(() => prefs.isLoggedIn, (loggedIn) => {
  if (loggedIn) {
    bookStore.load()
  } else {
    bookStore.$reset()
  }
})


</script>

<style>
/* index.vue — page scaffold only.
   Body rules live in base.css.
   Component rules live in scoped blocks. */

header {
  background: var(--color-header-glass);
  backdrop-filter: blur(6px);
  box-shadow: var(--box-shadow-header);
  border-radius: var(--radius-header);
  padding: var(--padding-m) var(--padding-l);
  margin-bottom: var(--space-xl);
}

footer {
  background: var(--color-footer);
  border-top-left-radius: var(--radius-sm);
  border-top-right-radius: var(--radius-sm);
  border-bottom-left-radius: var(--radius-lg);
  border-bottom-right-radius: var(--radius-lg);
  color: var(--color-text-muted);
  box-shadow: var(--box-shadow-footer);
  margin-top: var(--space-xl);
  padding: var(--padding-s) var(--padding-l);
  text-align: center;
  font-size: var(--font-size-xs);
}
</style>
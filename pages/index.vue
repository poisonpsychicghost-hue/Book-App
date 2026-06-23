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
    <div>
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
    </div>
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
body {
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-sans-1);
  min-height: 100vh;
  margin: 0;
}
header, footer {
  font-family: var(--font-sans-2);
}
header {
  background: var(--color-header);
  box-shadow: var(--box-shadow-main);
  border-radius: var(--radius-header);
  padding: var(--padding-s) var(--padding-l);
  margin-bottom: var(--margin-bottom-heavy);
}

footer {
  background: var(--color-footer);
  border-top-left-radius: var(--radius-footer-top);
  border-top-right-radius: var(--radius-footer-top);
  border-bottom-left-radius: var(--radius-footer-bottom);
  border-bottom-right-radius: var(--radius-footer-bottom);
  color: var(--color-text);
  box-shadow:
    0 -2px 28px #232f4e90,
    0 -0.5px 4px #1117 inset;
  margin-top: var(--margin-bottom-heavy);
  padding: var(--padding-l);
  text-align: center;
  font-size: var(--font-size-s);
  font-family: var(--font-serif-2);
}

</style>

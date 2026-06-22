<template>
    <nav class="header-bar">
      <div class="left-bar">
        <button @click="$emit('showPrefs')">Settings</button>
        <button @click="$emit('showLookup')">Book Search</button>
        <button @click="$emit('showFavorites')">Favorites</button>
        <button @click="$emit('showWishlist')">Wishlist</button>
      </div>
      <div>
        <p v-if="prefs.isLoggedIn">Welcome, {{ prefs.userName }}</p>
      </div>
      <div class="right-bar">
        <button @click="$emit('toggleTheme')">Theme</button>
        <button @click="$emit('login')">Login</button>
      </div>
    </nav>
</template>

<script setup>
import { useUserPrefsStore } from '~/stores/userPrefs';

const prefs = useUserPrefsStore()

defineEmits([
    'showPrefs',
    'showLookup',
    'showFavorites',
    'showWishlist',
    'login',
    'toggleTheme'
])


</script>

<style scoped>
.header-bar {
  background: var(--glassy-header);
  backdrop-filter: blur(8px) brightness(1.05);
  border-radius: var(--radius-header);
  box-shadow: 0 8px 24px #1a1c2e40, 0 1.5px 8px #6a6ed8;
  margin: var(--margin-top-light) auto var(--margin-bottom-heavy);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--padding-m) var(--padding-l);
  gap: 2rem;
  max-width: 1200px;
  flex-wrap: wrap;
}

.left-bar, .right-bar {
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
}

@media (max-width: 700px) {
  .header-bar {
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
    padding: var(--padding-s);
  }
  .left-bar, .right-bar {
    justify-content: flex-start;
    gap: 0.6em;
    width: 100%;
  }
}

.header-bar button {
  background: linear-gradient(180deg, var(--color-accent) 70%, #fff2 100%);
  border: none;
  border-radius: var(--radius-nav);
  color: #fff;
  font-family: var(--font-sans-1);
  font-size: var(--font-size-m);
  font-weight: bold;
  padding: 0.5em 1.3em;
  margin: 0 0.2em;
  box-shadow: 0 2.5px 10px #5060d640, 0 1.5px 3px #fff3;
  text-shadow: 0 2px 7px #1118;
  cursor: pointer;
  transition: background 0.2s, box-shadow 0.2s;
}
.header-bar button:hover, .header-bar button:focus {
  background: linear-gradient(180deg, #fff7 0%, var(--color-accent) 70%);
  color: var(--color-accent);
  box-shadow: 0 5px 18px #7a8ef680, 0 2px 10px #fff4;
  outline: none;
}
</style>
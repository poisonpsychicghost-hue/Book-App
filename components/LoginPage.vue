<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { waitForGoogleSDK, initGoogleAuth } from '~/composables/useGoogleAuth'

const buttonEl = ref(null)
const isLoading = ref(true)
const hasError = ref(false)
const errorMessage = ref('')

onMounted(async () => {
  try {
    await waitForGoogleSDK()
    isLoading.value = false
    await nextTick()
    initGoogleAuth(buttonEl.value)
  } catch (err) {
    isLoading.value = false
    hasError.value = true
    errorMessage.value = 'Could not load Google Sign-In. Please check your connection and refresh.'
  }
})
</script>

<template>
  <div class="login-page">
    <h2>Sign in with Google</h2>
    <div v-if="isLoading">Loading sign-in…</div>
    <div v-else-if="hasError">{{ errorMessage }}</div>
    <div v-else ref="buttonEl" id="google-login-widget"></div>
  </div>
</template>


<style scoped>
.login-page {
  background: var(--color-card);
  border-radius: var(--radius-card);
  box-shadow: var(--box-shadow-inset);
  padding: var(--padding-l) var(--padding-m);
  margin: var(--margin-top-light) auto var(--margin-bottom-heavy);
  max-width: 32rem;
  display: flex;
  flex-direction: column;
  gap: var(--padding-m);
}

.login-page label {
  font-family: var(--font-sans-2);
  color: var(--color-text);
  font-size: var(--font-size-m);
  margin-bottom: 0.25em;
  display: flex;
  flex-direction: column;
  gap: 0.4em;
}

.login-page input,
.login-page select {
  border-radius: var(--radius-card);
  padding: 0.4em 0.6em;
  border: 1px solid var(--color-accent);
  font-family: inherit;
  font-size: 1em;
  background: var(--color-surface);
  color: var(--color-text);
  outline: none;
}

.login-page button {
  margin-top: var(--padding-s);
  padding: 0.6em 1.6em;
  background: var(--color-accent);
  color: #fff;
  border: none;
  border-radius: var(--radius-card);
  font-family: var(--font-sans-1);
  font-size: var(--font-size-m);
  cursor: pointer;
  box-shadow: 0 2px 6px #0002;
  transition: background 0.3s;
}
.login-page button:hover {
  background: darken(var(--color-accent), 15%);
}
</style>
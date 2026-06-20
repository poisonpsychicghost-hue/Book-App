<template>
    <div class="tab-title">
        <h2>{{ prefs.name }}'s Settings</h2>
    </div>
    <form class="user-prefs" @submit.prevent>
        <label>
        Name:
        <input v-model="prefs.name" placeholder="User" />
        </label>

        <label>
            Theme: 
            <select v-model="prefs.theme">
                <option value="dark">Dark</option>
                <option value="light">Light</option>
            </select>
        </label>

        <label>
            Typeface:
            <select v-model="prefs.typeface">
                <option value="sans-serif1">Sans Serif 1</option>
                <option value="sans-serif2">Sans Serif 2</option>
                <option value="serif1">Serif 1</option>
                <option value="serif2">Serif 2</option>
                <option value="cursive">Cursive</option>
                <option value="monospace">Monospcace</option>
            </select>
        </label>

        <label>
            Font Size:
            <select v-model="prefs.fontSize">
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
                <option value="very-large">Very Large</option>
            </select>
        </label>

        <label>
            Default API 1:
            <select v-model="prefs.api1">
                <option value="0">API 0</option>
                <option value="1">API 1</option>
                <option value="2">API 2</option>
                <option value="3">API 3</option>
            </select>
        </label>

        <label>
            Default API 2:
            <select v-model="prefs.api2">
                <option value="none">None</option>
                <option value="0">API 0</option>
                <option value="1">API 1</option>
                <option value="2">API 2</option>
                <option value="3">API 3</option>
            </select>
        </label>
        <button type="button" @click="prefs.resetPrefs()">Reset</button>

    </form>
</template>

<script setup>
import { watch, onMounted } from 'vue'
import { useUserPrefsStore } from '~/stores/userPrefs'

const prefs = useUserPrefsStore()

onMounted(() => {
    prefs.loadPrefs()
})

watch(prefs.theme, (val) => {
    document.documentElement.dataset.theme = val
})

</script>

<style scoped>
.user-prefs {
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

.user-prefs label {
  font-family: var(--font-sans-2);
  color: var(--color-text);
  font-size: var(--font-size-m);
  margin-bottom: 0.25em;
  display: flex;
  flex-direction: column;
  gap: 0.4em;
}

.user-prefs input,
.user-prefs select {
  border-radius: var(--radius-card);
  padding: 0.4em 0.6em;
  border: 1px solid var(--color-accent);
  font-family: inherit;
  font-size: 1em;
  background: var(--color-surface);
  color: var(--color-text);
  outline: none;
}

.user-prefs button {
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
.user-prefs button:hover {
  background: darken(var(--color-accent), 15%);
}
</style>

import { defineStore } from "pinia";

export const useUserPrefsStore = defineStore('userPrefs', {
    state: () => ({
        name: 'User',
        theme: 'light',
        typeface: 'sans-serif1',
        fontSize: 'medium',
        api1: '0',
        api2: 'none',
    }),
    actions: {
        setPref(key, value) {
            this[key] = value
            this.savePrefs
        },
        savePrefs() {
            localStorage.setItem('userPrefs', JSON.stringify(this.$state))
        },
        loadPrefs() {
            const stored = localStorage.getItem('userPrefs')
            if (stored) {
                Object.assign(this.$state, JSON.parse(stored))
            }
        },
        resetPrefs() {
            this.$reset()
            this.savePrefs()
        }
    }
})
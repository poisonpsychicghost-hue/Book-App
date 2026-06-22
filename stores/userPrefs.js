import { defineStore } from "pinia";

export const useUserPrefsStore = defineStore('userPrefs', {
    state: () => ({
        // User Profile (set after login)
        googleSub: '',
        userName: 'User',
        userEmail: '',
        isLoggedIn: false,

        // User Preferences
        theme: 'light',
        typeface: 'sans-serif1',
        fontSize: 'medium',
        api1: 'google',
    }),
    actions: {
        setProfile({ sub, name, email }) {
            this.googleSub = sub
            this.userName = name
            this.userEmail = email
            this.isLoggedIn = true
            this.savePrefs()
        },
        clearProfile() {
            this.googleSub = ''
            this.userName = ''
            this.userEmail = ''
            this.isLoggedIn = false
            this.savePrefs()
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
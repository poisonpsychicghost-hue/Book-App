<template>
    <form @submit.prevent="onSearch" class="search-form">
        <input class="search-bar"
            v-model="searchTerm"
            type="text"
            placeholder="Search for a book..."
            />
        <button type="submit">Search</button>
    </form>
</template>

<script setup>
import { ref } from 'vue'

const searchTerm = ref('')
const emit = defineEmits(['search'])

function onSearch() {
    emit('search', searchTerm.value)
}

</script>

<style scoped>


</style>

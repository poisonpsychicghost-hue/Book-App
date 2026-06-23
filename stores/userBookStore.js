import { defineStore } from "pinia";
import{ toRaw } from 'vue'

export const useBookStore = defineStore('userStore', {
    state: () => ({
        //User Id
        userName: '',

        //Wishlist Data
        wishlist: [],

        //Favorites Data
        favorites: []

    }),
    actions: {
  addToWishlist(book) {
  const plainBook = JSON.parse(JSON.stringify(book))
  if (!this.wishlist.find(item => item.bookID === plainBook.id)) {
    this.wishlist.push({
      bookID: plainBook.id,
      bookTitle: plainBook.title,
      bookAuthor: plainBook.author,
      bookImage: plainBook.coverUrl
    })
  }
  this.save()
  console.log('Saved:', plainBook)
  console.log('Stored in LS:', localStorage.getItem('userBooks'));
},
  removeFromWishlist(bookID) {
    this.wishlist = this.wishlist.filter(item => item.bookID !== bookID)
    this.save()
  },
  addToFavorites(book) {
    const plainBook = JSON.parse(JSON.stringify(book))
    if (!this.favorites.find(item => item.bookID === plainBook.id)) {
    this.favorites.push({
      bookID: plainBook.id,
      bookTitle: plainBook.title,
      bookAuthor: plainBook.author,
      bookImage: plainBook.coverUrl
    })
  }
  this.save()
},
  removeFromFavorites(bookID) {
    this.favorites = this.favorites.filter(item => item.bookID !== bookID)
    this.save()
  },
  updateFavoriteSummary(bookID, summary) {
    const book = this.favorites.find(item => item.bookID === bookID)
    if (book) book.summary = summary
    this.save()
  },

save() {
  const plainWishlist = JSON.parse(JSON.stringify(toRaw(this.wishlist)))
  const plainFavorites = JSON.parse(JSON.stringify(toRaw(this.favorites)))
  localStorage.setItem('userBooks', JSON.stringify({
    userName: this.userName,
    wishlist: plainWishlist,
    favorites: plainFavorites,
  }))
  console.log('Saving wishlist:', plainWishlist)
  console.log('Saving favorites:', plainFavorites)
},
  load() {
  const stored = localStorage.getItem('userBooks')
  if (stored) {
    const data = JSON.parse(stored)
    this.userName = data.userName || ''
    this.wishlist = Array.isArray(data.wishlist) ? data.wishlist : []
    this.favorites = Array.isArray(data.favorites) ? data.favorites : []
  }
}
}
})
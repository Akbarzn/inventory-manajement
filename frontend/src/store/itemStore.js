import { defineStore } from 'pinia'
import apiClient from '@/plugins/axios'

// Backend (Prisma) memakai id/name/description/quantity,
// UI memakai kode/nama/deskripsi/stock.
// kode diturunkan dari id (BRG001, BRG002, ...) karena tabel Item
// di database tidak punya kolom kode.
const toUiItem = (apiItem) => ({
    id: apiItem.id,
    kode: 'BRG' + String(apiItem.id).padStart(3, '0'),
    nama: apiItem.name,
    deskripsi: apiItem.description,
    stock: apiItem.quantity,
})

const toApiItem = (item) => ({
    name: item.nama,
    description: item.deskripsi,
    quantity: Number(item.stock),
})

export const useItemStore = defineStore('item', {
  state: () => ({
    items: [],
  }),
  getters: {
    getItemByKode:(state) =>(kode)=>{
        return state.items.find((item) => item.kode === kode)
    },
    totalItems: (state) => state.items.length,
    avalaibleItems:(state) => state.items.filter((item) => item.stock >0)
  },
  actions: {
    async fetchItems(){
        try {
            const response = await apiClient.get('/items')
            this.items = response.data.map(toUiItem)
        } catch (error) {
            console.error('Failed to fetch items:', error)
        }
    },
    async addItem(item){
        try {
            const response = await apiClient.post('/items', toApiItem(item))
            this.items.push(toUiItem(response.data))
        } catch (error) {
            console.error('Failed to add item:', error)
        }
    },
    async updateItem(updatedItem){
        try {
            const response = await apiClient.put(`/items/${updatedItem.id}`, toApiItem(updatedItem))
            const index = this.items.findIndex((item) => item.id === updatedItem.id)
            if(index !== -1){
                this.items[index] = toUiItem(response.data)
            }
        } catch (error) {
            console.error('Failed to update item:', error)
        }
    },
    async deleteItem(kode) {
      const target = this.items.find((item) => item.kode === kode)
      if (!target) {
        console.error("Item is undefined");
        return
      }
      try {
        await apiClient.delete(`/items/${target.id}`)
        this.items = this.items.filter((item) => item.kode !== kode)
      } catch (error) {
        console.error("Failed to delete item:", error)
      }
    }
  },
  persist:true
})

import { create } from "zustand";
import { persist } from "zustand/middleware";



export const useBook = create(persist(
    (set) => ({
        books: [],
        setBook: (payload:any) => set((state: any) =>({
            books: [...state.books, payload]
        })),
        statusUpdate: (id: any, status: any) => set((state: any) => ({
            books: state.books.map((item: any) => (item.id === id ? {...item, status: status} : item))
        })),
        deleteBook: (id: any) => set((state: any) => ({
            books: state.books.filter((item: any) => item.id !== id)
        }))
    }), { name: 'book-storage' }
))
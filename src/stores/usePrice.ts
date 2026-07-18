import { create } from "zustand";
import { immer } from "zustand/middleware/immer"
import { persist, createJSONStorage } from "zustand/middleware";
interface PriceStore {
    price: number,
    num: number,
    info: {
        name: string,
        age: number,
        sex: string,
    },
    priceAdd: () => void,
    getPrice: () => number,
    infoUpdate: () => void,
}
// create函数返回一个回调函数，这个回调函数返回一个对象
// 这个回调函数接收两个参数，set、get
// set是一个函数，它接收一个参数并返回一个对象，set函数接收的那个参数是一个函数，这个函数也接收一个参数state 
// get也是一个函数
export const usePriceStore = create<PriceStore>()(persist(immer(((set, get) => ({
    price: 0,
    num: 1,
    info: {
        name: "xiaohei",
        age: 18,
        sex: "男"
    },
    // 这里仅更新了price，但是num的初始值不会丢失，因为这里默认了{...state,price: state.price + 1},只不过没有外显，但是面对复杂数据类型如对象，就不生效不能省略了
    priceAdd: () => set((state) => ({ price: state.price + 1 })),
    getPrice: () => get().price,
    // 如上所述，这里面对复杂数据类型，就需要先解构赋值，再修改，避免其他数据丢失
    infoUpdate: () => set((state) => {
        state.info.age = 19
    })
})))
    , {
        name: "price-store", // 必填：存储在 localStorage 中的 key 名称
        storage: createJSONStorage(() => localStorage), // 指定使用 localStorage 存储
        // 进阶配置：如果只想持久化部分状态，可以使用 partialize
        // partialize: (state) => ({ price: state.price, info: state.info })
    }
))
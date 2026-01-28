import { createSlice } from '@reduxjs/toolkit'
const ProductSlice = createSlice({
    name: "Product",
    initialState: {
        item: [],
        loading: false,
        singalProduct: {
            id: 0,
            title: "",
            price: 0,
            description: "",
            image: "",
            rating: {
                rate: 0,
                count: 0
            }

        },
        error: null
    },
    reducers: {},
    extraReducers: (builder) => { }
})

export default ProductSlice.reducer;
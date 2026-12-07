import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
    try {
        const result = await axios.get('https://dummyjson.com/users')
        return result.data.users
    } catch (err) {
        return 'Failed to load the api of user'
    }
})  

// { type: "users/fetchUsers/pending" }
// { type: "users/fetchUsers/full" }


const initialState = {
    isLoading: false,
    users: [],
    err: null
}
const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.isLoading = true

                console.log(builder, fetchUsers, 'builder and fetchuser')
            })

            .addCase(fetchUsers.fulfilled, (state) => {
                state.isLoading = false,

                    state.users = fetchUsers.payload // payload is return form the createAsysncThunk
            })

            .addCase(fetchUsers.rejected, (state) => {
                state.isLoading = false,

                    state.err = fetchUsers.payload
            })
    }
})

export default userSlice.reducer
import { createSlice } from "@reduxjs/toolkit";



const initialState: any = {
    user: null
}


const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        loginUser: (state, action) => {
            state.user = action.payload;
            console.log('login')
        },
        logoutUser: (state, action) => {
            state.user = null;
            console.log('logout')
        },
    }
})

export const { loginUser, logoutUser } = userSlice.actions;

export default userSlice.reducer;
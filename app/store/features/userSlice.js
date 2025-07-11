import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: "user",
    initialState: {
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
        isSeller: false,
        isAdmin: false, 
        authLoading: true
    },
    reducers: {
        loginRequest(state) {
            state.loading = true;
            state.error = null;
        },
        setUser(state, action) {
            state.user = action.payload;
            state.isAuthenticated = true;
            state.loading = false;
            state.error = null;
            state.isSeller = action.payload.role === "seller";
            state.isAdmin = action.payload.isAdmin ? true : false;
            state.authLoading = false; 
        },
        loginFailure(state, action) {
            state.loading = false;
            state.error = action.payload;
        },
        logout(state) {
            state.user = null;
            state.isAuthenticated = false;
            state.loading = false;
            state.error = null;
            state.isSeller = false;
            state.isAdmin = false;
            localStorage.removeItem("token"); 
            state.authLoading = false;
        },
        setAuthLoading(state, action) {
            state.authLoading = action.payload;
        },
    },
});

export const {
    loginRequest,
    setUser,
    loginFailure,
    logout,
    setAuthLoading
} = userSlice.actions;

export const selectUser = (state) => state.user.user;
export const selectUserEmail = (state) => state.user.user?.email || "";
export const selectUserId = (state) => state.user.user?.id || "";
export const selectIsAuthenticated = (state) => state.user.isAuthenticated;
export const selectUserFirstName = (state) => state.user.user?.firstName || "First Name";
export const selectLoading = (state) => state.user.loading;
export const selectError = (state) => state.user.error;
export const selectIsSeller = (state) => state.user.isSeller;
export const selectIsAdmin = (state) => state.user.isAdmin;
export const selectAuthLoading = (state) => state.user.authLoading;

export default userSlice.reducer;
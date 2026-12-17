import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type AuthState = {
    status: "idle" | "loading" | "success" | "error";
    error: string | null;
    userId: string | null;
    token: string | null;
    isAuthenticated: boolean;
};

const initialState: AuthState = {
    status: "idle",
    error: null,
    userId: null,
    token: null,
    isAuthenticated: false,
};

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        resetStatus: (state) => {
            state.status = "idle";
            state.error = null;
        },
        registerUserLoading: (state) => {
            state.status = "loading";
            state.error = null;
        },
        registerUserSuccess: (state, action: PayloadAction<{ userId: string }>) => {
            state.status = "success";
            state.userId = action.payload.userId;
        },
        registerUserError: (state, action: PayloadAction<string>) => {
            state.status = "error";
            state.error = action.payload;
        },
        loginUserLoading: (state) => {
            state.status = "loading";
            state.error = null;
        },
        loginUserSuccess: (state, action: PayloadAction<{ token: string }>) => {
            state.status = "success";
            state.token = action.payload.token;
            state.isAuthenticated = true;
        },
        loginUserError: (state, action: PayloadAction<string>) => {
            state.status = "error";
            state.error = action.payload;
        },
    },
});

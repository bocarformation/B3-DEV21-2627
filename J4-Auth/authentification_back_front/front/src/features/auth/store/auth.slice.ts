import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthModel } from "../domain/model/auth-model";

export type AuthState = {
    status: "idle" | "loading" | "success" | "error";
    error: string | null;
    user: AuthModel.User | null; // personne n'est connecté
};

const initialState: AuthState = {
    status: "idle",
    error: null,
    user: null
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
        registerUserSuccess: (state) => {
            state.status = "success"; // S'inscrit =/= se connecter: rien d'autre à garder
        },
        registerUserError: (state, action: PayloadAction<string>) => {
            state.status = "error";
            state.error = action.payload;
        },
        loginUserLoading: (state) => {
            state.status = "loading";
            state.error = null;
        },
        loginUserSuccess: (state, action: PayloadAction<AuthModel.User>) => {
            state.status = "success";
            state.user = action.payload
        },
        loginUserError: (state, action: PayloadAction<string>) => {
            state.status = "error";
            state.error = action.payload;
        },
    },
});

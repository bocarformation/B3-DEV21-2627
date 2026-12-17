import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthModel } from "../domain/model/auth-model";

export type AuthState = {
    status: "idle" | "loading" | "success" | "error";
    error: string | null;
    user: AuthModel.User | null; // personne n'est connecté
    isHydrated: boolean; // false tant que /auth/me n'a pas répondu
    isSessionExpired: boolean;
};

const initialState: AuthState = {
    status: "idle",
    error: null,
    user: null,
    isHydrated: false,
    isSessionExpired: false,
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
        hydrateAuth: (state, action: PayloadAction<AuthModel.User | null>) => {
            state.user = action.payload;
            state.isHydrated=true;
        },
        logoutUser: (state) => {
            state.user = null;
            state.status = "idle";
            state.error = null;
        },

        // Appelé à chaque réponse 401. Si personne n'était connecté (mauvais mdp par exemple) on ne fait rien
        sessionExpired: (state) => {
            if(!state.user) return; 
            state.user = null;
            state.isSessionExpired = true;
        }
    },
});

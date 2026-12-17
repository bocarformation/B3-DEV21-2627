import axios from "axios";

// Un seul endroit où l'adresse du back est écrite
export const httpClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:8000",
    withCredentials: true, // accepte le cookie du back et le renvoie à chaque requete
});

// Quand le back répond 401, que fait-on ? C'est app-composer.ts qui décide
let onUnauthorized = () => {};

export const setOnUnauthorized = (callback: () => void) =>{
    onUnauthorized = callback;
}
// Un intercepteur = un middleware côté front : toutes les réponses passent par lui.
// 1er argument : réponse 2xx, on la laisse passer. 2e argument : erreur, on remplace le message d'axios.
httpClient.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
        if(axios.isAxiosError(error) && error.response?.status === 401) {
            onUnauthorized();
        }
        return Promise.reject(new Error(getErrorMessage(error)))
    } 
    
);

function getErrorMessage(error: unknown): string {
    if (!axios.isAxiosError(error)) {
        return "Une erreur est survenue";
    }

    if (!error.response) {
        return "Le serveur ne répond pas"; // back arrêté, ou réponse bloquée par CORS
    }

    // jsonError, côté back : { success: false, data: null, error: { message, code } }
    return error.response.data?.error?.message ?? "Une erreur est survenue";
}

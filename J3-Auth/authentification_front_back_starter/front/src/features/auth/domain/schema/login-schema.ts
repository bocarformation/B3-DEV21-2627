import { z } from "zod";

// À la connexion on ne donne pas la règle des 8 caractères : le back dira juste « Email ou mot de passe incorrect »
export const LoginSchema = z.object({
    email: z.string().email("Email invalide"),
    password: z.string().min(1, "Le mot de passe est requis"),
});

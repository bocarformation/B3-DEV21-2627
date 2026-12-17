import { z } from "zod";

export const RegisterSchema = z.object({
    email: z.string().email("Email invalide"),
    password: z.string().min(8, "8 caractères minimum"), // la même règle que le DTO du back
    firstname: z.string().trim().min(1, "Le prénom est requis"),
    lastname: z.string().trim().min(1, "Le nom est requis"),
    role: z.enum(["admin", "participant", "user"]),
});

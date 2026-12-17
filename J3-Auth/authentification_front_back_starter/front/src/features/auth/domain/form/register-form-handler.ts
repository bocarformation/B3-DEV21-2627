import { produce } from "immer";
import type { AuthModel } from "../model/auth-model";
import { RegisterSchema } from "../schema/register-schema";

// Un message d'erreur (ou rien) par champ du formulaire
export type RegisterFormErrors = Partial<Record<keyof AuthModel.RegisterForm, string>>;

export class RegisterFormHandler {
    updateField<K extends keyof AuthModel.RegisterForm>(
        form: AuthModel.RegisterForm, key: K, value: AuthModel.RegisterForm[K]
    ) {
        return produce(form, (draft) => {
            draft[key] = value;
        });
    }

    isSubmittable(form: AuthModel.RegisterForm): boolean {
        return this.validate(form).isValid;
    }

    validate(form: AuthModel.RegisterForm): { isValid: boolean; errors: RegisterFormErrors } {
        const result = RegisterSchema.safeParse(form);

        if (result.success) {
            return { isValid: true, errors: {} };
        }

        // { email: ["Email invalide"], password: ["8 caractères minimum"] } → on garde le 1er message de chaque champ
        const { fieldErrors } = result.error.flatten();
        const errors: RegisterFormErrors = Object.fromEntries(
            Object.entries(fieldErrors).map(([key, messages]) => [key, messages?.[0]])
        );

        return { isValid: false, errors };
    }
}

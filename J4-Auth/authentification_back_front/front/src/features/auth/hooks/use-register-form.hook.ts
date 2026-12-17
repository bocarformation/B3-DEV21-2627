import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch, type AppState } from "../../../store/store";
import { registerUserAction } from "../actions/register-user.action";
import { RegisterFormHandler, type RegisterFormErrors } from "../domain/form/register-form-handler";
import type { AuthModel } from "../domain/model/auth-model";
import { authSlice } from "../store/auth.slice";

// Aucune donnée dedans, que des fonctions : une seule instance suffit, hors du composant
const registerForm = new RegisterFormHandler();

export const useRegisterForm = () => {
    const dispatch = useAppDispatch();
    const { status, error } = useSelector((state: AppState) => state.auth);
    const [form, setForm] = useState<AuthModel.RegisterForm>({
        email: "",
        password: "",
        firstname: "",
        lastname: "",
        role: "participant",
    });
    const [errors, setErrors] = useState<RegisterFormErrors>({});

    // En arrivant sur la page : on efface le message laissé par l'autre formulaire
    useEffect(() => {
        dispatch(authSlice.actions.resetStatus());
    }, [dispatch]);

    function updateField<K extends keyof AuthModel.RegisterForm>(key: K, value: AuthModel.RegisterForm[K]) {
        const newForm = registerForm.updateField(form, key, value);
        setForm(newForm);

        // On ne met à jour que l'erreur du champ modifié, pas celles des champs encore vides
        const validation = registerForm.validate(newForm);
        setErrors({ ...errors, [key]: validation.errors[key] });
    }

    function submit() {
        dispatch(registerUserAction(form));
    }

    return {
        form,
        errors,
        networkError: error,
        isLoading: status === "loading",
        isRegistered: status === "success",
        isSubmittable: registerForm.isSubmittable(form),
        updateField,
        submit,
    };
};

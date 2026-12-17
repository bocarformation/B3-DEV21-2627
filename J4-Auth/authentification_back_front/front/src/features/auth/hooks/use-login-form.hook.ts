import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch, type AppState } from "../../../store/store";
import { loginUserAction } from "../actions/login-user.action";
import { LoginFormHandler, type LoginFormErrors } from "../domain/form/login-form-handler";
import type { AuthModel } from "../domain/model/auth-model";
import { authSlice } from "../store/auth.slice";

const loginForm = new LoginFormHandler();

export const useLoginForm = () => {
    const dispatch = useAppDispatch();
    const { status, error, user, isSessionExpired } = useSelector((state: AppState) => state.auth);
    const [form, setForm] = useState<AuthModel.LoginForm>({ email: "", password: "" });
    const [errors, setErrors] = useState<LoginFormErrors>({});

    useEffect(() => {
        dispatch(authSlice.actions.resetStatus());
    }, [dispatch]);

    function updateField<K extends keyof AuthModel.LoginForm>(key: K, value: AuthModel.LoginForm[K]) {
        const newForm = loginForm.updateField(form, key, value);
        setForm(newForm);

        const validation = loginForm.validate(newForm);
        setErrors({ ...errors, [key]: validation.errors[key] });
    }

    function submit() {
        dispatch(loginUserAction(form));
    }

    return {
        form,
        errors,
        networkError: error,
        isLoading: status === "loading",
        isAuthenticated: user !== null,
        isSessionExpired,
        isSubmittable: loginForm.isSubmittable(form),
        updateField,
        submit,
    };
};

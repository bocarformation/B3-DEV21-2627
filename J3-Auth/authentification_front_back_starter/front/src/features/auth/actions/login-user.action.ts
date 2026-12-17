import type { Dependencies } from "../../../store/dependencies";
import type { AppDispatch, AppGetState } from "../../../store/store";
import type { AuthModel } from "../domain/model/auth-model";
import { authSlice } from "../store/auth.slice";

export const loginUserAction = (form: AuthModel.LoginForm) => async (
    dispatch: AppDispatch,
    _getState: AppGetState,
    dependencies: Dependencies
) => {
    dispatch(authSlice.actions.loginUserLoading());

    try {
        const result = await dependencies.loginGateway.login(form);
        dispatch(authSlice.actions.loginUserSuccess(result));
    } catch (error) {
        const message = error instanceof Error ? error.message : "Une erreur est survenue";
        dispatch(authSlice.actions.loginUserError(message));
    }
};

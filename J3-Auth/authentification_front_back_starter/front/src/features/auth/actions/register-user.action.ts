import type { Dependencies } from "../../../store/dependencies";
import type { AppDispatch, AppGetState } from "../../../store/store";
import type { AuthModel } from "../domain/model/auth-model";
import { authSlice } from "../store/auth.slice";

export const registerUserAction = (form: AuthModel.RegisterForm) => async (
    dispatch: AppDispatch,
    _getState: AppGetState, // le _ dit à TypeScript : « je sais, je ne m'en sers pas »
    dependencies: Dependencies
) => {
    dispatch(authSlice.actions.registerUserLoading());

    try {
        const result = await dependencies.registerGateway.register(form);
        dispatch(authSlice.actions.registerUserSuccess(result));
    } catch (error) {
        const message = error instanceof Error ? error.message : "Une erreur est survenue";
        dispatch(authSlice.actions.registerUserError(message));
    }
};

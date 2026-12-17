import type { Dependencies } from "../../../store/dependencies";
import type { AppDispatch, AppGetState } from "../../../store/store";
import { authSlice } from "../store/auth.slice";

export const logoutUserAction = () => async (
    dispatch: AppDispatch,
    _getState: AppGetState,
    dependencies: Dependencies
) => {

    try {
        await dependencies.sessionGateway.logout(); // rappel seul le backend peut supprimer un cookie httpOnly
        dispatch(authSlice.actions.logoutUser());
    } catch (error) {
       console.log(error);  // Le cookie est encore là: on reste connecté
    }
};

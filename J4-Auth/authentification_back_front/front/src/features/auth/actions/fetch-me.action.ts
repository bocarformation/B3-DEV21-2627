import type { Dependencies } from "../../../store/dependencies";
import type { AppDispatch, AppGetState } from "../../../store/store";
import { authSlice } from "../store/auth.slice";

export const fetchMeAction = () => async (
    dispatch: AppDispatch,
    _getState: AppGetState,
    dependencies: Dependencies
) => {

    try {
        const user = await dependencies.sessionGateway.fetchMe();
        dispatch(authSlice.actions.hydrateAuth(user));
    } catch {

        // Pas de cookie ou cookie expiré, c'est pas une erreur juste que personne n'est connecté 
        dispatch(authSlice.actions.hydrateAuth(null));
    }
};

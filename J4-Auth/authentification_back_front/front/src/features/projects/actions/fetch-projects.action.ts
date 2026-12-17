import type { Dependencies } from "../../../store/dependencies";
import type { AppDispatch, AppGetState } from "../../../store/store";
import { projectListSlice } from "../slice/project-list.slice";

export const fetchProjectsAction = () => async (
    dispatch: AppDispatch,
    _getState: AppGetState,
    dependencies: Dependencies
) => {
    dispatch(projectListSlice.actions.fetchProjectsLoading());
    try {
        const projects = await dependencies.fetchProjects.fetch();
        dispatch(projectListSlice.actions.fetchProjectsSuccess(projects));
    } catch (error) {
        const message = error instanceof Error ? error.message : "Une erreur est survenue"
      
        dispatch(projectListSlice.actions.fetchProjectsError(message));
    }
}
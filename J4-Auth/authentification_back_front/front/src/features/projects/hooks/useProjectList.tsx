import { useSelector } from "react-redux";
import { useAppDispatch, type AppState } from "../../../store/store"
import { fetchProjectsAction } from "../actions/fetch-projects.action";
import { useEffect } from "react";

export const useProjectList = () => {

    const dispatch = useAppDispatch();
    const {projects, status, error} = useSelector((state:AppState) => state.projects);
    
    useEffect(() => {
        dispatch(fetchProjectsAction());
    }, [dispatch]);

  
    return {
        projects,
        error,
        isLoading: status === "loading"
    };
}
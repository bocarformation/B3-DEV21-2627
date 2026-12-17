import { useEffect } from "react";
import { useAppDispatch, type AppState } from "../../../store/store"
import { fetchMeAction } from "../actions/fetch-me.action";
import { useSelector } from "react-redux";

export const useHydrateAuth = () => {
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(fetchMeAction());
    }, [dispatch])

    return useSelector((state: AppState) => state.auth.isHydrated);
}
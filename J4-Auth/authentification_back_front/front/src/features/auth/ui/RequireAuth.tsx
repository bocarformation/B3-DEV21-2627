import { useSelector } from "react-redux"
import type { AppState } from "../../../store/store"
import { Navigate, Outlet } from "react-router-dom";

export const RequireAuth = () => {
    const user = useSelector((state: AppState) => state.auth.user);

    return user ? <Outlet /> : <Navigate to="/login" replace />;
}
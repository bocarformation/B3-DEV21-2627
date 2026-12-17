import type { ReactNode } from "react";
import { useHydrateAuth } from "../../auth/hooks/use-hydrate-auth.hook";

export const Hydrater = ({ children } : { children: ReactNode}) => {

    const isHydrated = useHydrateAuth();

    // Tant que l'utilisateur n'est pas connecté on affiche rien
    return isHydrated ? children : null;
}
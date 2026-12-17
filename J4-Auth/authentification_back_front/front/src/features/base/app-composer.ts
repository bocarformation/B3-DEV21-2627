import { setOnUnauthorized } from "../../shared/http-client";
import type { Dependencies } from "../../store/dependencies";
import { createStore, type AppStore } from "../../store/store";
import { LoginUserApi } from "../auth/api/login-user-api";
import { RegisterUserApi } from "../auth/api/register-user-api";
import { SessionApi } from "../auth/api/session-api";
import { authSlice } from "../auth/store/auth.slice";
import { FetchProjectsApi } from "../projects/api/fetch-projects.api";

export class App {
    public dependencies: Dependencies;
    public store: AppStore;

    constructor() {
        this.dependencies = this.setupDependencies();
        this.store = createStore({ dependencies: this.dependencies });
        // Une réponse 401, n'importe où dans l'appli => la session n'est plus valable
        setOnUnauthorized(() => this.store.dispatch(authSlice.actions.sessionExpired()));
    }

    setupDependencies(): Dependencies {
        return {
            registerGateway: new RegisterUserApi(),
            loginGateway: new LoginUserApi(),
            fetchProjects: new FetchProjectsApi(),
            sessionGateway: new SessionApi(),
            
        };
    }
}

export const app = new App();

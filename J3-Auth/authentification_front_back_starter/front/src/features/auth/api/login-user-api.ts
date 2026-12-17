import { httpClient } from "../../../shared/http-client";
import type { AuthModel } from "../domain/model/auth-model";
import type { ILoginGateway } from "./interfaces/login-gateway.interface";

export class LoginUserApi implements ILoginGateway {
    async login(payload: AuthModel.LoginForm): Promise<{ token: string }> {
        const response = await httpClient.post("/auth/login", payload);

        return { token: response.data.data.token };
    }
}

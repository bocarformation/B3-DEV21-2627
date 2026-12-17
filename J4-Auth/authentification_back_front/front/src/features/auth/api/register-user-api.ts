import { httpClient } from "../../../shared/http-client";
import type { AuthModel } from "../domain/model/auth-model";
import type { IRegisterGateway } from "./interfaces/register-gateway.interface";

export class RegisterUserApi implements IRegisterGateway {
    async register(payload: AuthModel.RegisterForm): Promise<{ userId: string }> {
        const response = await httpClient.post("/auth/register", payload);

        // axios range le corps de la réponse dans response.data,
        // et notre back répond { success: true, data: { id: "..." } } → response.data.data.id
        return { userId: response.data.data.id };
    }
}

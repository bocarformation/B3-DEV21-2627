import { httpClient } from "../../../shared/http-client";
import type { AuthModel } from "../domain/model/auth-model";
import type { ISessionGateway } from "./interfaces/session-gateway.interface";

export class SessionApi implements ISessionGateway {
    async fetchMe(): Promise<AuthModel.User> {
        const response = await httpClient.get("/auth/me");

        return response.data.data; // {userId, role, email}
    }

    async logout(): Promise<void> {
        await httpClient.post("/auth/logout");
    }
}
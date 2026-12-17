import type { AuthModel } from "../../domain/model/auth-model";

export interface ISessionGateway {
    fetchMe(): Promise<AuthModel.User>;
    logout(): Promise<void>;
}
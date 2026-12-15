import { User } from "../entities/user";

export interface IAuthenticator {
    authenticate(token: string): Promise<User | null>;
}
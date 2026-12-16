import { TokenPayload } from "../../application/security/token-payload";
import { User } from "../../domain/entities/user.entity";
import { IUserRepository } from "../../domain/interfaces/user-repository.interface";
import { IAuthenticator } from "../interfaces/authenticator.interface";
import jwt from "jsonwebtoken";


export class JwtAuthenticator implements IAuthenticator {
    constructor(
        private readonly jwtSecret: string,
        private readonly userRepository: IUserRepository
    ) {}

    async authenticate(token: string): Promise<User> {
        const payload = this.verifyOrThrow(token);

        const user = await this.userRepository.findByEmail(payload.email);

        if(!user) {
            throw new Error("User not found");
        }

        return user
    }


    private verifyOrThrow(token: string) {
        try {
            return jwt.verify(token, this.jwtSecret) as TokenPayload;
        } catch (error) {
            if(error instanceof jwt.TokenExpiredError) {
                throw new Error("Token expired");
            }
            throw new Error("Invalid token")
        }
    }
}
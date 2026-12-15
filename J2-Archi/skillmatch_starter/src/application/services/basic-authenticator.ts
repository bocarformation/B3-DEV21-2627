import { User } from "../../domain/entities/user";
import { IAuthenticator } from "../../domain/interfaces/authenticator.interface";
import { IUserRepository } from "../../domain/interfaces/user-repository";

export class BasicAuthenticator implements IAuthenticator {
    constructor(private readonly userRepository: IUserRepository) {

    }

    async authenticate(token: string): Promise<User | null> {
        const decodedToken = Buffer.from(token, "base64").toString("utf-8"); 
        const [email, password] = decodedToken.split(":");

        const user = await this.userRepository.findByEmail(email);

        if(!user || user.props.password !== password) {
            throw new Error("Invalid credentials");
        }

        return user;
    }
}
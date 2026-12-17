import { IUserRepository } from "../../../domain/interfaces/user-repository.interface";
import { IPasswordHasher } from "../../../shared/interfaces/password-hasher.interface";
import { ITokenGenerator } from "../../../shared/interfaces/token-generator.interface";
import { TokenPayload } from "../../security/token-payload";

interface LoginUserPayload {
    email: string;
    password: string;
}


export class LoginUserUseCase {
    constructor(
        private readonly  userRepository: IUserRepository,
        private readonly tokenGenerator: ITokenGenerator,
        private readonly passwordHasher: IPasswordHasher,
    ) {}

    async execute(payload: LoginUserPayload){
        const user = await this.userRepository.findByEmail(payload.email); // erzerebh@gmail.com

        if(!user){
            throw new Error("Wrong credentials");
        }

        const isPasswordValid = await this.passwordHasher.compare(payload.password, user.props.password);

        if(!isPasswordValid){
            throw new Error("Wrong credentials"); // LE MEME QU'AU DESSUS
        }

        const tokenPayload: TokenPayload = {
            userId: user.props.id,
            role: user.props.role,
            email: user.props.email
        };

        const token = this.tokenGenerator.generate(tokenPayload);

        return {token, user: tokenPayload}; // l'id, le role et l'email. PAS L'ENTITE qui contient le hash

        
    }


}
import { User } from "../../../domain/entities/user.entity";
import { Role } from "../../../domain/enums/role.enum";
import { IUserRepository } from "../../../domain/interfaces/user-repository.interface";
import { IIdGenerator } from "../../../shared/interfaces/id-generator";
import { IPasswordHasher } from "../../../shared/interfaces/password-hasher.interface";

interface RegisterUserPayload {
    email: string;
    password: string;
    firstname: string;
    lastname: string;
    role: Role;
}

export class RegisterUserUseCase {
    constructor(
        private readonly userRepository: IUserRepository,
        private readonly idGenerator: IIdGenerator,
        private readonly passwordHasher: IPasswordHasher
    ) {}

    async execute(payolad: RegisterUserPayload){
        const existingUser = await this.userRepository.findByEmail(payolad.email);

        if(existingUser) {
            throw new Error("Email already exists")
        }

        const id = this.idGenerator.generate();
        const hashedPassword = await this.passwordHasher.hash(payolad.password);

        const user = new User({
            id,
            email: payolad.email,
            password:hashedPassword,
            firstname: payolad.firstname,
            lastname: payolad.lastname,
            role: payolad.role
        });

        user.validateOrThrow(); 

        await this.userRepository.save(user);

        return id; // ATTENTION on ne renvoie pas l'user (il contient le mot de passe haché)
    }

}
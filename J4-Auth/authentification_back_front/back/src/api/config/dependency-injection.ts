import { asClass, asValue, createContainer, InjectionMode } from "awilix";
import { getEnv } from "./get-env";
import { ITokenGenerator } from "../../shared/interfaces/token-generator.interface";
import { IPasswordHasher } from "../../shared/interfaces/password-hasher.interface";
import { IUserRepository } from "../../domain/interfaces/user-repository.interface";
import { IIdGenerator } from "../../shared/interfaces/id-generator";
import { IAuthenticator } from "../../shared/interfaces/authenticator.interface";
import { RegisterUserUseCase } from "../../application/usecases/auth/register-user.usecase";
import { LoginUserUseCase } from "../../application/usecases/auth/login-user.usecase";
import { MemoryUserRepository } from "../../infrastructure/repositories/memory-user-repository";
import { JwtTokenGenerator } from "../../shared/utils/jwt-token-generator";
import { BcryptPasswordHasher } from "../../shared/utils/bcrypt-password-hasher";
import { UuidGenerator } from "../../shared/utils/uuid-generator";
import { JwtAuthenticator } from "../../shared/services/jwt-authenticator";

const jwtSecret = getEnv('JWT_SECRET'); 

export interface Dependencies {
    tokenGenerator: ITokenGenerator;
    passwordHasher: IPasswordHasher;
    userRepository: IUserRepository;
    idGenerator: IIdGenerator;
    authenticator: IAuthenticator;
    registerUserUseCase: RegisterUserUseCase;
    loginUserUseCase: LoginUserUseCase;
    jwtSecret: string;

}

const container = createContainer<Dependencies>({
    injectionMode: InjectionMode.CLASSIC
}); 

// CLASSIC: awilix lit le NOM des paramètres de chaque constructeur
// constructor(userRepository) reçoit ce qui est enregistré sous "userRepository"
container.register({
    userRepository: asClass(MemoryUserRepository).singleton(),
    tokenGenerator: asClass(JwtTokenGenerator).singleton(),
    passwordHasher: asClass(BcryptPasswordHasher).singleton(),
    idGenerator: asClass(UuidGenerator).singleton(),
    authenticator: asClass(JwtAuthenticator).singleton(),
    registerUserUseCase: asClass(RegisterUserUseCase).singleton(),
    loginUserUseCase: asClass(LoginUserUseCase).singleton(),
    jwtSecret: asValue(jwtSecret)
});


export default container;
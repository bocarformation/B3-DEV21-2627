import { asClass, asValue, createContainer } from "awilix";
import { PublishProjectUseCase } from "../../application/usecases/publish-project.usecase";
import { IAuthenticator } from "../../domain/interfaces/authenticator.interface";
import { IIdGenerator } from "../../domain/interfaces/id-generator.interface";
import { IProjectRepository } from "../../domain/interfaces/project-repository.interface";
import { IUserRepository } from "../../domain/interfaces/user-repository";
import { MemoryProjectRepository } from "../../infrastructure/repositories/memory-project-repository";
import { MemoryUserRepository } from "../../infrastructure/repositories/memory-user-repository";
import { UuidGenerator } from "../../shared/utils/uuid-generator";
import { BasicAuthenticator } from "../../application/services/basic-authenticator";

export interface Dependencies {
    projectRepository: IProjectRepository;
    userRepository: IUserRepository;
    idGenerator: IIdGenerator;
    publishProjectUsecase: PublishProjectUseCase;
    authenticator: IAuthenticator;
}

const container = createContainer<Dependencies>();

container.register({
    projectRepository: asClass(MemoryProjectRepository).singleton(),
    userRepository: asClass(MemoryUserRepository).singleton(),
    idGenerator: asClass(UuidGenerator).singleton(),
})

const projectRepository = container.resolve("projectRepository");
const userRepository = container.resolve("userRepository");
const idGenerator = container.resolve("idGenerator");

container.register({
    publishProjectUsecase: asValue(new PublishProjectUseCase(projectRepository, idGenerator)),
    authenticator: asValue(new BasicAuthenticator(userRepository)),
})

export default container
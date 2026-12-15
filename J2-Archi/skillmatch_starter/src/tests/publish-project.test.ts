import { PublishProjectUseCase } from "../application/usecases/publish-project.usecase";
import { User } from "../domain/entities/user";
import { MemoryProjectRepository } from "../infrastructure/repositories/memory-project-repository";
import { StaticIdGenerator } from "./utils/static-id-generator";


describe("publish project", () => {

    let usecase: PublishProjectUseCase;
    let repository: MemoryProjectRepository;
    let idGenerator: StaticIdGenerator
    const max = new User({ id: "1", email: "max@gmail.com", password: "azerty" });

    beforeEach(() => {
        repository = new MemoryProjectRepository();
        idGenerator = new StaticIdGenerator()
        usecase = new PublishProjectUseCase(repository, idGenerator);
    })


    describe("Scenario: No title", () => {
        const payload = {
            title: "",
            description: "Refactorer une API",
            skills: ["TypeScript", "NodeJS", "Express", "MongoDB", "Docker"],
            user: max
        }
        it("should throw an error", async () => {
            await expect(() => usecase.execute(payload)).rejects.toThrow("Title is required")
        })
    });

    describe("Scenario: No description", () => {
        const payload = {
            title: "Refactorer une API",
            description: "",
            skills: ["TypeScript", "NodeJS", "Express", "MongoDB", "Docker",],
            user: max
        }
        it("should throw an error", async () => {
            await expect(() => usecase.execute(payload)).rejects.toThrow("Description is required")
        })
    });

    describe("Scenario: At least two skills are required", () => {
        const payload = {
            title: "Refactorer une API",
            description: "Refactorer une API",
            skills: ["TypeScript"],
            user: max

        }
        it("should throw an error", async () => {
            await expect(() => usecase.execute(payload)).rejects.toThrow("At least two different skills are required");
        })
    })

    describe("Scenario: no duplicate skills", () => {
        const payload = {
            title: "Refactorer une API",
            description: "Refactorer une API",
            skills: ["TypeScript", "TypeScript"],
            user: max

        }
        it("should throw an error", async () => {
            await expect(() => usecase.execute(payload)).rejects.toThrow("At least two different skills are required");
        })
    })

    describe("Scenario: Payload is valid", () => {
        const payload = {
            title: "Refactorer une API",
            description: "Refactorer une API",
            skills: ["TypeScript", "NodeJS", "Express", "MongoDB", "Docker"],
            user: max
        }

        it("should be saved in the database", async () => {

            const id = await usecase.execute(payload)

            const createdProject = await repository.findById(id);
            expect(createdProject).not.toBeNull();
            expect(createdProject!.props.title).toEqual(payload.title);
            expect(createdProject!.props.description).toEqual(payload.description);
        })

        it("should return the ID of the project", async () => {
            const id = await usecase.execute(payload);
            expect(id).toEqual("1");
        })

    })



})


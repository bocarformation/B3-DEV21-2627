import request from "supertest";
import app from "../../api/app";
import { User } from "../../domain/entities/user";
import container from "../../api/config/dependency-injection";
import { IUserRepository } from "../../domain/interfaces/user-repository";

describe("Endpoint: POST /project", () => {

    const kelyddon = new User({ id: "kelyddon", email: "kelyddon@gmail.com", password: "azerty" });
    const token = Buffer.from(`${kelyddon.props.email}:${kelyddon.props.password}`).toString("base64");

    let userRepository: IUserRepository;

    beforeEach(async () => {
        userRepository = container.resolve("userRepository");
        await userRepository.save(kelyddon);
    })

    it("should return a 201 status code with ID of the project", async () => {
        const response = await request(app)
            .post("/project")
            .set("Authorization", `Basic ${token}`)
            .send({
                title: "Refactorer une API",
                description: "Refactorer une API",
                skills: ["TypeScript", "NodeJS", "Express", "MongoDB", "Docker"]
            });

        expect(response.status).toBe(201);
        expect(response.body.data).toEqual({ id: expect.any(String) })

        // Le projet est bien enregistré au nom de l'utilisateur authentifié
        const project = await container.resolve("projectRepository").findById(response.body.data.id)
        expect(project!.props.ownerId).toBe("kelyddon");
    })

    it("should return a 400 status code if the title is empty", async () => {
        const response = await request(app)
            .post("/project")
            .set("Authorization", `Basic ${token}`)
            .send({
                title: "",
                description: "Refactorer une API",
                skills: ["TypeScript", "NodeJS", "Express", "MongoDB", "Docker"]
            });


        expect(response.status).toBe(400);
        expect(response.body.error.message).toContain("title should not be empty");
    })

    it("should return a 401 status code if the password is wrong", async () => {
        const wrongToken = Buffer.from("kelyddon@gmail.com:mauvaisMDP").toString("base64");

        const response = await request(app)
            .post("/project")
            .set("Authorization", `Basic ${wrongToken}`)
            .send({
                title: "Refactorer une API",
                description: "Refactorer une API",
                skills: ["TypeScript", "NodeJS", "Express", "MongoDB", "Docker"]
            });

            expect(response.status).toBe(401);
            expect(response.body.error.message).toBe("Invalid credentials");
    })
})
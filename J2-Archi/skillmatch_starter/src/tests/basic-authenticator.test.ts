import { BasicAuthenticator } from "../application/services/basic-authenticator";
import { User } from "../domain/entities/user"
import { MemoryUserRepository } from "../infrastructure/repositories/memory-user-repository";

describe("BasicAuthenticator", () => {
    const kelyddon = new User({id: "kelyddon", email: "kelyddon@gmail.com", password: "azerty"});

    let userRepository: MemoryUserRepository;
    let authenticator: BasicAuthenticator;

    beforeEach(async () => {
        userRepository = new MemoryUserRepository();
        authenticator = new BasicAuthenticator(userRepository);

        // AVANT chaque test on va ajouter un nouvel utilisateur dans notre BDD
        await userRepository.save(kelyddon);
    });

    describe("Scenario: Token is valid", () => {

        it("should return a user if the token is valid", async () => {
            const token = "a2VseWRkb25AZ21haWwuY29tOmF6ZXJ0eQ==";

            const user = await authenticator.authenticate(token);

            expect(user).not.toBeNull();
            expect(user!.props).toEqual({id: "kelyddon", email: "kelyddon@gmail.com", password: "azerty"});
        })
    })

    describe("Scenario: Token is invalid", () => {
        it("should throw an error", async () => {
            // Gestion du cas de l'email inconnu
            const token = Buffer.from("zhazaze@gmail.com:azerty").toString("base64");
            await expect(authenticator.authenticate(token)).rejects.toThrow("Invalid credentials");
        });
    });
    describe("Scenario: The password is wrong", () => {
        it("should throw an error", async () => {
            // Email valide, mais mauvais MDP
            const token = Buffer.from("kelyddon@gmail.com:mauvaisMDP").toString("base64");
            await expect(authenticator.authenticate(token)).rejects.toThrow("Invalid credentials");
        })
    })
})
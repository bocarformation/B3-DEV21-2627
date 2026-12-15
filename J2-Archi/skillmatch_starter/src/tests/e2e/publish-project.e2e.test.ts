import request from "supertest";
import app from "../../api/app";
import { idText } from "typescript";

describe("Endpoint: POST /project", () => {
    it("should return a 201 status code with ID of the project", async () => {
        const response = await request(app)
            .post("/project")
            .send({
                title: "Refactorer une API",
                description: "Refactorer une API",
                skills: ["TypeScript", "NodeJS", "Express", "MongoDB", "Docker"]
            });

        expect(response.status).toBe(201);
        expect(response.body.data).toEqual({ id: expect.any(String) })
    })

    it("should return a 400 status code if the title is empty", async () => {
        const response = await request(app)
            .post("/project")
            .send({
                title: "",
                description: "Refactorer une API",
                skills: ["TypeScript", "NodeJS", "Express", "MongoDB", "Docker"]
            });

            expect(response.status).toBe(400);
            expect(response.body.error.message).toContain("title should not be empty");
    })
})
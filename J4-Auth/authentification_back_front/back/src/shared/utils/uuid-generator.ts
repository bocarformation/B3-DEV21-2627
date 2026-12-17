import { IIdGenerator } from "../interfaces/id-generator";

export class UuidGenerator implements IIdGenerator {
    generate(): string {

        return crypto.randomUUID()
    }
}